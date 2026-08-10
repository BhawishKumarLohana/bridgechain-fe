"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";

const Scene3D = dynamic(() => import("./Scene3D"), {
  ssr: false,
  loading: () => null,
});

export default function Web3Background() {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {!reducedMotion && (
        <div className="absolute inset-0 opacity-50">
          <Scene3D />
        </div>
      )}

      <div className="absolute inset-0 bg-background/55" />
      <div className="web3-grid absolute inset-0 opacity-40" />

      <div
        className="glow-orb -left-24 top-10 h-[420px] w-[420px]"
        style={{
          background:
            "radial-gradient(circle, rgba(107,143,158,0.12) 0%, transparent 70%)",
        }}
      />
      <div
        className="glow-orb -right-20 bottom-0 h-[380px] w-[380px]"
        style={{
          background:
            "radial-gradient(circle, rgba(168,159,146,0.08) 0%, transparent 70%)",
        }}
      />
    </div>
  );
}
