import { Suspense } from "react"
import type { Metadata } from "next"
import { connection } from "next/server"
import { Sparkles } from "lucide-react"
import CreateNoteForm from "@/app/components/CreateNoteForm/CreateNoteForm"
import { getCollections } from "@/db/queries"

export const metadata: Metadata = {
    title: "New note",
}

async function NewNoteContent() {
    await connection()
    const collections = await getCollections()

    return (
        <main className="min-w-0 flex-1 p-5 sm:p-8">
            <header className="flex items-center gap-4 rounded-2xl border border-[var(--color-border)] bg-gradient-to-br from-[var(--color-primary)]/15 via-[var(--color-primary)]/5 to-transparent p-5 sm:p-6">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[var(--color-surface)] text-[var(--color-primary)] shadow-sm ring-1 ring-black/5">
                    <Sparkles size={24} />
                </div>
                <div>
                    <h1 className="font-serif text-2xl font-bold">What&apos;s on your mind?</h1>
                    <p className="mt-1 text-sm text-[var(--color-muted)]">
                        Write it, file it, find it later. It takes under a minute.
                    </p>
                </div>
            </header>

            <CreateNoteForm collections={collections} />
        </main>
    )
}

export default function NewNotePage() {
    return (
        <Suspense fallback={<main className="min-w-0 flex-1 p-5 sm:p-8" />}>
            <NewNoteContent />
        </Suspense>
    )
}