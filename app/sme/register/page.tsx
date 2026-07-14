"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Mail, Lock, User, Building2, Phone, FileText, MapPin, ArrowRight } from "lucide-react";
import { apiPost } from "../../lib/api";

const initialForm = {
  email: "",
  password: "",
  firstName: "",
  lastName: "",
  phone: "",
  companyName: "",
  brNumber: "",
  companyAddress: "",
};

export default function SmeRegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function updateField(field: keyof typeof initialForm, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await apiPost("/api/auth/register", { ...form, role: "SME" });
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

        <div className="rounded-xl border border-surface-border bg-surface p-8 shadow-[0_25px_50px_-20px_rgba(47,111,237,0.25)]">
          <h1 className="text-center text-2xl font-bold text-foreground">SME Registration</h1>
          <p className="mt-2 text-center text-sm text-muted">
            Register your business to access working capital
          </p>

          {error && (
            <div className="mt-6 rounded-md border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <div className="grid grid-cols-2 gap-4">
              <Field label="First Name" icon={User} value={form.firstName} onChange={(v) => updateField("firstName", v)} placeholder="John" />
              <Field label="Last Name" icon={User} value={form.lastName} onChange={(v) => updateField("lastName", v)} placeholder="Doe" />
            </div>

            <Field label="Email" icon={Mail} type="email" value={form.email} onChange={(v) => updateField("email", v)} placeholder="you@company.com" />
            <Field label="Password" icon={Lock} type="password" value={form.password} onChange={(v) => updateField("password", v)} placeholder="••••••••" />
            <Field label="Phone" icon={Phone} value={form.phone} onChange={(v) => updateField("phone", v)} placeholder="+1234567890" />
            <Field label="Company Name" icon={Building2} value={form.companyName} onChange={(v) => updateField("companyName", v)} placeholder="Acme Construction Ltd." />
            <Field label="Business Registration Number" icon={FileText} value={form.brNumber} onChange={(v) => updateField("brNumber", v)} placeholder="BR-12345678" />
            <Field label="Company Address" icon={MapPin} value={form.companyAddress} onChange={(v) => updateField("companyAddress", v)} placeholder="123 Innovation Way, Tech City" />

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
            <Link href="/login" className="text-brand-blue transition hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}

function Field({
  label, icon: Icon, value, onChange, placeholder, type = "text",
}: {
  label: string; icon: typeof User; value: string; onChange: (v: string) => void; placeholder: string; type?: string;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-sm font-medium text-foreground">{label}</label>
      <div className="relative">
        <Icon size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
        <input
          type={type}
          required
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full rounded-md border border-surface-border bg-background py-2.5 pl-10 pr-3 text-sm text-foreground placeholder:text-muted transition focus:border-brand-blue focus:outline-none"
        />
      </div>
    </div>
  );
}