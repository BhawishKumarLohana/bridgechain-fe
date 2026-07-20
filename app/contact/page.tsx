"use client";

import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Mail, Send } from "lucide-react";

export default function ContactPage() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-2xl px-6 py-24">
        <h1 className="text-center text-3xl font-bold text-foreground">Contact the Team</h1>
        <p className="mt-3 text-center text-muted">Questions about BridgeChain? Send us a message.</p>

        <div className="mt-10 rounded-2xl border border-surface-border bg-surface p-8 shadow-[0_25px_50px_-20px_rgba(47,111,237,0.3)]">
          {sent ? (
            <div className="flex flex-col items-center gap-3 py-8 text-center">
              <Mail size={32} className="text-brand-blue" />
              <p className="font-medium text-foreground">Message received.</p>
              <p className="text-sm text-muted">We&apos;ll get back to you shortly.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="mb-1.5 block text-sm font-medium text-foreground">Name</label>
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full rounded-md border border-surface-border bg-background px-4 py-2.5 text-sm text-foreground focus:border-brand-blue focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-foreground">Email</label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full rounded-md border border-surface-border bg-background px-4 py-2.5 text-sm text-foreground focus:border-brand-blue focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-1.5 block text-sm font-medium text-foreground">Message</label>
                <textarea
                  required
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full rounded-md border border-surface-border bg-background px-4 py-2.5 text-sm text-foreground focus:border-brand-blue focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-md bg-brand-blue py-2.5 text-sm font-medium text-white transition hover:bg-brand-blue-hover"
              >
                Send Message <Send size={16} />
              </button>
            </form>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}