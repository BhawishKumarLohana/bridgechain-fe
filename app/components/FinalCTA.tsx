import Link from "next/link";
import { Mail } from "lucide-react";

export default function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-surface px-6 py-24 text-center">
      <div className="relative mx-auto max-w-3xl">
        <h2 className="text-3xl font-bold text-foreground sm:text-5xl">
          Build a More Efficient Receivables Market
        </h2>

        <p className="mt-4 text-muted">
          Connect verified construction receivables with responsible
          institutional capital through secure and transparent infrastructure.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href="/contact"
            className="flex items-center gap-2 rounded-md bg-brand-blue px-6 py-3 font-medium text-white shadow-[0_20px_40px_-15px_rgba(47,111,237,0.5)] transition hover:scale-105 hover:bg-brand-blue-hover"
          >
            <Mail size={18} /> Contact the Team
          </Link>
        </div>
      </div>
    </section>
  );
}