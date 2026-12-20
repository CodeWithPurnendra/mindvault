import "server-only";
import { db } from "./index";
import { notes, collections } from "./schema";
import { eq, desc, count } from "drizzle-orm";

export function getAllNotes() {
  return db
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
    .orderBy(desc(notes.id))
    .all()
    .map(({ tagsJson, collection, dotColor, ...n }) => ({
      ...n,
      collection: collection ?? "Uncategorized",
      dotColor: dotColor ?? "bg-gray-400",
      tags: JSON.parse(tagsJson),
    }));
}

export function getCollections() {
  return db.select().from(collections).orderBy(collections.id).all();
}

// Each collection with its note count (0 if empty)
export function getCollectionsWithCounts() {
  return db
    .select({
      id: collections.id,
      name: collections.name,
      slug: collections.slug,
      dotColor: collections.dotColor,
      noteCount: count(notes.id),
    })
    .from(collections)
    .leftJoin(notes, eq(notes.collectionId, collections.id))
    .groupBy(collections.id)
    .orderBy(collections.id)
    .all();
}

// Accepts a slug or a name (any case) and returns the collection's name, or undefined
export function findCollection(value) {
  if (!value) return undefined;
  const v = value.trim().toLowerCase();
  return getCollections().find(
    (c) => c.slug === v || c.name.toLowerCase() === v
  )?.name;
}

export function getNotesByCollection(name) {
  return getAllNotes().filter((n) => n.collection === name);
}

export function getFavoriteNotes() {
  return getAllNotes().filter((n) => n.isFavorite);
}

export function getRecentNotes(limit = 3) {
  return getAllNotes().slice(0, limit);
}