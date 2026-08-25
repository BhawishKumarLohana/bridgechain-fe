"use client";

import Link from "next/link";
import { useState } from "react";
import { Check, RotateCcw } from "lucide-react";
import { formatHKD, processStages } from "../../lib/demo-marketplace";

export default function InvoiceProcessDemo() {
  const [activeStep, setActiveStep] = useState(0);
  const complete = activeStep === processStages.length - 1;
  const sharePrice = 850;

  return (
    <div className="process-demo-grid">
      <div className="process-timeline">
        {processStages.map((stage, index) => {
          const isDone = index < activeStep;
          const isActive = index === activeStep;
          return (
            <button
              key={stage.title}
              type="button"
              className={`process-stage ${isDone ? "is-done" : ""} ${isActive ? "is-active" : ""}`}
              onClick={() => setActiveStep(index)}
              aria-current={isActive ? "step" : undefined}
            >
              <span className="process-stage-index">{isDone ? <Check size={16} /> : String(index + 1).padStart(2, "0")}</span>
              <span><strong>{stage.title}</strong><small>{stage.note}</small></span>
            </button>
          );
        })}
      </div>

      <aside className="process-state-card" aria-live="polite">
        <div className="process-card-topline"><span>Live asset state</span><b>Demo</b></div>
        <p className="demo-kicker">{processStages[activeStep].title}</p>
        <h2>Harbour Electrical Works Ltd</h2>
        <dl className="asset-state-list">
          <div><dt>Invoice</dt><dd>{formatHKD(1_000_000)}</dd></div>
          <div><dt>Verification</dt><dd>{activeStep >= 1 ? "Passed" : "Pending"}</dd></div>
          <div><dt>Token ID</dt><dd>{activeStep >= 2 ? "BC-HK-2408" : "Not created"}</dd></div>
          <div><dt>Listing</dt><dd>{activeStep >= 3 ? "Open" : "Not listed"}</dd></div>
          <div><dt>Share supply</dt><dd>{activeStep >= 4 ? "1,000" : "Not created"}</dd></div>
          <div><dt>Share price</dt><dd>{activeStep >= 4 ? formatHKD(sharePrice) : "Not set"}</dd></div>
        </dl>
        {complete ? (
          <div className="process-complete-actions">
            <p>25 shares have been added to the illustrative investor portfolio.</p>
            <Link href="/investor/portfolio" className="demo-button demo-button-mint">Open portfolio</Link>
            <button type="button" className="demo-text-button demo-text-button-light" onClick={() => setActiveStep(0)}><RotateCcw size={14} /> Restart</button>
          </div>
        ) : (
          <button type="button" className="demo-button demo-button-mint demo-button-wide" onClick={() => setActiveStep((step) => Math.min(processStages.length - 1, step + 1))}>
            Run next step
          </button>
        )}
      </aside>
    </div>
  );
}
