import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative flex min-h-[85vh] flex-col items-center justify-center px-6 text-center">
      <h1 className="mx-auto max-w-4xl text-4xl font-bold leading-tight tracking-tight sm:text-6xl">
        Turn Verified Invoices
        <br />
        <span className="text-muted">Into Working Capital</span>
      </h1>

      <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted">
        BridgeChain helps construction businesses unlock cash from approved
        invoices — with clear records for SMEs and investors alike.
      </p>

      <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
        <Link
          href="/sme/register"
          className="btn-primary rounded-lg px-6 py-3 font-medium"
        >
          Request Funding
        </Link>
        <Link
          href="/login"
          className="rounded-lg border border-surface-border px-6 py-3 font-medium text-foreground transition hover:border-muted hover:bg-surface"
        >
          Sign In
        </Link>
      </div>
    </section>
  );
}
