import { Search, Plus, FileText, Folder, Star } from "lucide-react"
import Link from "next/link"
import NoteCard from "@/app/components/NoteCard/page"
import {
  getAllNotes,
  getCollections,
  getFavoriteNotes,
  getRecentNotes,
} from "@/db/queries"


export default function Home() {
  const totalNotes = getAllNotes().length
  const totalCollections = getCollections().length
  const totalFavorites = getFavoriteNotes().length
  const recentNotes = getRecentNotes(3)

  const stats = [
    {
      label: "Total Notes",
      value: totalNotes,
      icon: FileText,
      caption: `Across ${totalCollections} collections`,
      href: "/notes",
    },
    {
      label: "Collections",
      value: totalCollections,
      icon: Folder,
      caption: "Organized workspaces",
      href: "/collections",
    },
    {
      label: "Favorites",
      value: totalFavorites,
      icon: Star,
      caption: "Pinned for quick access",
      href: "/favorites",
    },
  ]

  return (
    <main className="min-w-0 flex-1 p-5 sm:p-8">
      <header className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-serif text-2xl font-bold">Good Morning</h1>
          <p className="font-sans text-sm font-medium text-[var(--color-muted)] mt-1.5">
            A little progress every day adds up.
          </p>
        </div>

        <form action="/notes" method="get" role="search" className="relative w-full sm:w-72">
          <Search size={18} color="gray" className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            name="q"
            id="search"
            aria-label="Search notes"
            placeholder="Search notes..."
            className="w-full pl-9 pr-4 py-2 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] text-sm focus:outline-none focus:border-[var(--color-primary)]"
          />
        </form>
      </header>

      <section className="flex items-center justify-between gap-6 mt-8">
        <h2 className="font-serif text-[var(--color-muted)]">Your ideas, organized</h2>
        <Link
          href="/notes/new"
          className="shrink-0 bg-[var(--color-primary)] inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-white text-sm font-medium transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
        >
          <Plus size={16} className="shrink-0" />
          New note
        </Link>
      </section>

      <section className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {stats.map(({ label, value, icon: Icon, caption, href }) => (
          <Link
            key={label}
            href={href}
            className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 transition-all hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
          >
            <div className="flex items-center justify-between">
              <h2 className="text-sm text-[var(--color-muted)]">{label}</h2>
              <Icon size={18} className="text-[var(--color-muted)]" />
            </div>
            <div className="text-2xl font-bold mt-2">{value}</div>
            <p className="text-xs text-[var(--color-muted)] mt-1">{caption}</p>
          </Link>
        ))}
      </section>

      <section className="mt-8">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-serif text-lg font-semibold">Recent Notes</h2>
          <Link href="/notes" className="text-sm text-[var(--color-primary)] hover:underline">
            View All
          </Link>
        </div>

        {recentNotes.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {recentNotes.map((note) => (
              <NoteCard key={note.id} note={note} />
            ))}
          </div>
        ) : (
          <p className="text-sm text-[var(--color-muted)]">No notes yet. Create your first one.</p>
        )}
      </section>
    </main>
  )
}