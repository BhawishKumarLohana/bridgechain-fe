import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function CTASplit() {
  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-6 sm:grid-cols-2">
          <div className="rounded-2xl border border-surface-border bg-surface p-8 shadow-[0_25px_50px_-20px_rgba(47,111,237,0.35)] transition-transform duration-200 hover:-translate-y-1">
            <span className="inline-block rounded-full bg-brand-blue/15 px-3 py-1 text-xs font-semibold text-brand-blue">
              Construction SMEs
            </span>
            <h3 className="mt-4 text-2xl font-bold text-foreground">
              Access the Value of Work Already Completed
            </h3>
            <p className="mt-3 text-muted">
              Submit verified receivables, request funding, monitor approvals, and track settlement from one platform.
            </p>
            <Link
              href="/sme/register"
              className="mt-6 inline-flex items-center gap-2 rounded-md bg-brand-blue px-5 py-2.5 text-sm font-medium text-white transition hover:bg-brand-blue-hover"
            >
              Apply as an SME <ArrowRight size={16} />
            </Link>
          </div>

          <div className="rounded-2xl border border-surface-border bg-surface p-8 shadow-[0_25px_50px_-20px_rgba(52,211,153,0.35)] transition-transform duration-200 hover:-translate-y-1">
            <span className="inline-block rounded-full bg-emerald-400/15 px-3 py-1 text-xs font-semibold text-emerald-400">
              Institutional Investors
            </span>
            <h3 className="mt-4 text-2xl font-bold text-foreground">
              Discover Verified Short-Term Opportunities
            </h3>
            <p className="mt-3 text-muted">
              Review structured receivables opportunities with transparent documentation, validation status, and settlement tracking.
            </p>
            <Link
              href="/investor/register"
              className="mt-6 inline-flex items-center gap-2 rounded-md border border-surface-border px-5 py-2.5 text-sm font-medium text-foreground transition hover:border-brand-blue"
            >
              Join as an Investor <ArrowRight size={16} />
            </Link>
          </div>
        </div>

        <p className="mt-8 text-center">
          <Link href="/validator/register" className="text-sm font-medium text-emerald-400 underline underline-offset-4 transition hover:text-emerald-300">
            Become a Validation Partner
          </Link>
        </p>
      </div>
    </section>
  );
}