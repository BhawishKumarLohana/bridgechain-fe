"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "../../components/Navbar";
import { apiGet } from "../../lib/api";

type Invoice = {
  id: string;
  amount: string;
  currency: string;
  status?: string;
  dueDate?: string;
};

export default function SmeDashboard() {
  const router = useRouter();
  const [checking, setChecking] = useState(true);
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("bridgechain_token");
    if (!token) {
      router.push("/login");
      return;
    }
    setChecking(false);

    apiGet<Invoice[]>("/api/v1/user/invoice")
      .then(setInvoices)
      .catch((err) => setError(err instanceof Error ? err.message : "Could not load invoices."));
  }, [router]);

  if (checking) {
    return (
      <main className="flex min-h-screen items-center justify-center">
        <p className="text-muted">Loading...</p>
      </main>
    );
  }

  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-6xl px-6 py-16">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">SME Dashboard</h1>
            <p className="mt-1 text-sm text-muted">Manage your invoices and funding.</p>
          </div>
          <span className="rounded-full bg-brand-blue/15 px-3 py-1 text-xs font-semibold text-brand-blue">
            Active Account
          </span>
        </div>

        {error && (
          <div className="mt-6 rounded-md border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400">
            {error}
          </div>
        )}

        <div className="mt-10 overflow-hidden rounded-xl border border-surface-border bg-surface">
          <div className="border-b border-surface-border px-6 py-4">
            <h2 className="font-semibold text-foreground">Recent Invoices</h2>
          </div>

          {invoices.length === 0 ? (
            <p className="px-6 py-10 text-center text-sm text-muted">
              No invoices yet. Submit one to get started.
            </p>
          ) : (
            <table className="w-full text-left text-sm">
              <thead className="text-xs uppercase tracking-wide text-muted">
                <tr>
                  <th className="px-6 py-3 font-medium">Invoice</th>
                  <th className="px-6 py-3 font-medium">Amount</th>
                  <th className="px-6 py-3 font-medium">Status</th>
                  <th className="px-6 py-3 font-medium">Due Date</th>
                </tr>
              </thead>
              <tbody>
                {invoices.map((inv) => (
                  <tr key={inv.id} className="border-t border-surface-border transition hover:bg-background/40">
                    <td className="px-6 py-4 font-mono text-foreground">{inv.id}</td>
                    <td className="px-6 py-4 font-mono text-foreground">
                      {inv.currency} {inv.amount}
                    </td>
                    <td className="px-6 py-4">
                      <span className="rounded-full bg-surface-border px-3 py-1 text-xs text-foreground">
                        {inv.status ?? "Submitted"}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-muted">{inv.dueDate ?? "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </main>
    </>
  );
}