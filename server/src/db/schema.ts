import { boolean, integer, pgTable, text, timestamp } from "drizzle-orm/pg-core";

export const db_suggestions = pgTable("suggestions", {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    timestamp: timestamp('timestamp').defaultNow().notNull(),
    content: text('content').notNull()
});

export const db_lastTrack = pgTable("lastTrack", {
    isPlaying: boolean("is_playing").default(false).notNull(),
    title: text('title').notNull(),
    artist: text('artist').notNull(),
    album: text('album').notNull(),
    albumImageUrl: text('albumImageUrl'),
    songUrl: text('songUrl').notNull(),
    updatedAt: timestamp('timestamp').defaultNow().$onUpdate(() => new Date()).notNull()
});