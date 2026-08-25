"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { formatHKD } from "../../lib/demo-marketplace";

type InvestmentPanelProps = {
  sharePrice: number;
  availableShares: number;
  reference: string;
};

export default function InvestmentPanel({ sharePrice, availableShares, reference }: InvestmentPanelProps) {
  const [shares, setShares] = useState(Math.min(25, availableShares));
  const [confirmed, setConfirmed] = useState(false);
  const allocation = useMemo(() => shares * sharePrice, [shares, sharePrice]);

  if (confirmed) {
    return (
      <aside className="invest-panel invest-confirmed" aria-live="polite">
        <span className="invest-check">✓</span>
        <p className="demo-kicker">Allocation recorded</p>
        <h2>{shares} shares added to the portfolio</h2>
        <p>{formatHKD(allocation)} has been allocated to {reference} in this mock portfolio.</p>
        <Link href="/investor/portfolio" className="demo-button demo-button-blue">View portfolio</Link>
        <button type="button" className="demo-text-button" onClick={() => setConfirmed(false)}>Change allocation</button>
      </aside>
    );
  }

  return (
    <aside className="invest-panel">
      <p className="demo-kicker">Illustrative allocation</p>
      <h2>Investment allocation</h2>
      <label htmlFor="share-count">Number of shares</label>
      <div className="share-control">
        <button type="button" onClick={() => setShares((value) => Math.max(1, value - 1))} aria-label="Remove one share">−</button>
        <input
          id="share-count"
          type="number"
          min="1"
          max={availableShares}
          value={shares}
          onChange={(event) => setShares(Math.min(availableShares, Math.max(1, Number(event.target.value) || 1)))}
        />
        <button type="button" onClick={() => setShares((value) => Math.min(availableShares, value + 1))} aria-label="Add one share">+</button>
      </div>
      <div className="invest-total">
        <span>Demo allocation</span>
        <strong>{formatHKD(allocation)}</strong>
      </div>
      <button type="button" className="demo-button demo-button-blue demo-button-wide" onClick={() => setConfirmed(true)}>
        Add to demo portfolio
      </button>
      <small>Illustrative only. No payment or investment takes place.</small>
    </aside>
  );
}
