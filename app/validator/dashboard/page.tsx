"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "../../components/Navbar";
import { CheckCircle2, XCircle } from "lucide-react";

// Placeholder data — swap once validator review endpoints exist on the backend.
const initialItems = [
  { id: "VAL-2024-0821", company: "Dragon Peak Construction Ltd.", invoice: "INV-7821", amount: "2,400,000", checks: { buyer: true, invoiceMatch: true, duplicate: true }, status: "Pending" },
  { id: "VAL-2024-0809", company: "Kowloon Build Partners", invoice: "INV-7809", amount: "980,000", checks: { buyer: true, invoiceMatch: false, duplicate: true }, status: "Pending" },
  { id: "VAL-2024-0798", company: "Island Works Ltd.", invoice: "INV-7798", amount: "3,100,000", checks: { buyer: true, invoiceMatch: true, duplicate: true }, status: "Approved" },
];

export default function ValidatorDashboard() {
  const router = useRouter();
  const [checking, setChecking] = useState(true);
  const [items, setItems] = useState(initialItems);

  useEffect(() => {
    const token = localStorage.getItem("bridgechain_token");
    if (!token) router.push("/login");
    else setChecking(false);
  }, [router]);

  if (checking) {
    return <main className="flex min-h-screen items-center justify-center"><p className="text-muted">Loading...</p></main>;
  }

  const pendingCount = items.filter((i) => i.status === "Pending").length;

  // No backend endpoint yet — this only changes what's on screen, nothing is saved.
  function setStatus(id: string, status: string) {
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, status } : i)));
  }

  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-5xl px-6 py-16">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Validator Workspace</h1>
            <p className="mt-1 text-sm text-muted">Authorised validator</p>
          </div>
          <span className="rounded-full bg-amber-400/15 px-3 py-1 text-xs font-semibold text-amber-400">
            {pendingCount} items pending
          </span>
        </div>

        <div className="mt-8 space-y-4">
          {items.map((item) => (
            <div key={item.id} className="rounded-xl border border-surface-border bg-surface p-6 transition hover:-translate-y-0.5 hover:shadow-[0_20px_40px_-20px_rgba(251,191,36,0.3)]">
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-mono text-xs text-muted">{item.id}</p>
                  <h3 className="mt-1 text-lg font-semibold text-foreground">{item.company}</h3>
                  <p className="mt-0.5 text-sm text-muted">Invoice: {item.invoice} · HKD {item.amount}</p>
                </div>
                <StatusBadge status={item.status} />
              </div>

              <div className="mt-4 grid gap-2 sm:grid-cols-3">
                <CheckPill label="Buyer Confirmation" ok={item.checks.buyer} />
                <CheckPill label="Invoice Match" ok={item.checks.invoiceMatch} />
                <CheckPill label="Duplicate Check" ok={item.checks.duplicate} />
              </div>

              {item.status === "Pending" && (
                <div className="mt-4 flex gap-3">
                  <button onClick={() => setStatus(item.id, "Approved")} className="rounded-md bg-emerald-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-emerald-600">
                    Approve
                  </button>
                  <button className="rounded-md border border-surface-border px-4 py-2 text-sm font-medium text-foreground transition hover:border-brand-blue">
                    Request Information
                  </button>
                  <button onClick={() => setStatus(item.id, "Rejected")} className="rounded-md border border-red-500/40 px-4 py-2 text-sm font-medium text-red-400 transition hover:bg-red-500/10">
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
  };
  return <span className={`rounded-full px-3 py-1 text-xs font-medium ${styles[status]}`}>{status}</span>;
}

function CheckPill({ label, ok }: { label: string; ok: boolean }) {
  const Icon = ok ? CheckCircle2 : XCircle;
  return (
    <div className={`flex items-center gap-2 rounded-md border px-3 py-2 text-sm ${ok ? "border-surface-border text-foreground" : "border-red-500/30 bg-red-500/10 text-red-400"}`}>
      <Icon size={16} className={ok ? "text-emerald-400" : "text-red-400"} />
      {label}
    </div>
  );
}