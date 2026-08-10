import Link from "next/link";
import { ShieldCheck, ArrowRight, Blocks } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative flex min-h-screen flex-col items-center justify-center px-6 text-center">
     
      <h1 className="mx-auto max-w-4xl text-4xl font-bold leading-tight sm:text-6xl">
        <span className="gradient-text">Turn Verified Invoices</span>
        <br />
        <span className="text-foreground">Into Working Capital</span>
      </h1>

      <p className="mx-auto mt-6 max-w-2xl text-lg text-muted">
        BridgeChain tokenizes verified construction receivables on a consortium
        blockchain — giving SMEs instant liquidity and investors transparent,
        traceable financing opportunities.
      </p>

      <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
        <Link
          href="/request-funding"
          className="btn-gradient flex items-center gap-2 rounded-lg px-6 py-3 font-medium text-white"
        >
          Request Funding <ArrowRight size={18} />
        </Link>
        <Link
          href="/platform"
          className="flex items-center gap-2 rounded-lg border border-brand-purple/40 bg-brand-purple/5 px-6 py-3 font-medium text-foreground transition hover:border-brand-cyan/60 hover:bg-brand-cyan/5"
        >
          Explore The Platform <ArrowRight size={18} />
        </Link>
      </div>

    
    </section>
  );
}
