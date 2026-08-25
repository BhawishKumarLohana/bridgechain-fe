import type { Metadata } from "next";
import Link from "next/link";
import DemoShell from "../../components/demo/DemoShell";
import InvoiceProcessDemo from "../../components/demo/InvoiceProcessDemo";

export const metadata: Metadata = {
  title: "Invoice Lifecycle Demo | BridgeChain",
  description: "Follow an illustrative invoice from SME submission through tokenization, listing, and investment.",
};

export default function MarketplaceDemoPage() {
  return (
    <DemoShell>
      <main className="demo-main process-page">
        <section className="demo-page-heading">
          <div>
            <p className="demo-kicker">Transaction lifecycle</p>
            <h1>Invoice tokenization lifecycle.</h1>
          </div>
          <div>
            <p>Follow the invoice through verification, tokenization, listing, and investment.</p>
            <Link href="/sme/invoices/new" className="demo-text-link">Start with SME submission →</Link>
          </div>
        </section>
        <InvoiceProcessDemo />
      </main>
    </DemoShell>
  );
}
