import { defineConfig } from "@neon/config/v1";

export default defineConfig({
  // Declare your Neon services here
  auth: false,
  // Branch policy: per-branch tuning
  branch: (branch) => {
    if (branch.isDefault) {
      // Default branch: no overrides, uses project defaults
      return {};
    }
    if (!branch.exists) {
      // New non-default branches: auto-expire
      // Run `neon checkout <name>` to create a new branch with these settings
      return { ttl: "7d" };
    }
    // Existing branch: no changes
    return {};
  },

  functions: {
    'getspotify': {
      name: 'Get Spotify',
      source: './functions/getspotify.ts',
      env: {
        SPOTIFY_CLIENT_ID: { value: process.env.SPOTIFY_CLIENT_ID, required: true },
        SPOTIFY_CLIENT_SECRET: { value: process.env.SPOTIFY_CLIENT_SECRET, required: true },
        SPOTIFY_REFRESH_TOKEN: { value: process.env.SPOTIFY_REFRESH_TOKEN, required: true },
      },
    },
    'setspotify': {
      name: 'Get Spotify',
      source: './functions/setspotify.ts',
      env: {
        SPOTIFY_CLIENT_ID: { value: process.env.SPOTIFY_CLIENT_ID, required: true },
        SPOTIFY_CLIENT_SECRET: { value: process.env.SPOTIFY_CLIENT_SECRET, required: true },
        SPOTIFY_REFRESH_TOKEN: { value: process.env.SPOTIFY_REFRESH_TOKEN, required: true }
      }
    }
  },
});
