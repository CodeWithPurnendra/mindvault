import { Suspense } from "react"
import Link from "next/link"
import { Plus } from "lucide-react"
import NoteCard from "@/app/components/NoteCard/page"
import SearchBar from "@/app/components/SearchBar/SearchBar"
import { getAllNotes, getNotesByCollection, findCollection } from "@/db/queries"
import type { NoteItem } from "@/app/data/notes"

type NotesSearchParams = Promise<{ collection?: string; q?: string }>

function matchesQuery(note: NoteItem, query: string) {
    const haystack = [note.title, note.preview, note.collection, ...(note.tags ?? [])]
        .join(" ")
        .toLowerCase()
    return haystack.includes(query)
}

function NotesFallback() {
    return (
        <main className="min-w-0 flex-1 p-5 sm:p-8">
            <div className="h-8 w-40 animate-pulse rounded-lg bg-[var(--color-border)]" />
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[1, 2, 3].map((n) => (
                    <div
                        key={n}
                        className="h-72 animate-pulse rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]"
                    />
                ))}
            </div>
        </main>
    )
}

async function NotesContent({ searchParams }: { searchParams: NotesSearchParams }) {
    const { collection, q } = await searchParams

    const activeCollection = findCollection(collection)
    const query = typeof q === "string" ? q.trim().toLowerCase() : ""

    const baseNotes: NoteItem[] = activeCollection
        ? getNotesByCollection(activeCollection)
        : getAllNotes()
    const visibleNotes = query ? baseNotes.filter((note) => matchesQuery(note, query)) : baseNotes

    const hasFilters = Boolean(activeCollection || query)

    return (
        <main className="min-w-0 flex-1 p-5 sm:p-8">
            <header className="flex items-center justify-between gap-4">
                <div>
                    <h1 className="font-serif text-2xl font-bold">{activeCollection ?? "All Notes"}</h1>
                    <p className="text-sm text-[var(--color-muted)] mt-1.5">
                        {visibleNotes.length} {visibleNotes.length === 1 ? "note" : "notes"}
                        {query && <> matching “{q?.trim()}”</>}
                    </p>
                </div>
                <Link
                    href="/notes/new"
                    className="shrink-0 bg-[var(--color-primary)] inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-white text-sm font-medium transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
                >
                    <Plus size={16} className="shrink-0" />
                    New note
                </Link>
            </header>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <SearchBar />
                {hasFilters && (
                    <Link
                        href="/notes"
                        className="text-sm text-[var(--color-primary)] hover:underline"
                    >
                        Clear all filters
                    </Link>
                )}
            </div>

            {visibleNotes.length > 0 ? (
                <div className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {visibleNotes.map((note) => (
                        <NoteCard key={note.id} note={note} />
                    ))}
                </div>
            ) : (
                <p className="mt-10 text-center text-sm text-[var(--color-muted)]">
                    {query
                        ? "No notes match your search. Try a different word."
                        : "No notes in this collection yet."}
                </p>
            )}
        </main>
    )
}

export default function NotesPage({ searchParams }: { searchParams: NotesSearchParams }) {
    return (
        <Suspense fallback={<NotesFallback />}>
            <NotesContent searchParams={searchParams} />
        </Suspense>
    )
}