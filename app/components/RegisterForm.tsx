"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Mail, Lock, User, Building2, Phone, FileText, MapPin, ArrowRight, Check, X } from "lucide-react";
import { apiPost } from "../lib/api";
import FormField from "./FormField";

type Role = "SME" | "INVESTOR" | "VALIDATOR";

const initialForm = {
  email: "", password: "", firstName: "", lastName: "",
  phone: "", companyName: "", brNumber: "", companyAddress: "",
};

const accentBar: Record<Role, string> = {
  SME: "before:from-brand-blue before:to-blue-400",
  INVESTOR: "before:from-emerald-400 before:to-teal-300",
  VALIDATOR: "before:from-amber-400 before:to-orange-300",
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function passwordChecks(pw: string) {
  return {
    length: pw.length >= 8,
    upper: /[A-Z]/.test(pw),
    lower: /[a-z]/.test(pw),
    number: /[0-9]/.test(pw),
  };
}

export default function RegisterForm({
  role, title, subtitle,
}: {
  role: Role;
  title: string;
  subtitle: string;
}) {
  const router = useRouter();
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [emailTouched, setEmailTouched] = useState(false);
  const [passwordFocused, setPasswordFocused] = useState(false);

  function updateField(field: keyof typeof initialForm, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  const emailValid = EMAIL_REGEX.test(form.email);
  const checks = passwordChecks(form.password);
  const passwordValid = Object.values(checks).every(Boolean);
  const canSubmit = emailValid && passwordValid;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!canSubmit) {
      setError("Please fix the highlighted fields before continuing.");
      return;
    }
    setError("");
    setLoading(true);
    try {
      await apiPost("/api/auth/register", { ...form, role });
      router.push("/login");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-16">
      <div className="w-full max-w-lg">
        <div className="mb-8 flex justify-center">
          <Link href="/">
            <Image src="/logo.png" alt="BridgeChain" width={566} height={394} priority className="h-16 w-auto" />
          </Link>
        </div>

        <div className={`relative overflow-hidden rounded-2xl border border-surface-border bg-surface p-8 shadow-[0_30px_60px_-20px_rgba(47,111,237,0.4)] before:absolute before:inset-x-0 before:top-0 before:h-1 before:bg-gradient-to-r ${accentBar[role]}`}>
          <h1 className="text-center text-2xl font-bold text-foreground">{title}</h1>
          <p className="mt-2 text-center text-sm text-muted">{subtitle}</p>

          {error && (
            <div className="mt-6 rounded-md border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <div className="grid grid-cols-2 gap-4">
              <FormField label="First Name" icon={User} value={form.firstName} onChange={(v) => updateField("firstName", v)} placeholder="John" />
              <FormField label="Last Name" icon={User} value={form.lastName} onChange={(v) => updateField("lastName", v)} placeholder="Doe" />
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-foreground">Email</label>
              <div className="relative">
                <Mail size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
                <input
                  type="email"
                  required
                  value={form.email}
                  onBlur={() => setEmailTouched(true)}
                  onChange={(e) => updateField("email", e.target.value)}
                  placeholder="you@company.com"
                  className={`w-full rounded-md border bg-background py-2.5 pl-10 pr-3 text-sm text-foreground placeholder:text-muted transition focus:outline-none ${
                    emailTouched && !emailValid ? "border-red-500/50" : "border-surface-border focus:border-brand-blue"
                  }`}
                />
              </div>
              {emailTouched && !emailValid && (
                <p className="mt-1 text-xs text-red-400">Enter a valid email address.</p>
              )}
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-foreground">Password</label>
              <div className="relative">
                <Lock size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
                <input
                  type="password"
                  required
                  value={form.password}
                  onFocus={() => setPasswordFocused(true)}
                  onChange={(e) => updateField("password", e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-md border border-surface-border bg-background py-2.5 pl-10 pr-3 text-sm text-foreground placeholder:text-muted transition focus:border-brand-blue focus:outline-none"
                />
              </div>
              {(passwordFocused || form.password.length > 0) && (
                <div className="mt-2 grid grid-cols-2 gap-1.5">
                  <Requirement met={checks.length} label="8+ characters" />
                  <Requirement met={checks.upper} label="Uppercase letter" />
                  <Requirement met={checks.lower} label="Lowercase letter" />
                  <Requirement met={checks.number} label="A number" />
                </div>
              )}
            </div>

            <FormField label="Phone" icon={Phone} value={form.phone} onChange={(v) => updateField("phone", v)} placeholder="+1234567890" />
            <FormField label="Company Name" icon={Building2} value={form.companyName} onChange={(v) => updateField("companyName", v)} placeholder="Acme Ltd." />
            <FormField label="Business Registration Number" icon={FileText} value={form.brNumber} onChange={(v) => updateField("brNumber", v)} placeholder="BR-12345678" />
            <FormField label="Company Address" icon={MapPin} value={form.companyAddress} onChange={(v) => updateField("companyAddress", v)} placeholder="123 Innovation Way, Tech City" />

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-md bg-brand-blue py-2.5 text-sm font-medium text-white transition hover:bg-brand-blue-hover hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Registering..." : "Register"} {!loading && <ArrowRight size={16} />}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-muted">
            Already have an account?{" "}
            <Link href="/login" className="text-brand-blue transition hover:underline">Sign in</Link>
          </p>
        </div>
      </div>
    </main>
  );
}

function Requirement({ met, label }: { met: boolean; label: string }) {
  const Icon = met ? Check : X;
  return (
    <div className={`flex items-center gap-1.5 text-xs ${met ? "text-emerald-400" : "text-muted"}`}>
      <Icon size={12} /> {label}
    </div>
  );
}