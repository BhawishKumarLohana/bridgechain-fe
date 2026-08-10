import Link from "next/link";
import { BookOpen, LineChart, ShieldCheck, Settings, ArrowRight } from "lucide-react";

const portals = [
  {
    tag: "FOR SMES", title: "SME Portal", icon: BookOpen,
    accent: "text-brand-cyan border-brand-cyan/50",
    glow: "hover:shadow-[0_0_40px_rgba(6,182,212,0.2)]",
    items: ["Business registration & verification", "Invoice submission", "Funding requests", "Digital wallet", "Transaction history", "Settlement tracking", "Document management"],
    cta: "Explore SME Portal", href: "/sme",
  },
  {
    tag: "FOR INVESTORS", title: "Investor Portal", icon: LineChart,
    accent: "text-brand-purple border-brand-purple/50",
    glow: "hover:shadow-[0_0_40px_rgba(139,92,246,0.25)]",
    items: ["Private receivables marketplace", "Opportunity review", "Risk information", "Funding allocation", "Portfolio dashboard", "Repayment tracking", "Withdrawal requests"],
    cta: "Explore Investor Portal", href: "/investor",
  },
  {
    tag: "FOR VALIDATORS", title: "Validator Portal", icon: ShieldCheck,
    accent: "text-brand-pink border-brand-pink/50",
    glow: "hover:shadow-[0_0_40px_rgba(236,72,153,0.18)]",
    items: ["Review business documents", "Verify buyers and invoices", "Detect duplicate financing", "Approve or reject submissions", "Record validation evidence", "View audit history"],
    cta: "Explore Validation", href: "/validator",
  },
  {
    tag: "OPERATIONS", title: "Admin & Compliance", icon: Settings,
    accent: "text-brand-blue border-brand-blue/50",
    glow: "hover:shadow-[0_0_40px_rgba(99,102,241,0.2)]",
    items: ["User and role management", "Marketplace monitoring", "Revenue reporting", "Invoice oversight", "Risk alerts & compliance", "Audit logs"],
    cta: "Explore Administration", href: "/admin",
  },
];

export default function PortalsSection() {
  return (
    <section id="for-smes" className="relative px-6 py-24">
      <div className="section-divider absolute inset-x-0 top-0" />
      <div className="mx-auto max-w-7xl">
        <h2 className="text-center text-3xl font-bold sm:text-4xl">
          <span className="gradient-text">One Ecosystem,</span>{" "}
          <span className="text-foreground">Four Portals</span>
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-center text-muted">
          A decentralized marketplace connecting every participant in the receivables financing lifecycle.
        </p>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {portals.map(({ tag, title, icon: Icon, accent, glow, items, cta, href }) => {
            const accentText = accent.split(" ")[0];
            return (
              <div
                key={title}
                className={`glass-card flex flex-col rounded-xl p-6 transition-all duration-200 hover:-translate-y-1 ${glow}`}
              >
                <div className={`mb-4 flex h-11 w-11 items-center justify-center rounded-lg border bg-background/40 ${accent}`}>
                  <Icon size={20} />
                </div>
                <p className={`mb-1 text-xs font-semibold tracking-widest ${accentText}`}>{tag}</p>
                <h3 className="mb-4 text-lg font-semibold text-foreground">{title}</h3>

                <ul className="mb-6 flex-1 space-y-2.5 text-sm text-muted">
                  {items.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-current ${accentText}`} />
                      {item}
                    </li>
                  ))}
                </ul>

                <Link href={href} className={`flex items-center gap-1.5 border-t border-brand-purple/20 pt-4 text-sm font-semibold ${accentText}`}>
                  {cta} <ArrowRight size={15} />
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
