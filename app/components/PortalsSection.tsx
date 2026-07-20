import Link from "next/link";
import {
  BookOpen,
  LineChart,
  ShieldCheck,
  Settings,
  ArrowRight,
} from "lucide-react";

const portals = [
  {
    tag: "FOR SMES",
    title: "SME Portal",
    icon: BookOpen,
    accent: "text-brand-blue border-brand-blue",
    glow: "shadow-[0_25px_50px_-20px_rgba(47,111,237,0.45)]",
    items: [
      "Business registration & verification",
      "Invoice submission",
      "Funding requests",
      "Digital wallet",
      "Transaction history",
      "Settlement tracking",
      "Document management",
    ],
    cta: "Explore SME Portal",
    href: "/sme/register",
  },
  {
    tag: "FOR INVESTORS",
    title: "Investor Portal",
    icon: LineChart,
    accent: "text-emerald-400 border-emerald-400",
    glow: "shadow-[0_25px_50px_-20px_rgba(52,211,153,0.45)]",
    items: [
      "Private receivables marketplace",
      "Opportunity review",
      "Risk information",
      "Funding allocation",
      "Portfolio dashboard",
      "Repayment tracking",
      "Withdrawal requests",
    ],
    cta: "Explore Investor Portal",
    href: "/investor/register",
  },
  {
    tag: "FOR VALIDATORS",
    title: "Validator Portal",
    icon: ShieldCheck,
    accent: "text-slate-300 border-slate-300",
    glow: "shadow-[0_25px_50px_-20px_rgba(203,213,225,0.35)]",
    items: [
      "Review business documents",
      "Verify buyers and invoices",
      "Detect duplicate financing",
      "Approve or reject submissions",
      "Record validation evidence",
      "View audit history",
    ],
    cta: "Explore Validation",
    href: "/validator/register",
  },
  {
    tag: "OPERATIONS",
    title: "Admin & Compliance",
    icon: Settings,
    accent: "text-amber-400 border-amber-400",
    glow: "shadow-[0_25px_50px_-20px_rgba(251,191,36,0.45)]",
    items: [
      "User and role management",
      "Marketplace monitoring",
      "Revenue reporting",
      "Invoice oversight",
      "Risk alerts & compliance",
      "Audit logs",
    ],
    cta: "Explore Administration",
    href: "/login",
  },
];

export default function PortalsSection() {
  return (
    <section id="portals" className="px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <h2 className="text-center text-3xl font-bold text-foreground sm:text-4xl">
          One Ecosystem, Four Portals
        </h2>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {portals.map(
            ({ tag, title, icon: Icon, accent, glow, items, cta, href }) => {
              const accentText = accent.split(" ")[0];

              return (
                <div
                  key={title}
                  className={`flex flex-col rounded-xl border border-surface-border bg-surface p-6 transition-transform duration-200 hover:-translate-y-1 ${glow}`}
                >
                  <div
                    className={`mb-4 flex h-11 w-11 items-center justify-center rounded-lg border ${accent} bg-background/40`}
                  >
                    <Icon size={20} />
                  </div>

                  <p
                    className={`mb-1 text-xs font-semibold tracking-widest ${accentText}`}
                  >
                    {tag}
                  </p>

                  <h3 className="mb-4 text-lg font-semibold text-foreground">
                    {title}
                  </h3>

                  <ul className="mb-6 flex-1 space-y-2.5 text-sm text-muted">
                    {items.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span
                          className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-current ${accentText}`}
                        />
                        {item}
                      </li>
                    ))}
                  </ul>

                  <Link
                    href={href}
                    className={`flex items-center gap-1.5 border-t border-surface-border pt-4 text-sm font-semibold ${accentText}`}
                  >
                    {cta} <ArrowRight size={15} />
                  </Link>
                </div>
              );
            }
          )}
        </div>
      </div>
    </section>
  );
}