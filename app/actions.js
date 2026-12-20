"use server";
import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/db";
import { notes, collections } from "@/db/schema";

function refreshPages() {
  revalidatePath("/", "layout");
}

export async function createNote(prevState, formData) {
  const title = String(formData.get("title") ?? "").trim();
  const preview = String(formData.get("preview") ?? "").trim();
  const slug = String(formData.get("collection") ?? "");
  const tags = String(formData.get("tags") ?? "")
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);

  if (!title || !preview) return { error: "Title and content are required." };

  const col = db.select().from(collections).where(eq(collections.slug, slug)).get();
  if (!col) return { error: "Please choose a valid collection." };

  db.insert(notes)
    .values({
      title,
      preview,
      collectionId: col.id,
      isFavorite: false,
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
  const next = Boolean(value);
  console.log("[setFavorite] called", { noteId, id, value, next });

  if (!Number.isInteger(id)) return { ok: false, reason: "bad id" };

  try {
    const result = db
      .update(notes)
      .set({ isFavorite: next })
      .where(eq(notes.id, id))
      .run();

    const after = db
      .select({ isFavorite: notes.isFavorite })
      .from(notes)
      .where(eq(notes.id, id))
      .get();

    refreshPages();
    return { ok: result.changes > 0, after: after?.isFavorite };
  } catch (err) {
    console.error("[setFavorite] failed", err);
    return { ok: false, reason: String(err) };
  }
}