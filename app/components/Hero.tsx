import Link from "next/link";
import { ShieldCheck, ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <h1 className="mx-auto max-w-4xl text-4xl font-bold leading-tight text-foreground sm:text-6xl">
        Turn Verified Invoices Into Working Capital
      </h1>
      <p className="mx-auto mt-6 max-w-2xl text-lg text-muted">
        BridgeChain helps construction SMEs access early funding from verified
        receivables while giving institutional investors transparent,
        traceable financing opportunities.
      </p>
      <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
        <Link
          href="/request-funding"
          className="flex items-center gap-2 rounded-md bg-brand-blue px-6 py-3 font-medium text-white transition hover:bg-brand-blue-hover"
        >
          Request Funding <ArrowRight size={18} />
        </Link>
        <Link
          href="/platform"
          className="flex items-center gap-2 rounded-md border border-surface-border px-6 py-3 font-medium text-foreground transition hover:border-brand-blue"
        >
          Explore The Platform <ArrowRight size={18} />
        </Link>
      </div>
      <div className="mx-auto mt-10 flex max-w-md items-center justify-center gap-2 text-sm text-muted">
        <ShieldCheck size={18} className="text-brand-blue" />
        For verified businesses and qualified institutional participants.
      </div>
    </section>
  );
}