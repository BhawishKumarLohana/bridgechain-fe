"use client";

import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";

const navItems = [
  { label: "Product", href: "#why-bridgechain" },
  { label: "Tokenization", href: "#tokenization" },
  { label: "Marketplace", href: "#marketplace" },
  { label: "Technology", href: "#technology" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header className={`site-header ${scrolled ? "site-header-scrolled" : ""}`}>
      <nav className="site-nav" aria-label="Main navigation">
        <Link href="/" className="brand-mark" aria-label="BridgeChain home">
          <Image src="/logo.png" alt="BridgeChain" width={566} height={394} priority />
        </Link>

        <div className="desktop-navigation">
          {navItems.map((item) => (
            <a key={item.href} href={item.href}>{item.label}</a>
          ))}
        </div>

        <div className="desktop-actions">
          <Link href="/login" className="text-link-light">Sign in</Link>
          <Link href="/sme/register" className="mint-button compact-button">Request funding</Link>
        </div>

        <button
          type="button"
          className="menu-button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          aria-label={open ? "Close navigation" : "Open navigation"}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      <div id="mobile-navigation" className={`mobile-navigation ${open ? "is-open" : ""}`}>
        <div className="mobile-navigation-inner">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setOpen(false)}>{item.label}</a>
          ))}
          <Link href="/login" onClick={() => setOpen(false)}>Sign in</Link>
          <Link href="/sme/register" className="mint-button" onClick={() => setOpen(false)}>Request funding</Link>
        </div>
      </div>
    </header>
  );
}
