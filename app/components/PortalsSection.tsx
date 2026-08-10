import Link from "next/link";
import { BookOpen, Settings, ArrowRight } from "lucide-react";

const portals = [
  {
    id: "for-smes",
    tag: "FOR SMES",
    title: "SME Portal",
    icon: BookOpen,
    items: [
      "Business registration & verification",
      "Invoice submission",
      "Funding requests",
      "Document management",
    ],
    cta: "Sign In",
    href: "/login" as string | null,
  },
  {
    id: "for-admin",
    tag: "OPERATIONS",
    title: "Admin & Compliance",
    icon: Settings,
    items: [
      "User and role management",
      "Marketplace monitoring",
      "Risk alerts & compliance",
      "Audit logs",
    ],
    cta: "Coming Soon — WIP",
    href: null,
  },
];

export default function PortalsSection() {
  return (
    <section className="relative px-6 py-24">
      <div className="section-divider absolute inset-x-0 top-0" />
      <div className="mx-auto max-w-5xl">
        <h2 className="text-center text-3xl font-bold tracking-tight sm:text-4xl">
          Portals for Businesses &amp; Operators
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-center text-muted">
          SMEs submit and track financing. Operators keep the marketplace secure and compliant.
        </p>

        <div className="mt-14 grid gap-6 sm:grid-cols-2">
          {portals.map(({ id, tag, title, icon: Icon, items, cta, href }) => (
            <div
              key={title}
              id={id}
              className="glass-card flex scroll-mt-28 flex-col rounded-xl p-6"
            >
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg border border-surface-border bg-background/50 text-accent">
                <Icon size={20} />
              </div>
              <p className="mb-1 text-xs font-medium tracking-widest text-muted">{tag}</p>
              <h3 className="mb-4 text-lg font-semibold text-foreground">{title}</h3>

              <ul className="mb-6 flex-1 space-y-2.5 text-sm text-muted">
                {items.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    {item}
                  </li>
                ))}
              </ul>

              {href ? (
                <Link
                  href={href}
                  className="flex items-center gap-1.5 border-t border-surface-border pt-4 text-sm font-medium text-accent transition hover:text-accent-hover"
                >
                  {cta} <ArrowRight size={15} />
                </Link>
              ) : (
                <p className="border-t border-surface-border pt-4 text-sm font-medium text-muted">
                  {cta}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
