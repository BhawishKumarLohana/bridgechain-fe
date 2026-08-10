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
        <div className="absolute inset-0">
          <Scene3D />
        </div>
      )}

      {/* Color tint overlay — keeps brand palette on top of 3D scene */}
      <div className="absolute inset-0 bg-background/40" />
      <div className="web3-grid absolute inset-0 opacity-30" />

      <div
        className="glow-orb -left-32 top-0 h-[520px] w-[520px]"
        style={{
          background:
            "radial-gradient(circle, rgba(139,92,246,0.14) 0%, transparent 70%)",
        }}
      />
      <div
        className="glow-orb -right-32 top-1/3 h-[480px] w-[480px]"
        style={{
          background:
            "radial-gradient(circle, rgba(6,182,212,0.1) 0%, transparent 70%)",
        }}
      />
      <div
        className="glow-orb bottom-0 left-1/2 h-[400px] w-[600px] -translate-x-1/2"
        style={{
          background:
            "radial-gradient(circle, rgba(236,72,153,0.08) 0%, transparent 70%)",
        }}
      />
    </div>
  );
}
