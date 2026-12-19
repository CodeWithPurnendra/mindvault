import type { Metadata } from "next"
import Link from "next/link"
import { collections, getNotesByCollection } from "@/app/data/notes"

export const metadata: Metadata = {
    title: "Collections",
}

export default function CollectionsPage() {
    return (
        <main className="min-w-0 flex-1 p-5 sm:p-8">
            <header>
                <h1 className="font-serif text-2xl font-bold">Collections</h1>
                <p className="text-sm text-[var(--color-muted)] mt-1.5">
                    {collections.length} workspaces to organize your notes
                </p>
            </header>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {collections.map((name) => {
                    const items = getNotesByCollection(name)
                    const dotColor = items[0]?.dotColor ?? "bg-gray-400"

                    return (
                        <Link
                            key={name}
                            href={`/notes?collection=${name}`}
                            className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 transition-all hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
                        >
                            <div className="flex items-center gap-2">
                                <span className={`h-2.5 w-2.5 rounded-full ${dotColor}`} />
                                <h2 className="font-serif text-base font-semibold">{name}</h2>
                            </div>
                            <p className="text-2xl font-bold mt-3">{items.length}</p>
                            <p className="text-xs text-[var(--color-muted)] mt-1">
                                {items.length === 1 ? "note" : "notes"}
                            </p>
                        </Link>
                    )
                })}
            </div>
        </main>
    )
}