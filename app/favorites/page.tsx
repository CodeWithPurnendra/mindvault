import { Suspense } from "react"
import type { Metadata } from "next"
import Link from "next/link"
import { connection } from "next/server"
import { Star } from "lucide-react"
import NoteCard from "@/app/components/NoteCard/page"
import { getFavoriteNotes } from "@/db/queries"

export const metadata: Metadata = {
    title: "Favorites",
}

async function FavoritesContent() {
    await connection()
    const favorites = getFavoriteNotes()

    return (
        <main className="min-w-0 flex-1 p-5 sm:p-8">
            <header>
                <h1 className="font-serif text-2xl font-bold">Favorites</h1>
                <p className="text-sm text-[var(--color-muted)] mt-1.5">
                    {favorites.length} pinned {favorites.length === 1 ? "note" : "notes"}
                </p>
            </header>

            {favorites.length > 0 ? (
                <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {favorites.map((note) => (
                        <NoteCard key={note.id} note={note} />
                    ))}
                </div>
            ) : (
                <div className="mt-16 flex flex-col items-center text-center">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]">
                        <Star size={22} className="text-[var(--color-muted)]" />
                    </div>
                    <h2 className="font-serif text-lg font-semibold mt-4">No favorites yet</h2>
                    <p className="text-sm text-[var(--color-muted)] mt-1">
                        Star a note to pin it here for quick access.
                    </p>
                    <Link
                        href="/notes"
                        className="mt-4 text-sm text-[var(--color-primary)] hover:underline"
                    >
                        Browse all notes
                    </Link>
                </div>
            )}
        </main>
    )
}

export default function FavoritesPage() {
    return (
        <Suspense fallback={<main className="min-w-0 flex-1 p-5 sm:p-8" />}>
            <FavoritesContent />
        </Suspense>
    )
}