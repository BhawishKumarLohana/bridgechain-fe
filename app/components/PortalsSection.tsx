import Link from "next/link";
import { BookOpen, LineChart, ShieldCheck, Settings, ArrowRight } from "lucide-react";

const portals = [
  {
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
    tag: "FOR INVESTORS",
    title: "Investor Portal",
    icon: LineChart,
    items: [
      "Private receivables marketplace",
      "Opportunity review",
      "Portfolio dashboard",
      "Repayment tracking",
    ],
    cta: "Sign In",
    href: "/login" as string | null,
  },
  {
    tag: "FOR VALIDATORS",
    title: "Validator Portal",
    icon: ShieldCheck,
    items: [
      "Review business documents",
      "Verify buyers and invoices",
      "Detect duplicate financing",
      "View audit history",
    ],
    cta: "Coming Soon — WIP",
    href: null,
  },
  {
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
    <section id="for-smes" className="relative px-6 py-24">
      <div className="section-divider absolute inset-x-0 top-0" />
      <div className="mx-auto max-w-7xl">
        <h2 className="text-center text-3xl font-bold tracking-tight sm:text-4xl">
          One Ecosystem, Four Portals
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-center text-muted">
          Role-based access for every participant in the receivables financing lifecycle.
        </p>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {portals.map(({ tag, title, icon: Icon, items, cta, href }) => (
            <div key={title} className="glass-card flex flex-col rounded-xl p-6">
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
