import fs from "node:fs";
import path from "node:path";
import Database from "better-sqlite3";
import { drizzle } from "drizzle-orm/better-sqlite3";
import { eq } from "drizzle-orm";
import { collections, notes } from "./schema.js";

const dataDir = path.join(process.cwd(), "data");
fs.mkdirSync(dataDir, { recursive: true });

const sqlite = new Database(path.join(dataDir, "mindvault.db"));
sqlite.pragma("foreign_keys = ON");

const db = drizzle(sqlite);

// ---------- 1. Collections ----------
const initialCollections = [
  { name: "Biology", slug: "biology", dotColor: "bg-emerald-500" },
  { name: "Chemistry", slug: "chemistry", dotColor: "bg-amber-500" },
  { name: "Physics", slug: "physics", dotColor: "bg-blue-500" },
  { name: "Programming", slug: "programming", dotColor: "bg-violet-500" },
  { name: "Drawing", slug: "drawing", dotColor: "bg-rose-500" },
];

db.insert(collections).values(initialCollections).onConflictDoNothing().run();

// slug -> id map for the integer foreign keys
const slugToId = Object.fromEntries(
  db.select({ id: collections.id, slug: collections.slug }).from(collections).all()
    .map((c) => [c.slug, c.id])
);

// ---------- 2. Notes (static data, no ids, no dotColor) ----------
const initialNotes = [
  { title: "Nitrogen Cycle in Freshwater Ecosystems", preview: "Ammonia is converted to nitrite and then nitrate by nitrifying bacteria. Low dissolved oxygen slows this process and can cause ammonia buildup.", collection: "Biology", updatedAt: "2h ago", isFavorite: true, tags: ["ecology", "water quality"] },
  { title: "Newton's Laws: Quick Revision", preview: "Covers inertia, F = ma, and action-reaction pairs with one worked example for each. Includes common mistakes in free-body diagrams.", collection: "Physics", updatedAt: "Yesterday", isFavorite: false, tags: ["mechanics", "revision"] },
  { title: "React useEffect Cleanup Patterns", preview: "Notes on when to return a cleanup function, such as for event listeners, timers, and subscriptions. Also covers how the dependency array affects re-runs.", collection: "Programming", updatedAt: "3d ago", isFavorite: true, tags: ["react", "hooks"] },
  { title: "Photosynthesis: Light and Dark Reactions", preview: "The light reactions make ATP and NADPH in the thylakoid membranes. The Calvin cycle then uses them to fix CO2 into sugars in the stroma.", collection: "Biology", updatedAt: "4d ago", isFavorite: false, tags: ["plants", "NEET"] },
  { title: "Dissolved Oxygen and Fish Survival", preview: "How temperature, salinity, and algal blooms change dissolved oxygen levels, and the thresholds where fish start showing stress.", collection: "Biology", updatedAt: "1w ago", isFavorite: false, tags: ["hydrobiology"] },
  { title: "Periodic Table Trends", preview: "Atomic radius, ionization energy, and electronegativity across periods and down groups, with the exceptions that come up most in exams.", collection: "Chemistry", updatedAt: "5h ago", isFavorite: false, tags: ["inorganic", "revision"] },
  { title: "Organic Reaction Mechanisms: SN1 vs SN2", preview: "SN1 goes through a carbocation and favors tertiary substrates. SN2 is a single concerted step that favors primary substrates and strong nucleophiles.", collection: "Chemistry", updatedAt: "2d ago", isFavorite: true, tags: ["organic", "mechanisms"] },
  { title: "Work, Energy and Power Formulas", preview: "A one-page summary of the work-energy theorem, kinetic and potential energy, and conservation of energy, with unit checks for each formula.", collection: "Physics", updatedAt: "6d ago", isFavorite: false, tags: ["formulas", "NEET"] },
  { title: "FastAPI Dependency Injection Basics", preview: "How Depends() works for shared logic like database sessions and auth checks, and how to override dependencies in tests.", collection: "Programming", updatedAt: "5d ago", isFavorite: false, tags: ["fastapi", "python"] },
  { title: "Next.js Server vs Client Components", preview: "Server components are the default. Add \"use client\" only for state, effects, or browser APIs, and keep client boundaries as small as possible.", collection: "Programming", updatedAt: "1w ago", isFavorite: false, tags: ["nextjs", "app router"] },
  { title: "Basics of Shading and Light Direction", preview: "Pick one light source, then map highlight, midtone, core shadow, and cast shadow. Practice on simple spheres and cubes first.", collection: "Drawing", updatedAt: "3d ago", isFavorite: false, tags: ["fundamentals", "practice"] },
  { title: "Gesture Drawing Warm-up Routine", preview: "A 15-minute routine: ten 30-second poses, five 1-minute poses, and two 5-minute poses. Focus on the line of action, not on details.", collection: "Drawing", updatedAt: "2w ago", isFavorite: false, tags: ["warm-up"] },
];

// ---------- 3. Insert only notes whose title doesn't exist yet ----------
const existingTitles = new Set(
  db.select({ title: notes.title }).from(notes).all().map((n) => n.title)
);

const rows = initialNotes
  .filter((n) => !existingTitles.has(n.title))
  .map(({ collection, tags, ...rest }) => {
    const collectionId = slugToId[collection.toLowerCase()];
    if (!collectionId) throw new Error(`Unknown collection "${collection}" for note "${rest.title}"`);
    return { ...rest, collectionId, tagsJson: JSON.stringify(tags) };
  });

if (rows.length > 0) {
  db.insert(notes).values(rows).run();
}

console.log(
  `Seed complete: ${Object.keys(slugToId).length} collections present, ` +
  `${rows.length} notes inserted, ${initialNotes.length - rows.length} skipped (already exist).`
);

sqlite.close();