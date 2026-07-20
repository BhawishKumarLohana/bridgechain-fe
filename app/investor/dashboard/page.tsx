"use client";

import Navbar from "../../components/Navbar";
import RoleGuard from "../../components/RoleGuard";
import { ExternalLink, ShieldCheck } from "lucide-react";

const opportunities = [
  { id: "OPP-2024-044", buyer: "MTR Corporation (sub)", invoiceAmount: "3,200,000", fundingRequired: "2,560,000", maturity: "2025-03-15", returnRate: "3.8% p.a.", risk: "Risk A", status: "Open for Funding", progress: 65 },
  { id: "OPP-2024-051", buyer: "Urban Renewal Authority", invoiceAmount: "1,850,000", fundingRequired: "1,480,000", maturity: "2025-02-28", returnRate: "3.5% p.a.", risk: "Risk A+", status: "Open for Funding", progress: 30 },
  { id: "OPP-2024-038", buyer: "Harbour Build Engineering", invoiceAmount: "4,700,000", fundingRequired: "3,760,000", maturity: "2025-04-10", returnRate: "4.2% p.a.", risk: "Risk B+", status: "Verified", progress: 0 },
];

export default function InvestorDashboard() {
  return (
    <RoleGuard allow="INVESTOR">
      <InvestorContent />
    </RoleGuard>
  );
}

function InvestorContent() {
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-7xl px-8 py-20">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-4xl font-bold text-foreground">Investor Marketplace</h1>
            <p className="mt-2 text-base text-muted">Qualified institutional participants only</p>
          </div>
          <span className="text-sm text-muted">{opportunities.length} opportunities available</span>
        </div>

        <div className="mt-10 space-y-6">
          {opportunities.map((opp) => (
            <div key={opp.id} className="rounded-2xl border border-surface-border bg-surface p-8 transition hover:-translate-y-1 hover:scale-[1.01] hover:shadow-[0_25px_50px_-20px_rgba(52,211,153,0.4)]">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-mono text-xs text-muted">{opp.id}</p>
                  <h3 className="mt-1 text-xl font-semibold text-foreground">{opp.buyer}</h3>
                </div>
                <div className="flex gap-2">
                  <span className="rounded-full bg-surface-border px-3 py-1 text-xs font-medium text-foreground">{opp.risk}</span>
                  <span className="rounded-full bg-emerald-400/15 px-3 py-1 text-xs font-medium text-emerald-400">{opp.status}</span>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-6 sm:grid-cols-4">
                <Stat label="Invoice Amount" value={`HKD ${opp.invoiceAmount}`} />
                <Stat label="Funding Required" value={`HKD ${opp.fundingRequired}`} />
                <Stat label="Expected Maturity" value={opp.maturity} />
                <Stat label="Indicative Return" value={opp.returnRate} />
              </div>

              <div className="mt-6">
                <div className="flex items-center justify-between text-xs text-muted">
                  <span>Funding progress</span><span>{opp.progress}%</span>
                </div>
                <div className="mt-2 h-2 w-full rounded-full bg-surface-border">
                  <div className="h-2 rounded-full bg-brand-blue" style={{ width: `${opp.progress}%` }} />
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                <p className="flex items-center gap-1.5 text-xs text-muted">
                  <ShieldCheck size={14} className="text-emerald-400" /> Verified documentation available
                </p>
                <button className="flex items-center gap-1.5 rounded-md bg-brand-blue px-5 py-2.5 text-sm font-medium text-white transition hover:bg-brand-blue-hover hover:scale-105">
                  View Opportunity <ExternalLink size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-8 text-xs text-muted">
          * Indicative returns are not guaranteed. Returns depend on the terms of each receivable and applicable agreements.
        </p>
      </main>
    </>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs text-muted">{label}</p>
      <p className="mt-1.5 font-mono text-base text-foreground">{value}</p>
    </div>
  );
}