import Image from "next/image";
import Link from "next/link";

export default function DemoShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="demo-shell">
      <header className="demo-header">
        <nav className="demo-nav" aria-label="Demo navigation">
          <Link href="/" className="demo-brand" aria-label="BridgeChain home">
            <Image src="/logo.png" alt="BridgeChain" width={566} height={394} priority />
          </Link>
          <div className="demo-links">
            <Link href="/marketplace">Marketplace</Link>
            <Link href="/marketplace/demo">Transaction lifecycle</Link>
            <Link href="/investor/portfolio">Portfolio</Link>
          </div>
          <div className="demo-actions">
            <span>Illustrative environment</span>
            <Link href="/sme/invoices/new" className="demo-button demo-button-mint">Submit invoice</Link>
          </div>
        </nav>
      </header>
      {children}
    </div>
  );
}
