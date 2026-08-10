import Link from "next/link";
import {
  Brain,
  ShieldAlert,
  Link2,
  FileLock2,
  ArrowRight,
} from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "Credit Risk Assessment with AI Agents",
    body: "AI agents evaluate buyer strength, invoice quality, and repayment likelihood before capital is committed — so risk is scored, not guessed.",
  },
  {
    icon: ShieldAlert,
    title: "SME Fraud Detection Agents",
    body: "Dedicated fraud-detection agents flag duplicate invoices, inconsistent documents, and suspicious patterns across the financing lifecycle.",
  },
  {
    icon: Link2,
    title: "On-Chain Transactions",
    body: "Funding, ownership, and settlement events are recorded on a consortium blockchain via smart contracts — giving investors an immutable trail of every transaction.",
  },
];

const trust = [
  {
    icon: FileLock2,
    title: "Smart Contract Assurance",
    body: "Funding terms, repayment logic, and settlement rules are encoded in smart contracts — so agreements execute as written, with less room for manual ambiguity.",
  },
];

export default function InvestorsSection() {
  return (
    <section id="for-investors" className="relative scroll-mt-28 px-6 py-24">
      <div className="section-divider absolute inset-x-0 top-0" />
      <div className="mx-auto max-w-6xl">
        <p className="mb-4 text-center text-xs font-medium tracking-widest text-muted">
          FOR INVESTORS
        </p>
        <h2 className="text-center text-3xl font-bold tracking-tight sm:text-4xl">
          Invest in Verified Invoices
          <br />
          <span className="text-muted">with Intelligence Behind Every Deal</span>
        </h2>
        <p className="mx-auto mt-4 max-w-2xl text-center text-muted">
          BridgeChain gives qualified investors access to construction receivables that
          have been checked, scored, and tracked — so you can fund real work with clearer risk visibility.
        </p>

        <div className="mt-14 grid gap-6 sm:grid-cols-3">
          {features.map(({ icon: Icon, title, body }) => (
            <div key={title} className="glass-card rounded-xl p-6">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg border border-surface-border bg-background/50 text-accent">
                <Icon size={22} />
              </div>
              <h3 className="mb-2 font-semibold text-foreground">{title}</h3>
              <p className="text-sm leading-relaxed text-muted">{body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
