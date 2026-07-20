"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Navbar from "../../components/Navbar";
import RoleGuard from "../../components/RoleGuard";
import { apiGet } from "../../lib/api";
import { getStoredUserId } from "../../lib/auth";
import { Upload, UploadCloud, Wallet, History } from "lucide-react";

type Invoice = {
  id: number;
  amount: string;
  currency: string;
  status?: string;
  dueDate?: string;
  sme?: { id: number };
};

export default function SmeDashboard() {
  return (
    <RoleGuard allow="SME">
      <SmeDashboardContent />
    </RoleGuard>
  );
}

function SmeDashboardContent() {
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const myId = getStoredUserId();
    apiGet<Invoice[]>("/api/v1/user/invoice")
      .then((all) => setInvoices(myId ? all.filter((inv) => inv.sme?.id === myId) : all))
      .catch((err) => setError(err instanceof Error ? err.message : "Could not load invoices."));
  }, []);

  const totalAmount = invoices.reduce((sum, inv) => sum + (parseFloat(inv.amount) || 0), 0);

  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-7xl px-8 py-20">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-4xl font-bold text-foreground">SME Dashboard</h1>
            <p className="mt-2 text-base text-muted">Manage your invoices and funding.</p>
          </div>
          <span className="rounded-full bg-brand-blue/15 px-4 py-1.5 text-sm font-semibold text-brand-blue">
            Active Account
          </span>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-5 sm:grid-cols-4">
          {[
            { href: "/sme/invoice/new", icon: Upload, label: "Submit Invoice" },
            { href: "/sme/documents", icon: UploadCloud, label: "Documents" },
            { href: "/sme/wallet", icon: Wallet, label: "Wallet" },
            { href: "/sme/transactions", icon: History, label: "Transactions" },
          ].map(({ href, icon: Icon, label }) => (
            <Link
              key={href} href={href}
              className="flex flex-col items-center gap-3 rounded-xl border border-surface-border bg-surface p-6 text-center transition hover:-translate-y-1 hover:scale-105 hover:border-brand-blue hover:shadow-[0_20px_40px_-20px_rgba(47,111,237,0.4)]"
            >
              <Icon size={26} className="text-brand-blue" />
              <span className="text-sm font-medium text-foreground">{label}</span>
            </Link>
          ))}
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          <div className="rounded-xl border border-surface-border bg-surface p-8 transition hover:-translate-y-1 hover:shadow-[0_20px_40px_-20px_rgba(47,111,237,0.3)]">
            <p className="text-sm text-muted">Total Receivables Submitted</p>
            <p className="mt-2 font-mono text-3xl font-bold text-foreground">{totalAmount.toLocaleString()}</p>
          </div>
          <div className="rounded-xl border border-surface-border bg-surface p-8 transition hover:-translate-y-1 hover:shadow-[0_20px_40px_-20px_rgba(47,111,237,0.3)]">
            <p className="text-sm text-muted">Active Invoices</p>
            <p className="mt-2 font-mono text-3xl font-bold text-foreground">{invoices.length}</p>
          </div>
        </div>

        {error && (
          <div className="mt-8 rounded-md border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400">{error}</div>
        )}

        <div className="mt-8 overflow-hidden rounded-xl border border-surface-border bg-surface">
          <div className="border-b border-surface-border px-8 py-5">
            <h2 className="text-lg font-semibold text-foreground">Recent Invoices</h2>
          </div>
          {invoices.length === 0 ? (
            <p className="px-8 py-14 text-center text-sm text-muted">No invoices yet. Submit one to get started.</p>
          ) : (
            <table className="w-full text-left text-sm">
              <thead className="text-xs uppercase tracking-wide text-muted">
                <tr>
                  <th className="px-8 py-4 font-medium">Invoice</th>
                  <th className="px-8 py-4 font-medium">Amount</th>
                  <th className="px-8 py-4 font-medium">Status</th>
                  <th className="px-8 py-4 font-medium">Due Date</th>
                </tr>
              </thead>
              <tbody>
                {invoices.map((inv) => (
                  <tr key={inv.id} className="border-t border-surface-border transition hover:bg-background/40">
                    <td className="px-8 py-5 font-mono text-foreground">INV-{inv.id}</td>
                    <td className="px-8 py-5 font-mono text-foreground">{inv.currency} {inv.amount}</td>
                    <td className="px-8 py-5">
                      <span className="rounded-full bg-surface-border px-3 py-1 text-xs text-foreground">{inv.status ?? "Submitted"}</span>
                    </td>
                    <td className="px-8 py-5 text-muted">{inv.dueDate ?? "—"}</td>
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