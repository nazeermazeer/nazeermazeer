import dotenv from 'dotenv';
import { db_lastTrack } from '../src/db/schema';
import { drizzle } from "drizzle-orm/neon-http";
import { sql } from 'drizzle-orm/sql';

dotenv.config({ path: '.env.local' });
dotenv.config({ path: 'server/.env.local' });
dotenv.config();

const db = drizzle(process.env.DATABASE_URL!);

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

const cors_headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'GET, OPTIONS',
};

async function getAccessToken() {
    const basicAuth = Buffer.from(`${process.env.SPOTIFY_CLIENT_ID}:${process.env.SPOTIFY_CLIENT_SECRET}`).toString('base64');

    const response = await fetch('https://accounts.spotify.com/api/token', {
        method: 'POST',
        headers: {
            Authorization: `Basic ${basicAuth}`,
            'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: new URLSearchParams({
            grant_type: 'refresh_token',
            refresh_token: process.env.SPOTIFY_REFRESH_TOKEN ?? '',
        }),
    });
    const data = await response.json();

    if (!response.ok || !data.access_token) {
        throw new Error(`Spotify token request failed (${response.status}): ${data.error_description ?? data.error ?? 'unknown error'}`);
    }

    return data.access_token as string;
}

export default async function schedule_updates(request: Request): Promise<Response> {
    try {
        if (!request.headers.get('x-neon-trigger-invocation-id')) {
            return new Response(JSON.stringify({error: "Unauthorized"}), {
                status: 401, headers: {...cors_headers, 'Content-Type': 'application/json'
            }})
        }

        const accessToken = await getAccessToken();
        for (let i = 1; i <= 10; i++) {
            setTimeout(() => set_spotify(accessToken), i * 6000)
        }

        return new Response(JSON.stringify({}), {status: 202, headers: {...cors_headers}});
    } catch (error) {
        console.error('failed to fetch Spotify track:', error);
        return new Response(JSON.stringify({}), {status: 502, headers: {...cors_headers}})
    }
}


async function set_spotify(access_token: string): Promise<number> {
    const response = await fetch('https://api.spotify.com/v1/me/player', {
        headers: { Authorization: `Bearer ${access_token}` },
    });

    if (response.status === 204) {
        console.info("user not playing anything")
        await db.update(db_lastTrack).set({isPlaying: false})
        return 204;
    }

    if (!response.ok) {
        if (response.status === 429) {
            console.info("we are being rate limited")
            return 429
        } else {
            const errorBody = await response.text();
            throw new Error(`Spotify playback request failed (${response.status}): ${errorBody}`);
        }
    }

    const song = await response.json();
    if (!song?.item) {
        console.info("user not playing anything")
        return 204;
    }

    const lastTrack: typeof db_lastTrack.$inferInsert = {
        isPlaying: song.is_playing,
        title: song.item.name,
        artist: song.item.artists.map((artist: { name: string }) => artist.name).join(', '),
        album: song.item.album.name,
        albumImageUrl: song.item.album.images[0]?.url,
        songUrl: song.item.external_urls.spotify,
    };

    await db.update(db_lastTrack).set(lastTrack).where(sql`(SELECT count(*) FROM ${db_lastTrack}) = 1`);
    console.info("updating complete - user playing " + lastTrack.title)

    return response.status
}

