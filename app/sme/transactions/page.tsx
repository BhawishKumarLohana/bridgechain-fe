"use client";

import Navbar from "../../components/Navbar";
import AuthGuard from "../../components/AuthGuard";
import { History } from "lucide-react";

export default function TransactionsPage() {
  return (
    <AuthGuard>
      <Navbar />
      <main className="mx-auto max-w-2xl px-6 py-16 text-center">
        <History size={32} className="mx-auto text-brand-blue" />
        <h1 className="mt-4 text-2xl font-bold text-foreground">Transaction History</h1>
        <p className="mt-2 text-sm text-muted">
          No dedicated transaction-history endpoint exists yet — this page is ready for that integration.
        </p>
      </main>
    </AuthGuard>
  );
}