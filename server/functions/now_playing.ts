import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config({ path: '.env.local' });
dotenv.config({ path: 'server/.env.local' });
dotenv.config();

const app = express();
app.use(cors());

const { SPOTIFY_CLIENT_ID, SPOTIFY_CLIENT_SECRET, SPOTIFY_REFRESH_TOKEN } = process.env;

function missingSpotifyConfig() {
  return [
    ['SPOTIFY_CLIENT_ID', SPOTIFY_CLIENT_ID],
    ['SPOTIFY_CLIENT_SECRET', SPOTIFY_CLIENT_SECRET],
    ['SPOTIFY_REFRESH_TOKEN', SPOTIFY_REFRESH_TOKEN],
  ]
    .filter(([, value]) => !value)
    .map(([name]) => name);
}

async function getAccessToken() {
  const basicAuth = Buffer.from(`${SPOTIFY_CLIENT_ID}:${SPOTIFY_CLIENT_SECRET}`).toString('base64');
  const response = await fetch('https://accounts.spotify.com/api/token', {
    method: 'POST',
    headers: {
      Authorization: `Basic ${basicAuth}`,
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: new URLSearchParams({
      grant_type: 'refresh_token',
      refresh_token: SPOTIFY_REFRESH_TOKEN ?? '',
    }),
  });
  const data = await response.json();

  if (!response.ok || !data.access_token) {
    throw new Error(`Spotify token request failed (${response.status}): ${data.error_description ?? data.error ?? 'unknown error'}`);
  }

  return data.access_token as string;
}

app.get('/api/now-playing', async (req, res) => {
  try {
    const missingConfig = missingSpotifyConfig();
    if (missingConfig.length > 0) {
      throw new Error(`Missing Spotify configuration: ${missingConfig.join(', ')}`);
    }

    const accessToken = await getAccessToken();

    const response = await fetch('https://api.spotify.com/v1/me/player', {
      headers: { Authorization: `Bearer ${accessToken}` },
    });

    if (response.status === 204) {
      return res.json({ isPlaying: false });
    }

    if (!response.ok) {
      const errorBody = await response.text();
      throw new Error(`Spotify playback request failed (${response.status}): ${errorBody}`);
    }

    const song = await response.json();
    if (!song?.item) {
      return res.json({ isPlaying: false });
    }

    res.setHeader('Cache-Control', 'public, s-maxage=30, stale-while-revalidate=15');

    return res.json({
      isPlaying: song.is_playing,
      title: song.item.name,
      artist: song.item.artists.map((a: { name: string }) => a.name).join(', '),
      album: song.item.album.name,
      albumImageUrl: song.item.album.images[0]?.url,
      songUrl: song.item.external_urls.spotify,
    });
  } catch (error) {
    console.error('Failed to fetch Spotify track:', error);
    return res.status(502).json({
      isPlaying: false,
      error: 'failed to fetch track',
    });
  }
});

app.listen(3000, () => console.log('spotify API running on http://localhost:3000/api/now-playing'));
