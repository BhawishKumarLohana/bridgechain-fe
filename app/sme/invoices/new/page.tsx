import type { Metadata } from "next";
import DemoShell from "../../../components/demo/DemoShell";
import SmeInvoiceForm from "../../../components/demo/SmeInvoiceForm";

export const metadata: Metadata = {
  title: "Submit a Demo Invoice | BridgeChain",
  description: "Mock SME invoice submission for the BridgeChain product walkthrough.",
};

export default function NewInvoicePage() {
  return (
    <DemoShell>
      <main className="demo-main submission-page">
        <section className="demo-page-heading submission-heading">
          <div><p className="demo-kicker">SME workspace</p><h1>Invoice submission.</h1></div>
          <p>Use the illustrative details below to begin the transaction lifecycle.</p>
        </section>
        <SmeInvoiceForm />
      </main>
    </DemoShell>
  );
}
