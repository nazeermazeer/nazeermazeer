import 'dotenv/config';
import { drizzle } from 'drizzle-orm/postgres/neon-http';
import { config } from 'dotenv';
import { db_lastTrack } from '../src/db/schema';
  
config({ path: '.env.local' }); 

const db = drizzle(process.env.DATABASE_URL!);

const cors_headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'GET, OPTIONS',
}

export default async function get_spotify(request: Request) {
    try {
        if (request.method === 'OPTIONS') {
            return new Response(null, {status: 204, headers: cors_headers});
        }

        if (request.method !== 'GET') {
            return new Response(JSON.stringify({error: "that method is not allowed"}), {
                status: 405, headers: {...cors_headers, 'Content-Type': 'application/json'}
            });
        }

        const track = await db.select().from(db_lastTrack);
        return new Response(JSON.stringify(track), {
            status: 200, headers: {...cors_headers, 'Content-Type': 'application/json'}
        });
    } finally {
        db.$client.end()
    }
}