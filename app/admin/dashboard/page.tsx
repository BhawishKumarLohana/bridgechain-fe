"use client";

import Navbar from "../../components/Navbar";
import RoleGuard from "../../components/RoleGuard";
import { Users, LineChart, ClipboardList, AlertTriangle } from "lucide-react";

const stats = [
  { label: "Total Users", value: "284", sub: "Active accounts", icon: Users },
  { label: "Marketplace Volume", value: "HKD 48.3M", sub: "Month to date", icon: LineChart },
  { label: "Pending Reviews", value: "7", sub: "Compliance queue", icon: ClipboardList },
  { label: "Open Alerts", value: "2", sub: "Risk flags", icon: AlertTriangle },
];

const quickActions = [
  { title: "Manage Users", desc: "View, edit, or deactivate accounts" },
  { title: "Marketplace Oversight", desc: "Review active listings and volume" },
  { title: "Compliance Queue", desc: "7 items awaiting review" },
];

const auditEvents = [
  { time: "09:14", color: "bg-emerald-400", text: "Validator approval — INV-7821 (HKBEA)" },
  { time: "08:57", color: "bg-brand-blue", text: "New investor onboarding — GF Capital Partners" },
  { time: "08:33", color: "bg-amber-400", text: "Risk alert triggered — duplicate document flag cleared" },
  { time: "07:55", color: "bg-emerald-400", text: "Settlement recorded — INV-7788 (HKD 1,620,000)" },
];

export default function AdminDashboard() {
  return (
    <RoleGuard allow="ADMIN">
      <AdminContent />
    </RoleGuard>
  );
}

function AdminContent() {
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-7xl px-8 py-20">
        <h1 className="text-4xl font-bold text-foreground">Admin Console</h1>
        <p className="mt-2 text-base text-muted">Platform operations &amp; compliance</p>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map(({ label, value, sub, icon: Icon }) => (
            <div key={label} className="rounded-xl border border-surface-border bg-surface p-6 transition hover:-translate-y-1 hover:scale-105 hover:shadow-[0_20px_40px_-20px_rgba(47,111,237,0.35)]">
              <Icon size={22} className="text-brand-blue" />
              <p className="mt-3 text-xs text-muted">{label}</p>
              <p className="mt-1 text-2xl font-bold text-foreground">{value}</p>
              <p className="mt-1 text-xs text-muted">{sub}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-3">
          {quickActions.map((a) => (
            <button key={a.title} className="rounded-xl border border-surface-border bg-surface p-6 text-left transition hover:-translate-y-1 hover:scale-105 hover:border-brand-blue hover:shadow-[0_20px_40px_-20px_rgba(47,111,237,0.35)]">
              <p className="font-semibold text-foreground">{a.title}</p>
              <p className="mt-1.5 text-sm text-muted">{a.desc}</p>
            </button>
          ))}
        </div>

        <div className="mt-8 rounded-xl border border-surface-border bg-surface p-8">
          <h2 className="text-lg font-semibold text-foreground">Recent Audit Events</h2>
          <ul className="mt-5 space-y-4">
            {auditEvents.map((e, i) => (
              <li key={i} className="flex items-center gap-4 text-sm">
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