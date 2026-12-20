import 'dotenv/config';
import { drizzle } from 'drizzle-orm/postgres/neon-http';
import { config } from 'dotenv';
import { db_lastTrack } from '../src/db/schema';
  
config({ path: '.env.local' }); 

const db = drizzle(process.env.DATABASE_URL!);

export default async function get_spotify() {
    try {
        const track = await db.select().from(db_lastTrack);
        const status = 200

        return new Response(JSON.stringify(track), {status,
        headers: {
            'Access-Control-Allow-Origin': '*',
            'Access-Control-Allow-Headers': 'Content-Type',
            'Access-Control-Allow-Methods': 'GET, OPTIONS',
            'Content-Type': 'application/json',
        }});
    } finally {
        db.$client.end()
    }
}