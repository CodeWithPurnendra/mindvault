import { createClient } from "@libsql/client";
import { drizzle } from "drizzle-orm/libsql";
import { collections, notes } from "./schema.js";

try {
    process.loadEnvFile(".env.local");
} catch {}

const url = process.env.TURSO_DATABASE_URL;
if (!url) throw new Error("TURSO_DATABASE_URL is not set. Add it to .env.local.");

const client = createClient({ url, authToken: process.env.TURSO_AUTH_TOKEN });
const db = drizzle(client);

// Turns "2h ago", "3d ago", "1w ago" or "Yesterday" into a real timestamp
function parseAgo(label) {
    const HOUR = 3600 * 1000;
    if (label === "Yesterday") return Date.now() - 24 * HOUR;
    const m = /^(\d+)([hdw]) ago$/.exec(label);
    if (!m) return Date.now();
    const unit = { h: HOUR, d: 24 * HOUR, w: 7 * 24 * HOUR }[m[2]];
    return Date.now() - Number(m[1]) * unit;
}

const initialCollections = [
    { name: "Biology", slug: "biology", dotColor: "bg-emerald-500" },
    { name: "Chemistry", slug: "chemistry", dotColor: "bg-amber-500" },
    { name: "Physics", slug: "physics", dotColor: "bg-blue-500" },
    { name: "Programming", slug: "programming", dotColor: "bg-violet-500" },
    { name: "Drawing", slug: "drawing", dotColor: "bg-rose-500" },
];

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

async function main() {
    // 1. Collections
    await db.insert(collections).values(initialCollections).onConflictDoNothing();

    const slugToId = Object.fromEntries(
        (await db.select({ id: collections.id, slug: collections.slug }).from(collections))
            .map((c) => [c.slug, c.id])
    );

    // 2. Notes whose title isn't in the database yet
    const existingTitles = new Set(
        (await db.select({ title: notes.title }).from(notes)).map((n) => n.title)
    );

    const rows = initialNotes
        .filter((n) => !existingTitles.has(n.title))
        .map(({ collection, tags, updatedAt, ...rest }) => {
            const collectionId = slugToId[collection.toLowerCase()];
            if (!collectionId) {
                throw new Error(`Unknown collection "${collection}" for note "${rest.title}"`);
            }
            return {
                ...rest,
                collectionId,
                updatedAt: new Date(parseAgo(updatedAt)),
                tagsJson: JSON.stringify(tags),
            };
        });

    if (rows.length > 0) {
        await db.insert(notes).values(rows);
    }

    console.log(
        `Seed complete: ${Object.keys(slugToId).length} collections present, ` +
        `${rows.length} notes inserted, ${initialNotes.length - rows.length} skipped (already exist).`
    );
}

main()
    .catch((err) => {
        console.error("Seed failed:", err);
        process.exitCode = 1;
    })
    .finally(() => client.close());