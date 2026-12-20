import type { Metadata } from "next"
import { ExternalLink } from "lucide-react"

export const metadata: Metadata = {
    title: "Resources",
}

type Resource = {
    title: string
    description: string
    href: string
}

type ResourceGroup = {
    name: string
    dotColor: string
    items: Resource[]
}

const groups: ResourceGroup[] = [
    {
        name: "Biology & NEET",
        dotColor: "bg-emerald-500",
        items: [
            {
                title: "NCERT Textbooks",
                description: "Official free textbooks, the base for NEET Biology, Physics and Chemistry.",
                href: "https://ncert.nic.in/textbook.php",
            },
            {
                title: "NTA NEET (UG)",
                description: "Official notices, syllabus and exam information.",
                href: "https://neet.nta.nic.in/",
            },
            {
                title: "Khan Academy: Biology",
                description: "Free video lessons on cells, genetics, ecology and more.",
                href: "https://www.khanacademy.org/science/biology",
            },
        ],
    },
    {
        name: "Chemistry",
        dotColor: "bg-amber-500",
        items: [
            {
                title: "LibreTexts Chemistry",
                description: "Open textbooks covering organic, inorganic and physical chemistry.",
                href: "https://chem.libretexts.org/",
            },
            {
                title: "Khan Academy: Chemistry",
                description: "Periodic trends, bonding, reactions and equilibrium explained step by step.",
                href: "https://www.khanacademy.org/science/chemistry",
            },
        ],
    },
    {
        name: "Physics",
        dotColor: "bg-blue-500",
        items: [
            {
                title: "PhET Simulations",
                description: "Interactive physics simulations for forces, energy, waves and circuits.",
                href: "https://phet.colorado.edu/",
            },
            {
                title: "Khan Academy: Physics",
                description: "Mechanics, work and energy, and more with practice questions.",
                href: "https://www.khanacademy.org/science/physics",
            },
        ],
    },
    {
        name: "Programming",
        dotColor: "bg-violet-500",
        items: [
            {
                title: "Next.js Docs",
                description: "App Router, Server Components, Server Actions and caching.",
                href: "https://nextjs.org/docs",
            },
            {
                title: "React Docs",
                description: "Hooks, effects and the modern React mental model.",
                href: "https://react.dev/",
            },
            {
                title: "Drizzle ORM Docs",
                description: "Schemas, queries, migrations and driver setup.",
                href: "https://orm.drizzle.team/docs/overview",
            },
            {
                title: "FastAPI Docs",
                description: "Dependency injection, validation and async endpoints.",
                href: "https://fastapi.tiangolo.com/",
            },
            {
                title: "MDN Web Docs",
                description: "Reference for HTML, CSS and JavaScript.",
                href: "https://developer.mozilla.org/",
            },
        ],
    },
    {
        name: "Drawing",
        dotColor: "bg-rose-500",
        items: [
            {
                title: "Drawabox",
                description: "Free course on drawing fundamentals: line, construction and form.",
                href: "https://drawabox.com/",
            },
            {
                title: "Proko",
                description: "Figure drawing and anatomy lessons, including gesture drawing.",
                href: "https://www.proko.com/",
            },
        ],
    },
]

export default function ResourcesPage() {
    const total = groups.reduce((sum, g) => sum + g.items.length, 0)

    return (
        <main className="min-w-0 flex-1 p-5 sm:p-8">
            <header>
                <h1 className="font-serif text-2xl font-bold">Resources</h1>
                <p className="text-sm text-[var(--color-muted)] mt-1.5">
                    {total} handpicked links to study and build with
                </p>
            </header>

            <div className="mt-6 space-y-8">
                {groups.map((group) => (
                    <section key={group.name}>
                        <div className="flex items-center gap-2 mb-3">
                            <span className={`h-2.5 w-2.5 rounded-full ${group.dotColor}`} />
                            <h2 className="font-serif text-lg font-semibold">{group.name}</h2>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {group.items.map((item) => (
                                <a
                                    key={item.href}
                                    href={item.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="group rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 transition-all hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)]"
                                >
                                    <div className="flex items-start justify-between gap-3">
                                        <h3 className="font-serif text-base font-semibold">{item.title}</h3>
                                        <ExternalLink
                                            size={16}
                                            className="mt-1 shrink-0 text-[var(--color-muted)] group-hover:text-[var(--color-primary)]"
                                        />
                                    </div>
                                    <p className="text-sm text-[var(--color-muted)] mt-2">{item.description}</p>
                                </a>
                            ))}
                        </div>
                    </section>
                ))}
            </div>
        </main>
    )
}