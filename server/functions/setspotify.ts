import dotenv from 'dotenv';

dotenv.config({ path: '.env.local' });
dotenv.config({ path: 'server/.env.local' });
dotenv.config();

type Track = {
    isPlaying: boolean;
    title: string;
    artist: string;
    album: string;
    albumImageUrl?: string;
    songUrl: string;
};

const corsHeaders = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'GET, OPTIONS',
};

let lastTrack: Track | null = null;

function jsonResponse(body: unknown, status = 200, extraHeaders: Record<string, string> = {}) {
    return new Response(JSON.stringify(body), {
        status,
        headers: {
            ...corsHeaders,
            'Content-Type': 'application/json',
            ...extraHeaders,
        },
    });
}

function stoppedResponse() {
    return jsonResponse(
        lastTrack ? { ...lastTrack, isPlaying: false } : { isPlaying: false },
        200,
        { 'Cache-Control': 'public, s-maxage=30, stale-while-revalidate=15' },
    );
}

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
        throw new Error(
            `Spotify token request failed (${response.status}): ${data.error_description ?? data.error ?? 'unknown error'}`,
        );
    }

    return data.access_token as string;
}

export default async function now_playing(): Promise<Response> {
    try {
        const accessToken = await getAccessToken();
        const response = await fetch('https://api.spotify.com/v1/me/player', {
            headers: { Authorization: `Bearer ${accessToken}` },
        });

        if (response.status === 204) {
            return stoppedResponse();
        }

        if (!response.ok) {
            const errorBody = await response.text();
            throw new Error(`Spotify playback request failed (${response.status}): ${errorBody}`);
        }

        const song = await response.json();
        if (!song?.item) {
            return stoppedResponse();
        }

        lastTrack = {
            isPlaying: song.is_playing,
            title: song.item.name,
            artist: song.item.artists.map((artist: { name: string }) => artist.name).join(', '),
            album: song.item.album.name,
            albumImageUrl: song.item.album.images[0]?.url,
            songUrl: song.item.external_urls.spotify,
        };

        return jsonResponse(lastTrack, 200, {
            'Cache-Control': 'public, s-maxage=30, stale-while-revalidate=15',
        });
    } catch (error) {
        console.error('Failed to fetch Spotify track:', error);
        return jsonResponse(
            { isPlaying: false, error: 'failed to fetch track' },
            502,
        );
    }
}
