import { integer, pgTable, text, timestamp } from "drizzle-orm/pg-core";

export const db_suggestions = pgTable("suggestions", {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    timestamp: timestamp('timestamp').defaultNow().notNull(),
    content: text()
});