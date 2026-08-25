import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check, Clock3 } from "lucide-react";
import DemoShell from "../../components/demo/DemoShell";
import { formatHKD } from "../../lib/demo-marketplace";

export const metadata: Metadata = {
  title: "Demo Investor Portfolio | BridgeChain",
  description: "An illustrative investor view of tokenized invoice positions and expected settlements.",
};

const holdings = [
  { reference: "BC-HK-2408", sme: "Harbour Electrical Works Ltd", value: 21_250, shares: 25, progress: 18, return: 10.8, due: "18 Nov" },
  { reference: "BC-HK-1192", sme: "Metro Scaffolding Services Ltd", value: 96_000, shares: 226, progress: 42, return: 9.6, due: "27 Oct" },
  { reference: "BC-HK-0584", sme: "North Point Engineering Ltd", value: 127_750, shares: 175, progress: 73, return: 10.2, due: "19 Sep" },
];

export default function InvestorPortfolioPage() {
  return (
    <DemoShell>
      <main className="demo-main portfolio-page">
        <section className="portfolio-heading">
          <div><p className="demo-kicker">Investor workspace</p><h1>Investor portfolio.</h1><p>Tokenized invoice positions and settlement status.</p></div>
          <Link href="/marketplace" className="demo-button demo-button-blue">Browse marketplace</Link>
        </section>

        <section className="portfolio-summary">
          <article className="portfolio-total"><span>Current allocation</span><strong>{formatHKD(245_000)}</strong><small>Across 3 invoice assets</small></article>
          <article><span>Projected income</span><strong>{formatHKD(6_420)}</strong><small>Illustrative estimate</small></article>
          <article><span>Weighted return</span><strong>10.1%</strong><small>Target p.a.</small></article>
          <article><span>Next settlement</span><strong>19 Sep</strong><small>25 days</small></article>
        </section>

        <div className="portfolio-grid">
          <section className="holdings-panel">
            <div className="panel-heading"><div><p className="demo-kicker">Holdings</p><h2>Invoice positions</h2></div><span>3 active</span></div>
            <div className="holding-list">
              {holdings.map((holding) => (
                <article key={holding.reference} className="holding-row">
                  <div className="holding-name"><span>{holding.reference}</span><strong>{holding.sme}</strong><small>{holding.shares} shares</small></div>
                  <div className="holding-progress"><div><span>Term progress</span><span>{holding.progress}%</span></div><progress value={holding.progress} max="100">{holding.progress}%</progress></div>
                  <div><span>Target return</span><strong>{holding.return}%</strong></div>
                  <div><span>Due</span><strong>{holding.due}</strong></div>
                  <div className="holding-value"><span>Allocated</span><strong>{formatHKD(holding.value)}</strong></div>
                </article>
              ))}
            </div>
          </section>

          <aside className="portfolio-side">
            <section className="allocation-panel">
              <div className="panel-heading"><div><p className="demo-kicker">Diversification</p><h2>Allocation</h2></div></div>
              <div className="allocation-ring"><span><strong>3</strong>assets</span></div>
              <div className="allocation-legend">
                <div><span><i className="allocation-blue" />Engineering</span><strong>52%</strong></div>
                <div><span><i className="allocation-mint" />Scaffolding</span><strong>39%</strong></div>
                <div><span><i className="allocation-grey" />Electrical</span><strong>9%</strong></div>
              </div>
            </section>
            <section className="activity-panel">
              <div className="panel-heading"><div><p className="demo-kicker">Latest activity</p><h2>Asset updates</h2></div></div>
              <div className="activity-item"><span><Check size={15} /></span><div><strong>25 shares allocated</strong><small>BC-HK-2408 · Just now</small></div></div>
              <div className="activity-item"><span><Clock3 size={15} /></span><div><strong>Settlement approaching</strong><small>BC-HK-0584 · 25 days</small></div></div>
              <Link href="/marketplace/demo" className="demo-text-link">See how assets are created <ArrowUpRight size={14} /></Link>
            </section>
          </aside>
        </div>
        <p className="portfolio-disclaimer">Illustrative demo data only. This is not an offer or investment advice.</p>
      </main>
    </DemoShell>
  );
}
