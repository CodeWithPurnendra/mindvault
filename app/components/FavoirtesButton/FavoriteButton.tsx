"use client"

import { useOptimistic, useTransition } from "react"
import { useRouter } from "next/navigation"
import { Star } from "lucide-react"
import { setFavorite } from "@/app/actions"

export default function FavoriteButton({
    noteId,
    isFavorite,
}: {
    noteId: number
    isFavorite: boolean
}) {
    const router = useRouter()
    const [optimisticFavorite, setOptimisticFavorite] = useOptimistic(isFavorite)
    const [pending, startTransition] = useTransition()

    function handleClick(e: React.MouseEvent) {
        // In case the card is wrapped in a link
        e.preventDefault()
        e.stopPropagation()

        const next = !optimisticFavorite

        startTransition(async () => {
            setOptimisticFavorite(next)
            const result = await setFavorite(noteId, next)
            if (!result?.ok) console.error("Could not update favorite for note", noteId)
            router.refresh()
        })
    }

    return (
        <button
            type="button"
            onClick={handleClick}
            disabled={pending}
            aria-pressed={optimisticFavorite}
            aria-label={optimisticFavorite ? "Remove from favorites" : "Add to favorites"}
            className="rounded-md p-1 transition-colors hover:bg-[var(--color-border)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
        >
            <Star
                size={18}
                className={
                    optimisticFavorite
                        ? "fill-amber-400 text-amber-400"
                        : "text-[var(--color-muted)]"
                }
            />
        </button>
    )
}