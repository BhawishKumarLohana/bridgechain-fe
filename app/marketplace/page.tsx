import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import DemoShell from "../components/demo/DemoShell";
import { demoInvoices, formatHKD } from "../lib/demo-marketplace";

export const metadata: Metadata = {
  title: "Demo Marketplace | BridgeChain",
  description: "Explore illustrative tokenized invoice listings in the BridgeChain demo marketplace.",
};

export default function MarketplacePage() {
  const availableShares = demoInvoices.reduce((total, invoice) => total + invoice.totalShares - invoice.allocatedShares, 0);
  const listedValue = demoInvoices.reduce((total, invoice) => total + invoice.listingValue, 0);

  return (
    <DemoShell>
      <main className="demo-main">
        <section className="market-hero">
          <div>
            <p className="demo-kicker demo-kicker-mint">BridgeChain marketplace</p>
            <h1>Tokenized invoice marketplace.</h1>
            <p>Review verified receivables, token terms, and available investment shares.</p>
          </div>
          <div className="market-hero-actions">
            <Link href="/marketplace/demo" className="demo-button demo-button-mint">View transaction lifecycle</Link>
            <span>All listings are illustrative</span>
          </div>
        </section>

        <section className="market-stats" aria-label="Marketplace demo summary">
          <div><strong>{demoInvoices.length}</strong><span>Open listings</span></div>
          <div><strong>{formatHKD(listedValue)}</strong><span>Total listing value</span></div>
          <div><strong>{availableShares.toLocaleString("en-HK")}</strong><span>Shares available</span></div>
        </section>

        <section className="market-listings">
          <div className="market-section-heading">
            <div><p className="demo-kicker">Demo opportunities</p><h2>Marketplace listings</h2></div>
            <p>Illustrative receivables available for review.</p>
          </div>
          <div className="listing-grid">
            {demoInvoices.map((invoice) => {
              const sharePrice = invoice.listingValue / invoice.totalShares;
              const allocatedPercent = Math.round((invoice.allocatedShares / invoice.totalShares) * 100);
              return (
                <article key={invoice.id} className="listing-card">
                  <div className="listing-card-topline"><span>{invoice.reference}</span><span><CheckCircle2 size={14} /> Verified</span></div>
                  <div className="listing-card-title">
                    <span className={`risk-grade risk-${invoice.riskGrade.replace("+", "plus").replace("-", "minus")}`}>{invoice.riskGrade}</span>
                    <div><h3>{invoice.sme}</h3><p>{invoice.sector} · {invoice.location}</p></div>
                  </div>
                  <dl className="listing-terms">
                    <div><dt>Listing value</dt><dd>{formatHKD(invoice.listingValue)}</dd></div>
                    <div><dt>Target return</dt><dd>{invoice.targetReturn}% p.a.</dd></div>
                    <div><dt>Term</dt><dd>{invoice.termDays} days</dd></div>
                    <div><dt>Per share</dt><dd>{formatHKD(sharePrice)}</dd></div>
                  </dl>
                  <div className="allocation-progress"><div><span>{allocatedPercent}% allocated</span><span>{invoice.totalShares - invoice.allocatedShares} shares available</span></div><progress value={invoice.allocatedShares} max={invoice.totalShares}>{allocatedPercent}%</progress></div>
                  <Link href={`/marketplace/${invoice.id}`} className="listing-link">View invoice <ArrowRight size={16} /></Link>
                </article>
              );
            })}
          </div>
        </section>
      </main>
    </DemoShell>
  );
}
