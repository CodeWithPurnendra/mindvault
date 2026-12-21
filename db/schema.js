import { sqliteTable, integer, text } from "drizzle-orm/sqlite-core";

export const collections = sqliteTable("collections", {
    id: integer("id").primaryKey({ autoIncrement: true }),
    name: text("name").notNull().unique(),
    slug: text("slug").notNull().unique(),
    dotColor: text("dot_color").notNull(),
});

export const notes = sqliteTable("notes", {
    id: integer("id").primaryKey({ autoIncrement: true }),
    title: text("title").notNull(),
    preview: text("preview").notNull(),
    collectionId: integer("collection_id").references(() => collections.id, { onDelete: "set null" }),
    isFavorite: integer("is_favorite", { mode: "boolean" }).notNull().default(false),
    updatedAt: integer("updated_at", { mode: "timestamp_ms" })
        .notNull()
        .$defaultFn(() => new Date()),
    tagsJson: text("tags_json").notNull().default("[]"),
});