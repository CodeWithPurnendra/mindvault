"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { LogOut } from "lucide-react"
import {authClient} from "@/lib/auth-client"

export default function SignOutButton() {
    const router = useRouter()
    const [pending, setPending] = useState(false)

    async function signOut() {
        setPending(true)
        await authClient.signOut({
            fetchOptions: {
                onSuccess: () => {
                    router.push("/login")
                    router.refresh()
                },
            },
        })
        setPending(false)
    }

    return (
        <button
            type="button"
            onClick={signOut}
            disabled={pending}
            aria-label="Sign out"
            title="Sign out"
            className="shrink-0 rounded-md p-1.5 text-[var(--color-muted)] transition-colors hover:bg-[var(--color-border)] disabled:opacity-50"
        >
            <LogOut size={18} />
        </button>
    )
}