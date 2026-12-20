"use server";
import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/db";
import { notes, collections } from "@/db/schema";

const MAX_TITLE = 120;
const MAX_TAGS = 10;
const MAX_TAG_LENGTH = 30;

function refreshPages() {
  revalidatePath("/", "layout");
}

function cleanTags(raw) {
  const seen = new Set();
  const result = [];

  for (const part of String(raw ?? "").split(",")) {
    const tag = part.trim().slice(0, MAX_TAG_LENGTH);
    const key = tag.toLowerCase();
    if (!tag || seen.has(key)) continue;
    seen.add(key);
    result.push(tag);
    if (result.length === MAX_TAGS) break;
  }

  return result;
}

export async function createNote(prevState, formData) {
  const title = String(formData.get("title") ?? "").trim();
  const preview = String(formData.get("preview") ?? "").trim();
  const slug = String(formData.get("collection") ?? "");
  const isFavorite = formData.get("favorite") === "on";
  const tags = cleanTags(formData.get("tags"));

  if (!title || !preview) return { error: "Title and content are required." };
  if (title.length > MAX_TITLE) {
    return { error: `Title must be ${MAX_TITLE} characters or fewer.` };
  }

  const col = db.select().from(collections).where(eq(collections.slug, slug)).get();
  if (!col) return { error: "Please choose a valid collection." };

  db.insert(notes)
    .values({
      title,
      preview,
      collectionId: col.id,
      isFavorite,
      updatedAt: "Just now",
      tagsJson: JSON.stringify(tags),
    })
    .run();

  refreshPages();
  redirect("/notes");
}

// The button sends the exact value it wants, so a repeated or stale click can't flip it back.
export async function setFavorite(noteId, value) {
  const id = Number(noteId);
  if (!Number.isInteger(id) || id < 1) return { ok: false };

  const result = db
    .update(notes)
    .set({ isFavorite: Boolean(value) })
    .where(eq(notes.id, id))
    .run();

  refreshPages();

  return { ok: result.changes > 0 };
}