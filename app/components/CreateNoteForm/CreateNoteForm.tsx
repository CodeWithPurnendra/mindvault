"use client"

import Link from "next/link"
import { useActionState, useRef, useState } from "react"
import type { KeyboardEvent } from "react"
import {
    Atom,
    Check,
    Code,
    Dna,
    FileText,
    FlaskConical,
    Palette,
    Plus,
    Star,
    X,
} from "lucide-react"
import type { LucideIcon } from "lucide-react"
import { createNote } from "@/app/actions"

type Collection = {
    id: number
    name: string
    slug: string
    dotColor: string
}

type FormState = { error: string | null }

type CreateNoteAction = (prevState: FormState, formData: FormData) => Promise<FormState>

type CollectionStyle = {
    icon: LucideIcon
    banner: string
    accent: string
}

// Full class names are written out so Tailwind can detect them.
const collectionStyles: Record<string, CollectionStyle> = {
    Biology: { icon: Dna, banner: "from-emerald-500/25 to-teal-500/5", accent: "text-emerald-600" },
    Chemistry: { icon: FlaskConical, banner: "from-amber-500/25 to-orange-500/5", accent: "text-amber-600" },
    Physics: { icon: Atom, banner: "from-blue-500/25 to-indigo-500/5", accent: "text-blue-600" },
    Programming: { icon: Code, banner: "from-violet-500/25 to-purple-500/5", accent: "text-violet-600" },
    Drawing: { icon: Palette, banner: "from-rose-500/25 to-pink-500/5", accent: "text-rose-600" },
}

const defaultStyle: CollectionStyle = {
    icon: FileText,
    banner: "from-gray-500/25 to-slate-500/5",
    accent: "text-gray-600",
}

const defaultTagIdeas = ["revision", "important", "ideas", "to-review"]

const tagIdeas: Record<string, string[]> = {
    biology: ["NEET", "diagram", "revision", "ecology"],
    chemistry: ["NEET", "organic", "formulas", "revision"],
    physics: ["NEET", "formulas", "numericals", "revision"],
    programming: ["react", "nextjs", "python", "snippet"],
    drawing: ["practice", "fundamentals", "warm-up", "reference"],
}

const inputClass =
    "w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-2.5 text-sm transition-colors focus:outline-none focus:border-[var(--color-primary)] focus:ring-2 focus:ring-[var(--color-primary)]/15"

function StepHeading({ n, title, hint }: { n: number; title: string; hint: string }) {
    return (
        <div className="mb-3 flex items-center gap-3">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--color-primary)] text-xs font-semibold text-white">
                {n}
            </span>
            <div>
                <h2 className="text-sm font-semibold leading-none">{title}</h2>
                <p className="mt-1 text-xs text-[var(--color-muted)]">{hint}</p>
            </div>
        </div>
    )
}

export default function CreateNoteForm({ collections = [] }: { collections?: Collection[] }) {
    // actions.js is plain JavaScript, so its return type is described here
    const [state, formAction, pending] = useActionState(
        createNote as CreateNoteAction,
        { error: null }
    )
    const formRef = useRef<HTMLFormElement>(null)

    const [title, setTitle] = useState("")
    const [preview, setPreview] = useState("")
    const [slug, setSlug] = useState(collections[0]?.slug ?? "")
    const [tags, setTags] = useState<string[]>([])
    const [tagInput, setTagInput] = useState("")
    const [favorite, setFavorite] = useState(false)

    const selected = collections.find((c) => c.slug === slug)
    const { icon: Icon, banner, accent } = (selected && collectionStyles[selected.name]) || defaultStyle

    const words = preview.trim() ? preview.trim().split(/\s+/).length : 0
    const missing = !title.trim()
        ? "Add a title to continue"
        : !preview.trim()
          ? "Write a few words in your note"
          : ""
    const canSave = missing === "" && !pending

    // Confirmed tags plus whatever is still being typed in the tag box
    const pendingTag = tagInput.trim().replace(/,+$/, "").trim()
    const allTags =
        pendingTag && !tags.some((t) => t.toLowerCase() === pendingTag.toLowerCase())
            ? [...tags, pendingTag]
            : tags

    const suggestions = (tagIdeas[slug] ?? defaultTagIdeas)
        .filter((idea) => !allTags.some((t) => t.toLowerCase() === idea.toLowerCase()))
        .slice(0, 4)

    function addTag(raw: string) {
        const tag = raw.trim().replace(/,+$/, "").trim()
        if (!tag) return
        setTags((prev) =>
            prev.some((t) => t.toLowerCase() === tag.toLowerCase()) ? prev : [...prev, tag]
        )
        setTagInput("")
    }

    function onTagKeyDown(e: KeyboardEvent<HTMLInputElement>) {
        if (e.key === "Enter" || e.key === ",") {
            e.preventDefault()
            addTag(tagInput)
        } else if (e.key === "Backspace" && tagInput === "" && tags.length > 0) {
            setTags((prev) => prev.slice(0, -1))
        }
    }

    function onFormKeyDown(e: KeyboardEvent<HTMLFormElement>) {
        if (e.key === "Enter" && (e.ctrlKey || e.metaKey) && canSave) {
            e.preventDefault()
            formRef.current?.requestSubmit()
        }
    }

    return (
        <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
            <form
                ref={formRef}
                action={formAction}
                onKeyDown={onFormKeyDown}
                className="space-y-8 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 shadow-sm sm:p-6"
            >
                {/* Step 1: write */}
                <section>
                    <StepHeading n={1} title="Write it" hint="Give it a clear title, then jot down the idea." />

                    <div className="space-y-4">
                        <div>
                            <div className="mb-1 flex items-center justify-between">
                                <label htmlFor="title" className="text-sm font-medium">Title</label>
                                <span className="text-xs text-[var(--color-muted)]">{title.length}/120</span>
                            </div>
                            <input
                                id="title"
                                name="title"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                placeholder="e.g. Krebs cycle in one page"
                                maxLength={120}
                                required
                                autoFocus
                                className={inputClass}
                            />
                        </div>

                        <div>
                            <div className="mb-1 flex items-center justify-between">
                                <label htmlFor="preview" className="text-sm font-medium">Note</label>
                                <span className="text-xs text-[var(--color-muted)]">
                                    {words} {words === 1 ? "word" : "words"}
                                </span>
                            </div>
                            <textarea
                                id="preview"
                                name="preview"
                                value={preview}
                                onChange={(e) => setPreview(e.target.value)}
                                placeholder="Write your note here..."
                                rows={6}
                                required
                                className={inputClass}
                            />
                        </div>
                    </div>
                </section>

                {/* Step 2: file */}
                <fieldset>
                    <legend className="w-full">
                        <StepHeading n={2} title="File it" hint="Pick the collection it belongs to." />
                    </legend>

                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                        {collections.map((c) => {
                            const style = collectionStyles[c.name] ?? defaultStyle
                            const CollectionIcon = style.icon
                            return (
                                <label key={c.id} className="cursor-pointer">
                                    <input
                                        type="radio"
                                        name="collection"
                                        value={c.slug}
                                        checked={slug === c.slug}
                                        onChange={() => setSlug(c.slug)}
                                        className="peer sr-only"
                                    />
                                    <span className="flex items-center gap-3 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-3 text-sm transition-all hover:-translate-y-0.5 hover:shadow-sm peer-checked:border-[var(--color-primary)] peer-checked:bg-[var(--color-primary)]/10 peer-focus-visible:ring-2 peer-focus-visible:ring-[var(--color-primary)]">
                                        <span
                                            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br ${style.banner} ${style.accent}`}
                                        >
                                            <CollectionIcon size={18} />
                                        </span>
                                        <span className="font-medium">{c.name}</span>
                                        {slug === c.slug && (
                                            <Check size={16} className="ml-auto shrink-0 text-[var(--color-primary)]" />
                                        )}
                                    </span>
                                </label>
                            )
                        })}
                    </div>
                </fieldset>

                {/* Step 3: tag */}
                <section>
                    <StepHeading n={3} title="Tag it" hint="Tags make search faster. Optional." />

                    <label htmlFor="tag-input" className="sr-only">Tags</label>
                    <div className="flex flex-wrap items-center gap-2 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-2 transition-colors focus-within:border-[var(--color-primary)] focus-within:ring-2 focus-within:ring-[var(--color-primary)]/15">
                        {tags.map((tag) => (
                            <span
                                key={tag}
                                className="inline-flex items-center gap-1 rounded-full bg-[var(--color-primary)]/10 px-2.5 py-1 text-xs text-[var(--color-primary)]"
                            >
                                {tag}
                                <button
                                    type="button"
                                    onClick={() => setTags((prev) => prev.filter((t) => t !== tag))}
                                    aria-label={`Remove tag ${tag}`}
                                >
                                    <X size={12} />
                                </button>
                            </span>
                        ))}
                        <input
                            id="tag-input"
                            value={tagInput}
                            onChange={(e) => setTagInput(e.target.value)}
                            onKeyDown={onTagKeyDown}
                            onBlur={() => addTag(tagInput)}
                            maxLength={30}
                            placeholder={tags.length === 0 ? "Type a tag and press Enter" : "Add another..."}
                            className="min-w-[8rem] flex-1 bg-transparent text-sm focus:outline-none"
                        />
                    </div>
                    <input type="hidden" name="tags" value={allTags.join(",")} />

                    {suggestions.length > 0 && (
                        <div className="mt-3 flex flex-wrap items-center gap-2">
                            <span className="text-xs text-[var(--color-muted)]">Ideas:</span>
                            {suggestions.map((idea) => (
                                <button
                                    key={idea}
                                    type="button"
                                    onClick={() => addTag(idea)}
                                    className="inline-flex items-center gap-1 rounded-full border border-dashed border-[var(--color-border)] px-2.5 py-1 text-xs text-[var(--color-muted)] transition-colors hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
                                >
                                    <Plus size={12} />
                                    {idea}
                                </button>
                            ))}
                        </div>
                    )}
                </section>

                {favorite && <input type="hidden" name="favorite" value="on" />}

                <div className="border-t border-[var(--color-border)] pt-5">
                    {state?.error && <p className="mb-3 text-sm text-red-600">{state.error}</p>}

                    <div className="flex flex-wrap items-center gap-3">
                        <button
                            type="submit"
                            disabled={!canSave}
                            className="inline-flex items-center gap-2 rounded-xl bg-[var(--color-primary)] px-5 py-2.5 text-sm font-medium text-white transition-opacity hover:opacity-90 disabled:opacity-50"
                        >
                            <Plus size={16} />
                            {pending ? "Saving..." : "Create note"}
                        </button>
                        <Link href="/notes" className="text-sm text-[var(--color-muted)] hover:underline">
                            Cancel
                        </Link>
                        <span className="ml-auto text-xs text-[var(--color-muted)]">
                            {missing || "Ctrl + Enter to save"}
                        </span>
                    </div>
                </div>
            </form>

            {/* Live preview */}
            <aside className="lg:sticky lg:top-8 lg:self-start">
                <p className="mb-2 text-sm font-medium text-[var(--color-muted)]">Live preview</p>

                <article className="flex flex-col overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] shadow-sm">
                    <div className={`relative h-28 shrink-0 bg-gradient-to-br ${banner} ${accent}`}>
                        <button
                            type="button"
                            onClick={() => setFavorite((f) => !f)}
                            aria-pressed={favorite}
                            aria-label={favorite ? "Remove from favorites" : "Add to favorites"}
                            className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-[var(--color-surface)] shadow-sm ring-1 ring-black/5 transition-transform hover:scale-110"
                        >
                            <Star
                                size={16}
                                className={favorite ? "fill-amber-400 text-amber-400" : "text-[var(--color-muted)]"}
                            />
                        </button>

                        <div className="absolute bottom-3 left-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[var(--color-surface)] shadow-sm ring-1 ring-black/5">
                            <Icon size={22} />
                        </div>
                    </div>

                    <div className="flex flex-col p-5">
                        <div className="flex items-center gap-2">
                            <span className={`h-2 w-2 shrink-0 rounded-full ${selected?.dotColor ?? "bg-gray-400"}`} />
                            <span className="text-xs text-[var(--color-muted)]">
                                {selected?.name ?? "No collection"}
                            </span>
                        </div>

                        <h3
                            className={`mt-3 line-clamp-2 min-h-[3rem] font-serif text-base font-semibold ${
                                title ? "" : "text-[var(--color-muted)]"
                            }`}
                        >
                            {title || "Your title appears here"}
                        </h3>

                        <p className="mt-2 line-clamp-3 whitespace-pre-line text-sm text-[var(--color-muted)]">
                            {preview || "Start writing and your note shows up here as you type."}
                        </p>

                        {allTags.length > 0 && (
                            <div className="mt-3 flex flex-wrap gap-1.5">
                                {allTags.map((tag) => (
                                    <span
                                        key={tag}
                                        className="rounded-full bg-[var(--color-primary)]/10 px-2 py-0.5 text-xs text-[var(--color-primary)]"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        )}

                        <p className="mt-4 text-xs text-[var(--color-muted)]">Just now</p>
                    </div>
                </article>

                <p className="mt-3 text-xs text-[var(--color-muted)]">
                    This is how your note will look in your collection. Tap the star to pin it.
                </p>
            </aside>
        </div>
    )
}