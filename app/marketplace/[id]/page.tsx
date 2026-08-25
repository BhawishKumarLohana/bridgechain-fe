import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check, ShieldCheck } from "lucide-react";
import DemoShell from "../../components/demo/DemoShell";
import InvestmentPanel from "../../components/demo/InvestmentPanel";
import { demoInvoices, formatHKD, getDemoInvoice, processStages } from "../../lib/demo-marketplace";

type PageProps = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return demoInvoices.map((invoice) => ({ id: invoice.id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const invoice = getDemoInvoice(id);
  if (!invoice) return { title: "Listing not found | BridgeChain" };
  return {
    title: `${invoice.reference} | BridgeChain Demo Marketplace`,
    description: `Illustrative tokenized invoice listing from ${invoice.sme}.`,
  };
}

export default async function MarketplaceListingPage({ params }: PageProps) {
  const { id } = await params;
  const invoice = getDemoInvoice(id);
  if (!invoice) notFound();

  const sharePrice = invoice.listingValue / invoice.totalShares;
  const availableShares = invoice.totalShares - invoice.allocatedShares;
  const allocatedPercent = Math.round((invoice.allocatedShares / invoice.totalShares) * 100);

  return (
    <DemoShell>
      <main className="demo-main detail-page">
        <Link href="/marketplace" className="back-link"><ArrowLeft size={15} /> All listings</Link>
        <section className="listing-detail-hero">
          <div>
            <div className="detail-eyebrow"><span>{invoice.reference}</span><span><ShieldCheck size={15} /> BridgeChain verified</span></div>
            <h1>{invoice.sme}</h1>
            <p>{invoice.description}</p>
          </div>
          <div className="detail-grade"><small>Risk grade</small><strong>{invoice.riskGrade}</strong><span>Illustrative</span></div>
        </section>

        <div className="listing-detail-layout">
          <div className="detail-content">
            <section className="asset-terms-panel">
              <div><span>Invoice value</span><strong>{formatHKD(invoice.faceValue)}</strong></div>
              <div><span>Listing value</span><strong>{formatHKD(invoice.listingValue)}</strong></div>
              <div><span>Target return</span><strong>{invoice.targetReturn}% p.a.</strong></div>
              <div><span>Term</span><strong>{invoice.termDays} days</strong></div>
            </section>

            <section className="detail-section">
              <div className="detail-section-heading"><div><p className="demo-kicker">Asset structure</p><h2>{invoice.totalShares.toLocaleString("en-HK")} digital shares</h2></div><span>{invoice.tokenStandard}</span></div>
              <div className="share-visual">
                <div className="share-ring" style={{ "--allocated": `${allocatedPercent * 3.6}deg` } as React.CSSProperties}><span><strong>{allocatedPercent}%</strong>allocated</span></div>
                <dl>
                  <div><dt>Price per share</dt><dd>{formatHKD(sharePrice)}</dd></div>
                  <div><dt>Shares allocated</dt><dd>{invoice.allocatedShares.toLocaleString("en-HK")}</dd></div>
                  <div><dt>Shares available</dt><dd>{availableShares.toLocaleString("en-HK")}</dd></div>
                  <div><dt>Payment due</dt><dd>{invoice.dueDate}</dd></div>
                </dl>
              </div>
            </section>

            <section className="detail-section">
              <div className="detail-section-heading"><div><p className="demo-kicker">Lifecycle</p><h2>Verified and available to investors</h2></div><Link href="/marketplace/demo">Run demo</Link></div>
              <div className="mini-lifecycle">
                {processStages.slice(0, 5).map((stage, index) => (
                  <div key={stage.title}><span><Check size={13} /></span><small>0{index + 1}</small><strong>{stage.title}</strong></div>
                ))}
              </div>
            </section>

            <section className="detail-section verification-section">
              <div><p className="demo-kicker">Verification record</p><h2>What BridgeChain checked</h2></div>
              <ul>
                <li><Check size={15} /> SME identity and business registration</li>
                <li><Check size={15} /> Buyer and invoice evidence</li>
                <li><Check size={15} /> Duplicate listing indicators</li>
                <li><Check size={15} /> Investor eligibility rules</li>
              </ul>
            </section>
          </div>
          <InvestmentPanel sharePrice={sharePrice} availableShares={availableShares} reference={invoice.reference} />
        </div>
      </main>
    </DemoShell>
  );
}
