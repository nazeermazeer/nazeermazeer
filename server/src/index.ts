import 'dotenv/config';
import { drizzle } from 'drizzle-orm/postgres/neon-http';
import { db_suggestions } from './db/schema';
import { config } from 'dotenv';
  
config({ path: '.env.local' }); 

const db = drizzle(process.env.DATABASE_URL!);

async function main() {
    const suggestion: typeof db_suggestions.$inferInsert = {
        content: 'Thick of It by KSI',
    };

    await db.insert(db_suggestions).values(suggestion);
    console.log('new user created!')

    const suggestions = await db.select().from(db_suggestions);
    console.log('getting all suggestions from the database: ', db_suggestions)

    console.log(suggestions[0].id)
}

main().finally(() => db.$client.end());