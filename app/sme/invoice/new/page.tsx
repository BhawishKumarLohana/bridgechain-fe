"use client";

import { useState } from "react";
import Navbar from "../../../components/Navbar";
import RoleGuard from "../../../components/RoleGuard";
import { apiPost } from "../../../lib/api";
import { getStoredUserId } from "../../../lib/auth";
import { DollarSign, Calendar, Link2 } from "lucide-react";

export default function NewInvoicePage() {
  return (
    <RoleGuard allow="SME">
      <NewInvoiceContent />
    </RoleGuard>
  );
}

function NewInvoiceContent() {
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ amount: "", currency: "USD", issueDate: "", dueDate: "", documentUrl: "" });

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const userId = getStoredUserId();
    if (!userId) {
      setError("Could not find your account. Try logging in again.");
      return;
    }
    setError("");
    setLoading(true);
    try {
      await apiPost("/api/v1/user/invoice", { ...form, userId });
      setSuccess(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to submit invoice.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-lg px-6 py-16">
        <h1 className="text-2xl font-bold text-foreground">Submit Invoice</h1>
        <p className="mt-1 text-sm text-muted">Submit a verified receivable for funding.</p>

        <div className="mt-8 rounded-2xl border border-surface-border bg-surface p-8 shadow-[0_25px_50px_-20px_rgba(47,111,237,0.3)]">
          {success ? (
            <div className="py-8 text-center">
              <p className="font-medium text-foreground">Invoice submitted.</p>
              <p className="mt-1 text-sm text-muted">It will now go through validation.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {error && <div className="rounded-md border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400">{error}</div>}

              <div>
                <label className="mb-1.5 block text-sm font-medium text-foreground">Amount</label>
                <div className="relative">
                  <DollarSign size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
                  <input required value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} placeholder="100"
                    className="w-full rounded-md border border-surface-border bg-background py-2.5 pl-10 pr-3 text-sm text-foreground focus:border-brand-blue focus:outline-none" />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-foreground">Currency</label>
                <select value={form.currency} onChange={(e) => setForm({ ...form, currency: e.target.value })}
                  className="w-full rounded-md border border-surface-border bg-background px-3 py-2.5 text-sm text-foreground focus:border-brand-blue focus:outline-none">
                  <option value="USD">USD</option>
                  <option value="HKD">HKD</option>
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-foreground">Issue Date</label>
                <div className="relative">
                  <Calendar size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
                  <input type="date" required value={form.issueDate} onChange={(e) => setForm({ ...form, issueDate: e.target.value })}
                    className="w-full rounded-md border border-surface-border bg-background py-2.5 pl-10 pr-3 text-sm text-foreground focus:border-brand-blue focus:outline-none" />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-foreground">Due Date</label>
                <div className="relative">
                  <Calendar size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
                  <input type="date" required value={form.dueDate} onChange={(e) => setForm({ ...form, dueDate: e.target.value })}
                    className="w-full rounded-md border border-surface-border bg-background py-2.5 pl-10 pr-3 text-sm text-foreground focus:border-brand-blue focus:outline-none" />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-medium text-foreground">Document URL</label>
                <div className="relative">
                  <Link2 size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
                  <input required value={form.documentUrl} onChange={(e) => setForm({ ...form, documentUrl: e.target.value })} placeholder="https://..."
                    className="w-full rounded-md border border-surface-border bg-background py-2.5 pl-10 pr-3 text-sm text-foreground focus:border-brand-blue focus:outline-none" />
                </div>
                <p className="mt-1 text-xs text-muted">Upload a document first on the Documents page, then paste its link here.</p>
              </div>

              <button type="submit" disabled={loading}
                className="w-full rounded-md bg-brand-blue py-2.5 text-sm font-medium text-white transition hover:bg-brand-blue-hover disabled:cursor-not-allowed disabled:opacity-60">
                {loading ? "Submitting..." : "Submit Invoice"}
              </button>
            </form>
          )}
        </div>
      </main>
    </>
  );
}