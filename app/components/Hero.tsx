import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="hero-section">
      <Image
        src="/bridgechain-hong-kong-construction.png"
        alt="A construction project manager looking across a Hong Kong building site at blue hour"
        fill
        priority
        sizes="100vw"
        className="hero-image"
      />
      <div className="hero-wash" />
      <div className="hero-grid" aria-hidden="true" />

      <div className="hero-content">
        <p className="eyebrow eyebrow-light">Empowering SMEs for Inclusive Economic Growth</p>
        <h1>A marketplace for<br />tokenized receivables.</h1>
        <p className="hero-intro">
          BridgeChain turns verified construction invoices into permissioned digital assets
          that qualified investors can access.
        </p>
        <p className="hero-note">Blockchain infrastructure. AI-assisted operations. Human decisions.</p>
        <div className="hero-actions">
          <Link href="/sme/invoices/new" className="mint-button">Upload invoices</Link>
          <Link href="/marketplace" className="outline-button-light">
            Browse marketplace <span aria-hidden="true">↘</span>
          </Link>
        </div>
      </div>

      <div className="hero-index" aria-hidden="true">
        <span>01</span>
        <span>BridgeChain</span>
      </div>
    </section>
  );
}
