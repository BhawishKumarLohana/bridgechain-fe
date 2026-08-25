"use client";

import Link from "next/link";
import { useState } from "react";
import { Check } from "lucide-react";

export default function SmeInvoiceForm() {
  const [submitted, setSubmitted] = useState(false);

  if (submitted) {
    return (
      <div className="submission-success" aria-live="polite">
        <span><Check size={24} /></span>
        <p className="demo-kicker">Invoice received</p>
        <h2>BC-HK-2408 is ready for review.</h2>
        <p>The demo invoice has entered BridgeChain&apos;s verification queue. Continue to see how it becomes a marketplace asset.</p>
        <Link href="/marketplace/demo" className="demo-button demo-button-blue">Continue to verification</Link>
        <button type="button" className="demo-text-button" onClick={() => setSubmitted(false)}>Edit invoice</button>
      </div>
    );
  }

  return (
    <form className="invoice-form" onSubmit={(event) => { event.preventDefault(); setSubmitted(true); }}>
      <div className="form-section-heading"><span>01</span><div><h2>Business</h2><p>Who is uploading the invoice?</p></div></div>
      <div className="form-grid">
        <label>Company name<input name="company" defaultValue="Harbour Electrical Works Ltd" required /></label>
        <label>Business registration<input name="registration" defaultValue="76543210" required /></label>
      </div>

      <div className="form-section-heading"><span>02</span><div><h2>Invoice</h2><p>The receivable to be verified.</p></div></div>
      <div className="form-grid">
        <label>Invoice number<input name="invoiceNumber" defaultValue="INV-2026-2408" required /></label>
        <label>Buyer<input name="buyer" defaultValue="Victoria Harbour Developments" required /></label>
        <label>Invoice value<input name="amount" defaultValue="HK$1,000,000" required /></label>
        <label>Payment due<input name="dueDate" type="date" defaultValue="2026-11-18" required /></label>
      </div>
      <label>Work completed<textarea name="description" defaultValue="Electrical installation works completed and certified for progress payment." rows={3} /></label>

      <div className="form-section-heading"><span>03</span><div><h2>Evidence</h2><p>Mock documents for this walkthrough.</p></div></div>
      <div className="mock-upload-row">
        <div><Check size={16} /><span><strong>Invoice_2408.pdf</strong><small>Invoice document</small></span></div>
        <div><Check size={16} /><span><strong>Work_certificate.pdf</strong><small>Completion evidence</small></span></div>
      </div>
      <button type="submit" className="demo-button demo-button-blue demo-button-wide">Submit demo invoice</button>
      <small className="form-disclaimer">Demo only. No files are uploaded and no data is stored.</small>
    </form>
  );
}
