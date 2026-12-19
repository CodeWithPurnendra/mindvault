// app/data/notes.ts

export const collections = [
    "Biology",
    "Chemistry",
    "Physics",
    "Programming",
    "Drawing",
] as const

export type CollectionName = (typeof collections)[number]

export type NoteItem = {
    id: number
    title: string
    preview: string
    collection: CollectionName
    dotColor: string
    updatedAt: string
    isFavorite: boolean
    tags?: string[]
}

// Full Tailwind class names are written out so Tailwind can detect them.
export const notes: NoteItem[] = [
    // Newest three first, so notes.slice(0, 3) matches your dashboard's Recent Notes.
    {
        id: 1,
        title: "Nitrogen Cycle in Freshwater Ecosystems",
        preview: "Ammonia is converted to nitrite and then nitrate by nitrifying bacteria. Low dissolved oxygen slows this process and can cause ammonia buildup.",
        collection: "Biology",
        dotColor: "bg-emerald-500",
        updatedAt: "2h ago",
        isFavorite: true,
        tags: ["ecology", "water quality"],
    },
    {
        id: 2,
        title: "Newton's Laws: Quick Revision",
        preview: "Covers inertia, F = ma, and action-reaction pairs with one worked example for each. Includes common mistakes in free-body diagrams.",
        collection: "Physics",
        dotColor: "bg-blue-500",
        updatedAt: "Yesterday",
        isFavorite: false,
        tags: ["mechanics", "revision"],
    },
    {
        id: 3,
        title: "React useEffect Cleanup Patterns",
        preview: "Notes on when to return a cleanup function, such as for event listeners, timers, and subscriptions. Also covers how the dependency array affects re-runs.",
        collection: "Programming",
        dotColor: "bg-amber-500",
        updatedAt: "3d ago",
        isFavorite: true,
        tags: ["react", "hooks"],
    },
    {
        id: 4,
        title: "Photosynthesis: Light and Dark Reactions",
        preview: "The light reactions make ATP and NADPH in the thylakoid membranes. The Calvin cycle then uses them to fix CO2 into sugars in the stroma.",
        collection: "Biology",
        dotColor: "bg-emerald-500",
        updatedAt: "4d ago",
        isFavorite: false,
        tags: ["plants", "NEET"],
    },
    {
        id: 5,
        title: "Dissolved Oxygen and Fish Survival",
        preview: "How temperature, salinity, and algal blooms change dissolved oxygen levels, and the thresholds where fish start showing stress.",
        collection: "Biology",
        dotColor: "bg-emerald-500",
        updatedAt: "1w ago",
        isFavorite: false,
        tags: ["hydrobiology"],
    },
    {
        id: 6,
        title: "Periodic Table Trends",
        preview: "Atomic radius, ionization energy, and electronegativity across periods and down groups, with the exceptions that come up most in exams.",
        collection: "Chemistry",
        dotColor: "bg-purple-500",
        updatedAt: "5h ago",
        isFavorite: false,
        tags: ["inorganic", "revision"],
    },
    {
        id: 7,
        title: "Organic Reaction Mechanisms: SN1 vs SN2",
        preview: "SN1 goes through a carbocation and favors tertiary substrates. SN2 is a single concerted step that favors primary substrates and strong nucleophiles.",
        collection: "Chemistry",
        dotColor: "bg-purple-500",
        updatedAt: "2d ago",
        isFavorite: true,
        tags: ["organic", "mechanisms"],
    },
    {
        id: 8,
        title: "Work, Energy and Power Formulas",
        preview: "A one-page summary of the work-energy theorem, kinetic and potential energy, and conservation of energy, with unit checks for each formula.",
        collection: "Physics",
        dotColor: "bg-blue-500",
        updatedAt: "6d ago",
        isFavorite: false,
        tags: ["formulas", "NEET"],
    },
    {
        id: 9,
        title: "FastAPI Dependency Injection Basics",
        preview: "How Depends() works for shared logic like database sessions and auth checks, and how to override dependencies in tests.",
        collection: "Programming",
        dotColor: "bg-amber-500",
        updatedAt: "5d ago",
        isFavorite: false,
        tags: ["fastapi", "python"],
    },
    {
        id: 10,
        title: "Next.js Server vs Client Components",
        preview: "Server components are the default. Add \"use client\" only for state, effects, or browser APIs, and keep client boundaries as small as possible.",
        collection: "Programming",
        dotColor: "bg-amber-500",
        updatedAt: "1w ago",
        isFavorite: false,
        tags: ["nextjs", "app router"],
    },
    {
        id: 11,
        title: "Basics of Shading and Light Direction",
        preview: "Pick one light source, then map highlight, midtone, core shadow, and cast shadow. Practice on simple spheres and cubes first.",
        collection: "Drawing",
        dotColor: "bg-pink-500",
        updatedAt: "3d ago",
        isFavorite: false,
        tags: ["fundamentals", "practice"],
    },
    {
        id: 12,
        title: "Gesture Drawing Warm-up Routine",
        preview: "A 15-minute routine: ten 30-second poses, five 1-minute poses, and two 5-minute poses. Focus on the line of action, not on details.",
        collection: "Drawing",
        dotColor: "bg-pink-500",
        updatedAt: "2w ago",
        isFavorite: false,
        tags: ["warm-up"],
    },
]

export function isCollectionName(value: string | undefined): value is CollectionName {
    return collections.some((name) => name === value)
}

// Case-insensitive lookup: "drawing", "Drawing" and "DRAWING" all return "Drawing".
export function findCollection(value: string | undefined): CollectionName | undefined {
    if (!value) return undefined
    const wanted = value.trim().toLowerCase()
    return collections.find((name) => name.toLowerCase() === wanted)
}

export function getNotesByCollection(collection: CollectionName): NoteItem[] {
    return notes.filter((note) => note.collection === collection)
}

export function getFavoriteNotes(): NoteItem[] {
    return notes.filter((note) => note.isFavorite)
}