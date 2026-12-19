'use client';
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, FileText, Star, Bookmark, Folder, Icon } from "lucide-react";
const navlinks = [
    { id: 1, name: 'Overview', href: '/', icon: LayoutDashboard },
    { id: 2, name: 'All Notes', href: '/notes', icon: FileText },
    { id: 3, name: 'Favorites', href: '/favorites', icon: Star },
    { id: 4, name: 'Resources', href: '/resources', icon: Bookmark },
    { id: 5, name: 'Collections', href: '/collections', icon: Folder },
];

const collectionArray = [
    { id: 1, name: 'Biology', href: '/notes?collection=biology', color: 'green' },
    { id: 2, name: 'Chemistry', href: '/notes?collection=chemistry', color: 'purple' },
    { id: 3, name: 'Physics', href: '/notes?collection=physics', color: 'blue' },
    { id: 4, name: 'Programming', href: '/notes?collection=programming', color: 'orange' },
    { id: 5, name: 'Drawing', href: '/notes?collection=drawing', color: 'deeppink' },
]

export default function SideBar() {
    const pathname = usePathname();
    return (
        <aside className="flex flex-col gap-2 bg-[var(--color-background)] text-black w-64 border-r border-[var(--color-border)] p-3 sticky top-0 h-screen overflow-y-auto">
            <div className="flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--color-primary)] text-sm font-bold text-white shrink-0">M</span>
                <div>
                    <h1 className="font-serif text-lg font-bold tracking-tight">MindVault</h1>
                    <p className="font-sans text-xs text-[var(--color-muted)]">Your second brain</p>
                </div>
            </div>
            <h2 className="font-sans text-[11px] font-semibold uppercase tracking-wider text-slate-400">Workspace</h2>
            {navlinks.map((link) => {
                const isActive = pathname === link.href;
                const Icon = link.icon;
                return (
                    <Link href={link.href} key={link.id} className={`relative flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm transition-colors ${isActive ? 'bg-[var(--color-primary-soft)] text-[var(--color-primary-ink)] font-medium' : 'text-[var(--color-muted)] hover:bg-[var(--color-surface-muted)]'}`}>
                        {isActive && (
                            <span aria-hidden className="absolute -left-2 top-1.5 bottom-1.5 w-1 rounded-full bg-[var(--color-primary)]" />
                        )}
                        <Icon className="h-4 w-4 shrink-0" />
                        {link.name}
                    </Link>
                )
            })}
            <h2 className="font-sans text-[11px] font-semibold uppercase tracking-wider text-slate-400">Your Collections</h2>
            {collectionArray.map((collection) => {
                return (
                    <Link href={collection.href} key={collection.id} className="flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm"><span className="h-2 w-2 rounded-full" style={{ backgroundColor: collection.color }}></span>
                        {collection.name}
                    </Link>
                )
            })}

            <div className="mt-auto rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-muted)] p-3">

                <div className="flex items-center gap-2.5">
                    <span className="flex h-8 w-8 shrink-8 items-center justify-center rounded-lg bg-[var(--color-primary-soft)] text-xs font-semibold text-[var(--color-primary-ink)]">
                        MV
                    </span>
                    <div className="min-w-0 flex-1">
                        <p className="truncate font-sans text-sm font-medium text-[var(--color-ink)]">
                            Personal Vault
                        </p>
                        <p className="truncate font-sans text-xs text-[var(--color-muted)]">
                            Free Workspace
                        </p>
                    </div>
                </div>
            </div>
        </aside>
    )
}