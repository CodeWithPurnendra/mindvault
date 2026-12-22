"use client"

import { useState } from "react"
import { LogIn } from "lucide-react"
import { authClient } from "@/lib/auth-client"

type Provider = "github" | "google"

export default function LoginButtons() {
    const [loading, setLoading] = useState<Provider | null>(null)
    const [error, setError] = useState("")

    async function signIn(provider: Provider) {
        setError("")
        setLoading(provider)
        const { error } = await authClient.signIn.social({ provider, callbackURL: "/" })
        if (error) {
            setError("Sign-in failed. Please try again.")
            setLoading(null)
        }
    }

    const buttonClass =
        "flex w-full items-center justify-center gap-2 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2.5 text-sm font-medium transition-all hover:-translate-y-0.5 hover:shadow-sm disabled:opacity-50"

    return (
        <div className="mt-8 space-y-3">
            <button type="button" disabled={loading !== null} onClick={() => signIn("google")} className={buttonClass}>
                <LogIn size={16} />
                {loading === "google" ? "Redirecting..." : "Continue with Google"}
            </button>
            <button type="button" disabled={loading !== null} onClick={() => signIn("github")} className={buttonClass}>
                <LogIn size={16} />
                {loading === "github" ? "Redirecting..." : "Continue with GitHub"}
            </button>
            {error && <p className="text-sm text-red-600">{error}</p>}
        </div>
    )
}