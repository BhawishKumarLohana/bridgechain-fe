"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  { q: "What is a receivable?", a: "A receivable is money owed to a business for work already completed but not yet paid — for example, an approved invoice awaiting payment from a contractor or project owner." },
  { q: "How does BridgeChain help an SME receive funding?", a: "SMEs submit verified receivables to the platform, where qualified investors can review and fund them early, instead of waiting the full payment cycle." },
  { q: "Who verifies the invoice?", a: "Authorised validators — banks, auditors, or other approved parties — confirm the invoice and underlying transaction before it becomes available for funding." },
  { q: "Does BridgeChain use cryptocurrency?", a: "No. BridgeChain tokenizes verified receivables on a permissioned consortium network for record-keeping and traceability — it does not use public cryptocurrency." },
  { q: "How does BridgeChain prevent duplicate financing?", a: "Every submitted receivable is checked against existing records to ensure the same invoice cannot be financed more than once." },
  { q: "Who can participate as an investor?", a: "Participation is limited to qualified institutional investors who meet the platform's verification requirements." },
];

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section className="px-6 py-24">
      <div className="mx-auto max-w-3xl">
        <p className="text-center text-xs font-semibold tracking-widest text-brand-blue">FAQ</p>
        <h2 className="mt-2 text-center text-3xl font-bold text-foreground sm:text-4xl">
          Common Questions
        </h2>

        <div className="mt-10 space-y-3">
          {faqs.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={item.q}
                className="rounded-xl border border-surface-border bg-surface transition-shadow hover:shadow-[0_15px_35px_-20px_rgba(47,111,237,0.4)]"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full items-center justify-between px-6 py-5 text-left"
                >
                  <span className="font-semibold text-foreground">{item.q}</span>
                  <ChevronDown
                    size={18}
                    className={`shrink-0 text-muted transition-transform ${isOpen ? "rotate-180" : ""}`}
                  />
                </button>
                {isOpen && (
                  <p className="px-6 pb-5 text-sm leading-relaxed text-muted">{item.a}</p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}