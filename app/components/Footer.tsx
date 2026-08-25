import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <Image src="/logo.png" alt="BridgeChain" width={566} height={394} />
          <p>Inclusive SME growth through tokenization and intelligent infrastructure.</p>
        </div>
        <div className="footer-links">
          <div>
            <span>Explore</span>
            <a href="#why-bridgechain">Product</a>
            <a href="#tokenization">Tokenization</a>
            <Link href="/marketplace">Marketplace</Link>
            <a href="#technology">Technology</a>
          </div>
          <div>
            <span>Connect</span>
            <a href="mailto:bridgechainlimited@gmail.com">Email us</a>
            <a href="https://www.linkedin.com/company/bridgechain-cupp/" target="_blank" rel="noreferrer">LinkedIn</a>
            <a href="https://x.com/bridgechainltd" target="_blank" rel="noreferrer">X</a>
          </div>
          <div>
            <span>Portal</span>
            <Link href="/login">Sign in</Link>
            <Link href="/sme/invoices/new">Upload invoices</Link>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} BridgeChain Ltd.</span>
        <span>Hong Kong</span>
      </div>
    </footer>
  );
}
