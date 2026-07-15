"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "../../components/Navbar";

// Placeholder data — swap once admin stats/audit-log endpoints exist on the backend.
const stats = [
  { label: "Total Users", value: "284", sub: "Active accounts" },
  { label: "Marketplace Volume", value: "HKD 48.3M", sub: "Month to date" },
  { label: "Pending Reviews", value: "7", sub: "Compliance queue" },
  { label: "Open Alerts", value: "2", sub: "Risk flags" },
];

const auditEvents = [
  { time: "09:14", color: "bg-emerald-400", text: "Validator approval — INV-7821 (HKBEA)" },
  { time: "08:57", color: "bg-brand-blue", text: "New investor onboarding — GF Capital Partners" },
  { time: "08:33", color: "bg-amber-400", text: "Risk alert triggered — duplicate document flag cleared" },
  { time: "07:55", color: "bg-emerald-400", text: "Settlement recorded — INV-7788 (HKD 1,620,000)" },
];

export default function AdminDashboard() {
  const router = useRouter();
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("bridgechain_token");
    if (!token) router.push("/login");
    else setChecking(false);
  }, [router]);

  if (checking) {
    return <main className="flex min-h-screen items-center justify-center"><p className="text-muted">Loading...</p></main>;
  }

  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-5xl px-6 py-16">
        <h1 className="text-2xl font-bold text-foreground">Admin Console</h1>
        <p className="mt-1 text-sm text-muted">Platform operations &amp; compliance</p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="rounded-xl border border-surface-border bg-surface p-5 transition hover:-translate-y-0.5 hover:shadow-[0_20px_40px_-20px_rgba(47,111,237,0.3)]">
              <p className="text-xs text-muted">{s.label}</p>
              <p className="mt-1 text-xl font-bold text-foreground">{s.value}</p>
              <p className="mt-1 text-xs text-muted">{s.sub}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 rounded-xl border border-surface-border bg-surface p-6">
          <h2 className="font-semibold text-foreground">Recent Audit Events</h2>
          <ul className="mt-4 space-y-3">
            {auditEvents.map((e, i) => (
              <li key={i} className="flex items-center gap-3 text-sm">
                <span className="font-mono text-xs text-muted">{e.time}</span>
                <span className={`h-2 w-2 rounded-full ${e.color}`} />
                <span className="text-foreground">{e.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </main>
    </>
  );
}