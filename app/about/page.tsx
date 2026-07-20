import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-3xl px-6 py-24">
        <h1 className="text-3xl font-bold text-foreground">About BridgeChain</h1>
        <p className="mt-6 leading-relaxed text-muted">
          BridgeChain is a Hong Kong-based B2B receivables-financing platform built for the
          construction industry. We help construction SMEs access early funding from verified
          receivables, while giving institutional investors transparent, traceable financing
          opportunities.
        </p>
        <p className="mt-4 leading-relaxed text-muted">
          Long payment cycles and limited access to traditional financing leave many
          subcontractors waiting months for work they&apos;ve already completed. BridgeChain
          connects verified construction receivables with responsible institutional capital
          through secure infrastructure — turning approved invoices into earlier liquidity.
        </p>
      </main>
      <Footer />
    </>
  );
}