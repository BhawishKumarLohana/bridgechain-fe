"use client";

import { useState } from "react";
import Navbar from "../../components/Navbar";
import RoleGuard from "../../components/RoleGuard";
import { CheckCircle2, XCircle } from "lucide-react";

const initialItems = [
  { id: "VAL-2024-0821", company: "Dragon Peak Construction Ltd.", invoice: "INV-7821", amount: "2,400,000", checks: { buyer: true, invoiceMatch: true, duplicate: true }, status: "Pending" },
  { id: "VAL-2024-0809", company: "Kowloon Build Partners", invoice: "INV-7809", amount: "980,000", checks: { buyer: true, invoiceMatch: false, duplicate: true }, status: "Pending" },
  { id: "VAL-2024-0798", company: "Island Works Ltd.", invoice: "INV-7798", amount: "3,100,000", checks: { buyer: true, invoiceMatch: true, duplicate: true }, status: "Approved" },
];

export default function ValidatorDashboard() {
  return (
    <RoleGuard allow="VALIDATOR">
      <ValidatorContent />
    </RoleGuard>
  );
}

function ValidatorContent() {
  const [items, setItems] = useState(initialItems);
  const pendingCount = items.filter((i) => i.status === "Pending").length;

  // No backend approve/reject endpoint exists yet — this only updates the screen.
  function setStatus(id: string, status: string) {
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, status } : i)));
  }

  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-7xl px-8 py-20">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-4xl font-bold text-foreground">Validator Workspace</h1>
            <p className="mt-2 text-base text-muted">Authorised validator</p>
          </div>
          <span className="rounded-full bg-amber-400/15 px-4 py-1.5 text-sm font-semibold text-amber-400">
            {pendingCount} items pending
          </span>
        </div>

        <div className="mt-10 space-y-6">
          {items.map((item) => (
            <div key={item.id} className="rounded-2xl border border-surface-border bg-surface p-8 transition hover:-translate-y-1 hover:scale-[1.01] hover:shadow-[0_25px_50px_-20px_rgba(251,191,36,0.35)]">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-mono text-xs text-muted">{item.id}</p>
                  <h3 className="mt-1 text-xl font-semibold text-foreground">{item.company}</h3>
                  <p className="mt-1 text-sm text-muted">Invoice: {item.invoice} · HKD {item.amount}</p>
                </div>
                <StatusBadge status={item.status} />
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                <CheckPill label="Buyer Confirmation" ok={item.checks.buyer} />
                <CheckPill label="Invoice Match" ok={item.checks.invoiceMatch} />
                <CheckPill label="Duplicate Check" ok={item.checks.duplicate} />
              </div>

              {item.status === "Pending" && (
                <div className="mt-6 flex flex-wrap gap-3">
                  <button onClick={() => setStatus(item.id, "Approved")} className="rounded-md bg-emerald-500 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-emerald-600 hover:scale-105">
                    Approve
                  </button>
                  <button
                    onClick={() => {
                      const note = prompt("What information do you need from this SME?");
                      if (note) setStatus(item.id, "Info Requested");
                    }}
                    className="rounded-md border border-surface-border px-5 py-2.5 text-sm font-medium text-foreground transition hover:border-brand-blue hover:scale-105"
                  >
                    Request Information
                  </button>
                  <button onClick={() => setStatus(item.id, "Rejected")} className="rounded-md border border-red-500/40 px-5 py-2.5 text-sm font-medium text-red-400 transition hover:bg-red-500/10 hover:scale-105">
                    Reject
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </main>
    </>
  );
}

function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    Pending: "bg-amber-400/15 text-amber-400",
    Approved: "bg-emerald-400/15 text-emerald-400",
    Rejected: "bg-red-400/15 text-red-400",
    "Info Requested": "bg-brand-blue/15 text-brand-blue",
  };
  return <span className={`rounded-full px-3 py-1.5 text-xs font-medium ${styles[status]}`}>{status}</span>;
}

function CheckPill({ label, ok }: { label: string; ok: boolean }) {
  const Icon = ok ? CheckCircle2 : XCircle;
  return (
    <div className={`flex items-center gap-2 rounded-md border px-4 py-3 text-sm ${ok ? "border-surface-border text-foreground" : "border-red-500/30 bg-red-500/10 text-red-400"}`}>
      <Icon size={16} className={ok ? "text-emerald-400" : "text-red-400"} />
      {label}
    </div>
  );
}