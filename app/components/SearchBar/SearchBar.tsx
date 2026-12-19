"use client"

import { useEffect, useRef, useState } from "react"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { Search, X } from "lucide-react"

export default function SearchBar() {
    const router = useRouter()
    const pathname = usePathname()
    const searchParams = useSearchParams()

    const urlQuery = searchParams.get("q") ?? ""
    const [value, setValue] = useState(urlQuery)
    const lastPushed = useRef(urlQuery)

    // If the URL changes from outside (sidebar link, "Show all notes"), update the input.
    useEffect(() => {
        if (urlQuery !== lastPushed.current) {
            lastPushed.current = urlQuery
            setValue(urlQuery)
        }
    }, [urlQuery])

    // Update the URL 300ms after the user stops typing.
    useEffect(() => {
        if (value.trim() === lastPushed.current) return

        const timer = setTimeout(() => {
            const params = new URLSearchParams(searchParams.toString())
            const next = value.trim()

            if (next) {
                params.set("q", next)
            } else {
                params.delete("q")
            }

            lastPushed.current = next
            const qs = params.toString()
            router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false })
        }, 300)

        return () => clearTimeout(timer)
    }, [value, pathname, router, searchParams])

    return (
        <div className="relative w-full sm:w-80">
            <Search
                size={18}
                color="gray"
                className="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            />
            <input
                type="text"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                placeholder="Search by title, tag or text..."
                aria-label="Search notes"
                className="w-full pl-9 pr-9 py-2 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] text-sm focus:outline-none focus:border-[var(--color-primary)]"
            />
            {value && (
                <button
                    type="button"
                    onClick={() => setValue("")}
                    aria-label="Clear search"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--color-muted)] hover:text-[var(--color-primary)]"
                >
                    <X size={16} />
                </button>
            )}
        </div>
    )
}