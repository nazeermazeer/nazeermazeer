import express from 'express';
import { neon } from '@neondatabase/serverless';
import 'dotenv/config';
import { drizzle } from "drizzle-orm/neon-http";
import { db_suggestions } from '../src/db/schema';

const db = drizzle(process.env.DATABASE_URL!);

export default async function submit_suggestions(request: Request) {
    if (request.method !== "POST") {
        return new Response('method not allowed', { status: 405 });
    }

    try {
        const data = request.formData()
        const content = (await data).get('content') as string;

        await db.insert(db_suggestions).values({content: content})

        return Response.redirect('https://unfound.2bd.net', 303);
    } catch (error) {
        console.error('suggestion save error:', error);
        return new Response('internal server error: failed to save suggestion', { status: 500 });
    }
}