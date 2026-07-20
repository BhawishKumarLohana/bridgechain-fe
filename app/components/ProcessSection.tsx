import { Upload, CheckCircle2, Link2, TrendingUp, CheckSquare, ShieldCheck } from "lucide-react";

const steps = [
  { number: "01", icon: Upload, title: "Submit", body: "The SME registers, completes the company verification, and submits the invoice and supporting documents." },
  { number: "02", icon: CheckCircle2, title: "Verify", body: "The buyer, authorised validator, bank, or auditor confirms the invoice and underlying transaction." },
  { number: "03", icon: Link2, title: "Create Digital Record", body: "A smart contract creates a unique digital record of the verified receivable on the consortium network." },
  { number: "04", icon: TrendingUp, title: "Fund", body: "Qualified investors review the opportunity and provide financing through the private marketplace." },
  { number: "05", icon: CheckSquare, title: "Settle", body: "When the buyer pays, the platform records the settlement and distributes funds according to the agreed repayment structure." },
];

export default function ProcessSection() {
  return (
    <section id="how-it-works" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center text-3xl font-bold text-foreground sm:text-4xl">
          From Approved Invoice to Earlier Liquidity
        </h2>

        <div className="mt-16 grid gap-10 sm:grid-cols-3 lg:grid-cols-5">
          {steps.map(({ number, icon: Icon, title, body }) => (
            <div key={number} className="flex flex-col items-center text-center">
              <span className="mb-3 text-xs font-semibold text-brand-blue">{number}</span>
              <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full border border-surface-border bg-surface">
                <Icon size={26} className="text-foreground" />
              </div>
              <h3 className="mb-2 font-semibold text-foreground">{title}</h3>
              <p className="text-sm leading-relaxed text-muted">{body}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 flex items-center gap-4 rounded-xl border border-surface-border bg-surface p-6">
          <ShieldCheck size={22} className="shrink-0 text-brand-blue" />
          <p className="text-sm text-muted">
            <span className="font-semibold text-foreground">Duplicate invoice checks</span> help
            prevent the same receivable from being financed more than once.
          </p>
        </div>
      </div>
    </section>
  );
}