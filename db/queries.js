import "server-only";
import { db } from "./index";
import { notes, collections } from "./schema";
import { and, eq, desc, count } from "drizzle-orm";
import { formatRelative } from "./time";

function parseTags(json) {
    try {
        const parsed = JSON.parse(json);
        return Array.isArray(parsed) ? parsed : [];
    } catch {
        return [];
    }
}

export async function getAllNotes(userId) {
    const rows = await db
        .select({
            id: notes.id,
            title: notes.title,
            preview: notes.preview,
            isFavorite: notes.isFavorite,
            updatedAt: notes.updatedAt,
            tagsJson: notes.tagsJson,
            collection: collections.name,
            dotColor: collections.dotColor,
        })
        .from(notes)
        .leftJoin(collections, eq(notes.collectionId, collections.id))
        .where(eq(notes.userId, userId))
        .orderBy(desc(notes.updatedAt), desc(notes.id));

    return rows.map(({ tagsJson, collection, dotColor, updatedAt, ...n }) => ({
        ...n,
        collection: collection ?? "Uncategorized",
        dotColor: dotColor ?? "bg-gray-400",
        updatedAt: formatRelative(updatedAt.getTime()),
        tags: parseTags(tagsJson),
    }));
}

// Collections are shared by everyone
export async function getCollections() {
    return db.select().from(collections).orderBy(collections.id);
}

// Each collection with the number of THIS user's notes in it
export async function getCollectionsWithCounts(userId) {
    return db
        .select({
            id: collections.id,
            name: collections.name,
            slug: collections.slug,
            dotColor: collections.dotColor,
            noteCount: count(notes.id),
        })
        .from(collections)
        .leftJoin(
            notes,
            and(eq(notes.collectionId, collections.id), eq(notes.userId, userId))
        )
        .groupBy(collections.id)
        .orderBy(collections.id);
}

// Accepts a slug or a name (any case) and returns the collection's name, or undefined
export async function findCollection(value) {
    if (!value) return undefined;
    const v = value.trim().toLowerCase();
    const all = await getCollections();
    return all.find((c) => c.slug === v || c.name.toLowerCase() === v)?.name;
}

export async function getNotesByCollection(name, userId) {
    const all = await getAllNotes(userId);
    return all.filter((n) => n.collection === name);
}

export async function getFavoriteNotes(userId) {
    const all = await getAllNotes(userId);
    return all.filter((n) => n.isFavorite);
}

export async function getRecentNotes(userId, limit = 3) {
    const all = await getAllNotes(userId);
    return all.slice(0, limit);
}