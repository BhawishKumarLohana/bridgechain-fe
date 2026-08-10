import { Clock, CreditCard, Database } from "lucide-react";

const problems = [
  {
    icon: Clock,
    title: "Long Payment Cycles",
    body: "Construction SMEs may complete their work months before receiving payment from the main contractor or project owner.",
  },
  {
    icon: CreditCard,
    title: "Limited Financing Access",
    body: "Smaller subcontractors may struggle to qualify for traditional banking despite holding receivables.",
  },
  {
    icon: Database,
    title: "Fragmented Verification",
    body: "Invoices, approvals, financing records and settlement information are often stored across disconnected systems.",
  },
];

const timeline = [
  { label: "Work Completed" },
  { label: "Invoice Approved" },
  { label: "Waiting Period", badge: "60–90 days", active: true },
  { label: "Payment Received" },
];

export default function ProblemSection() {
  return (
    <section id="solutions" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <h2 className="text-center text-3xl font-bold tracking-tight sm:text-4xl">
          Completed Work Should Not
          <br />
          <span className="text-muted">Mean Locked Cash</span>
        </h2>

        <div className="mt-14 grid gap-6 sm:grid-cols-3">
          {problems.map(({ icon: Icon, title, body }) => (
            <div key={title} className="glass-card rounded-xl p-6">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg border border-surface-border bg-background/50 text-accent">
                <Icon size={22} />
              </div>
              <h3 className="mb-2 font-semibold text-foreground">{title}</h3>
              <p className="text-sm leading-relaxed text-muted">{body}</p>
            </div>
          ))}
        </div>

        <div className="glass-card mt-8 rounded-xl p-10">
          <p className="mb-10 text-center text-xs font-medium tracking-widest text-muted">
            TYPICAL PAYMENT TIMELINE
          </p>
          <div className="relative">
            <div className="absolute inset-x-0 top-3 hidden h-px bg-surface-border sm:block" />
            <div className="relative grid grid-cols-2 gap-y-8 sm:grid-cols-4">
              {timeline.map((step) => (
                <div key={step.label} className="flex flex-col items-center gap-3 text-center">
                  <span
                    className={`relative z-10 flex h-6 w-6 items-center justify-center rounded-full border-2 ${
                      step.active
                        ? "border-accent bg-accent"
                        : "border-surface-border bg-surface"
                    }`}
                  >
                    {step.active && <span className="h-2.5 w-2.5 rounded-full bg-background" />}
                  </span>
                  <span className={`text-sm font-medium ${step.active ? "text-foreground" : "text-muted"}`}>
                    {step.label}
                  </span>
                  {step.badge && (
                    <span className="rounded-full border border-surface-border bg-background/40 px-3 py-1 text-xs text-muted">
                      {step.badge}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
