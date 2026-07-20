"use client";

import Link from "next/link";
import Navbar from "../components/Navbar";
import AuthGuard from "../components/AuthGuard";
import { BookOpen, LineChart, ShieldCheck, Settings } from "lucide-react";

const portals = [
  { label: "SME Dashboard", href: "/sme/dashboard", icon: BookOpen },
  { label: "Investor Marketplace", href: "/investor/dashboard", icon: LineChart },
  { label: "Validator Workspace", href: "/validator/dashboard", icon: ShieldCheck },
  { label: "Admin Console", href: "/admin/dashboard", icon: Settings },
];

export default function PortalChooser() {
  return (
    <AuthGuard>
      <Navbar />
      <main className="mx-auto max-w-3xl px-6 py-16 text-center">
        <h1 className="text-2xl font-bold text-foreground">Choose Your Portal</h1>
        <p className="mt-2 text-sm text-muted">Temporary screen — pick a dashboard to view for now.</p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {portals.map(({ label, href, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className="flex flex-col items-center gap-3 rounded-xl border border-surface-border bg-surface p-6 transition hover:-translate-y-0.5 hover:border-brand-blue hover:shadow-[0_20px_40px_-20px_rgba(47,111,237,0.35)]"
            >
              <Icon size={26} className="text-brand-blue" />
              <span className="text-sm font-medium text-foreground">{label}</span>
            </Link>
          ))}
        </div>
      </main>
    </AuthGuard>
  );
}