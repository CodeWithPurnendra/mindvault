"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Search } from "lucide-react"

export default function DashboardSearch() {
    const router = useRouter()
    const [value, setValue] = useState("")

    function submit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault()
        const q = value.trim()
        router.push(q ? `/notes?q=${encodeURIComponent(q)}` : "/notes")
    }

    return (
        <form onSubmit={submit} role="search" className="relative w-full sm:w-72">
            <button
                type="submit"
                aria-label="Search notes"
                className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-[var(--color-primary)]"
            >
                <Search size={18} />
            </button>
            <input
                type="text"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                aria-label="Search notes"
                placeholder="Search notes..."
                className="w-full pl-9 pr-4 py-2 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] text-sm focus:outline-none focus:border-[var(--color-primary)]"
            />
        </form>
    )
}