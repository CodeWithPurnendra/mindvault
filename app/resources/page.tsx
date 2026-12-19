import type { Metadata } from "next"
import { Bookmark } from "lucide-react"

export const metadata: Metadata = {
    title: "Resources",
}

export default function ResourcesPage() {
    return (
        <main className="min-w-0 flex-1 p-5 sm:p-8">
            <header>
                <h1 className="font-serif text-2xl font-bold">Resources</h1>
                <p className="text-sm text-[var(--color-muted)] mt-1.5">
                    Links, books and references for your studies.
                </p>
            </header>

            <div className="mt-16 flex flex-col items-center text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)]">
                    <Bookmark size={22} className="text-[var(--color-muted)]" />
                </div>
                <h2 className="font-serif text-lg font-semibold mt-4">Nothing saved yet</h2>
                <p className="text-sm text-[var(--color-muted)] mt-1">
                    Resources you save will appear here.
                </p>
            </div>
        </main>
    )
}