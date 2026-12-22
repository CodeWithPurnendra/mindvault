import { getUser } from "@/lib/session"
import SignOutButton from "./SignOutButton"

export default async function SidebarUser() {
    const user = await getUser()
    if (!user) return null

    return (
        <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-muted)] p-3">
            <div className="flex items-center gap-2.5">
                {user.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                        src={user.image}
                        alt=""
                        referrerPolicy="no-referrer"
                        className="h-8 w-8 shrink-0 rounded-lg"
                    />
                ) : (
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[var(--color-primary-soft)] text-xs font-semibold text-[var(--color-primary-ink)]">
                        {user.name.charAt(0).toUpperCase()}
                    </span>
                )}
                <div className="min-w-0 flex-1">
                    <p className="truncate font-sans text-sm font-medium text-[var(--color-ink)]">
                        {user.name}
                    </p>
                    <p className="truncate font-sans text-xs text-[var(--color-muted)]">
                        {user.email}
                    </p>
                </div>
                <SignOutButton />
            </div>
        </div>
    )
}