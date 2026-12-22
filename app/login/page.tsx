import type { Metadata } from "next"
import { Sparkles } from "lucide-react"
import LoginButtons from "@/app/components/LoginButtons/LoginButtons"

export const metadata: Metadata = {
    title: "Sign in",
}

export default function LoginPage() {
    return (
        <main className="flex min-h-screen items-center justify-center bg-[var(--color-background)] p-6">
            <div className="w-full max-w-sm rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-8 text-center shadow-sm">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--color-primary)]/10 text-[var(--color-primary)]">
                    <Sparkles size={28} />
                </div>
                <h1 className="mt-5 font-serif text-2xl font-bold">MindVault</h1>
                <p className="mt-1 text-sm text-[var(--color-muted)]">Your second brain. Sign in to get started.</p>
                <LoginButtons />
                <p className="mt-6 text-xs text-[var(--color-muted)]">
                    Your notes are private to your account.
                </p>
            </div>
        </main>
    )
}