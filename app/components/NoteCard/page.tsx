import { Dna, FlaskConical, Atom, Code, Palette, FileText } from "lucide-react"
import type { LucideIcon } from "lucide-react"
import type { NoteItem } from "@/app/data/notes"
import FavoriteButton from "../FavoirtesButton/FavoriteButton"

type CollectionStyle = {
    icon: LucideIcon
    banner: string
    accent: string
}

// Full class names are written out so Tailwind can detect them.
const collectionStyles: Record<string, CollectionStyle> = {
    Biology: {
        icon: Dna,
        banner: "from-emerald-500/25 to-teal-500/5",
        accent: "text-emerald-600",
    },
    Chemistry: {
        icon: FlaskConical,
        banner: "from-amber-500/25 to-orange-500/5",
        accent: "text-amber-600",
    },
    Physics: {
        icon: Atom,
        banner: "from-blue-500/25 to-indigo-500/5",
        accent: "text-blue-600",
    },
    Programming: {
        icon: Code,
        banner: "from-violet-500/25 to-purple-500/5",
        accent: "text-violet-600",
    },
    Drawing: {
        icon: Palette,
        banner: "from-rose-500/25 to-pink-500/5",
        accent: "text-rose-600",
    },
}

// Used for "Uncategorized" notes or any collection added later
const defaultStyle: CollectionStyle = {
    icon: FileText,
    banner: "from-gray-500/25 to-slate-500/5",
    accent: "text-gray-600",
}

function CardArt({ id }: { id: string }) {
    return (
        <svg
            viewBox="0 0 200 112"
            preserveAspectRatio="xMidYMid slice"
            className="absolute inset-0 h-full w-full"
            fill="none"
            aria-hidden="true"
        >
            <defs>
                <pattern id={id} width="14" height="14" patternUnits="userSpaceOnUse">
                    <circle cx="2" cy="2" r="1.1" fill="currentColor" opacity="0.18" />
                </pattern>
            </defs>
            <rect width="200" height="112" fill={`url(#${id})`} />
            <circle cx="165" cy="20" r="46" fill="currentColor" opacity="0.10" />
            <circle cx="185" cy="95" r="28" fill="currentColor" opacity="0.10" />
            <circle cx="20" cy="105" r="22" stroke="currentColor" strokeWidth="1.5" opacity="0.22" />
            <path d="M0 80 Q50 55 100 80 T200 70" stroke="currentColor" strokeWidth="1.5" opacity="0.22" />
        </svg>
    )
}

export default function NoteCard({ note }: { note: NoteItem }) {
    const { id, title, preview, collection, dotColor, updatedAt, isFavorite } = note
    const { icon: Icon, banner, accent } = collectionStyles[collection] ?? defaultStyle

    return (
        <article className="group flex flex-col overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] transition-all hover:-translate-y-0.5 hover:shadow-md">
            <div className={`relative h-28 shrink-0 bg-gradient-to-br ${banner} ${accent}`}>
                <CardArt id={`dots-${id}`} />

                <div className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-[var(--color-surface)] shadow-sm ring-1 ring-black/5">
                    <FavoriteButton noteId={id} isFavorite={isFavorite} />
                </div>

                <div className="absolute bottom-3 left-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--color-surface)] shadow-sm ring-1 ring-black/5">
                    <Icon size={22} />
                </div>
            </div>

            <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center gap-2">
                    <span className={`h-2 w-2 rounded-full shrink-0 ${dotColor}`} />
                    <span className="text-xs text-[var(--color-muted)]">{collection}</span>
                </div>
                <h3 className="font-serif text-base font-semibold mt-3 min-h-[3rem] line-clamp-2">
                    {title}
                </h3>
                <p className="text-sm text-[var(--color-muted)] mt-2 line-clamp-2">{preview}</p>
                <p className="text-xs text-[var(--color-muted)] mt-auto pt-4">{updatedAt}</p>
            </div>
        </article>
    )
}