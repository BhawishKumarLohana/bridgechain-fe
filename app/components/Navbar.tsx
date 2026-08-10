"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Solutions", href: "#solutions" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "For SMEs", href: "#for-smes" },
  { label: "For Investors", href: "#for-investors" },
  { label: "Security", href: "#security" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-brand-purple/20 bg-background/80 shadow-lg shadow-brand-purple/5 backdrop-blur-xl"
          : "border-b border-transparent bg-background/40 backdrop-blur-md"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3">
        {/* Logo */}
        <Link href="/" className="flex items-center">
          <Image
            src="/logo.png"
            alt="BridgeChain"
            width={566}
            height={394}
            priority
            className="h-16 w-auto"
          />
        </Link>

        {/* Desktop Nav */}
        <ul className="hidden items-center gap-8 text-sm text-muted lg:flex">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="relative transition-colors duration-200 hover:text-brand-cyan"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector(link.href)?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-gradient-to-r from-brand-purple via-brand-cyan to-pink-500 transition-all duration-300 hover:w-full" />
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <button className="rounded-lg border border-brand-purple/30 px-3 py-1.5 text-sm text-muted transition-all duration-200 hover:border-brand-cyan/50 hover:text-foreground hover:shadow-[0_0_12px_rgba(6,182,212,0.15)]">
            EN
          </button>
          <Link
            href="/login"
            className="rounded-lg border border-brand-purple/30 px-4 py-2 text-sm font-medium text-foreground transition-all duration-200 hover:border-brand-cyan/60 hover:shadow-[0_0_12px_rgba(139,92,246,0.15)]"
          >
            Sign In
          </Link>
          <Link
            href="/demo"
            className="relative overflow-hidden rounded-lg px-4 py-2 text-sm font-medium text-white transition-all duration-300 hover:shadow-[0_0_20px_rgba(139,92,246,0.4)]"
            style={{
              background: "linear-gradient(135deg, #8b5cf6 0%, #06b6d4 50%, #ec4899 100%)",
              backgroundSize: "200% 200%",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundPosition = "100% 0";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundPosition = "0% 0";
            }}
          >
            Request a Demo
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          className="rounded-lg border border-brand-purple/30 p-2 text-muted transition hover:text-foreground lg:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden ${
          mobileOpen ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
        } overflow-hidden transition-all duration-300 ease-in-out`}
      >
        <div className="border-t border-brand-purple/10 bg-background/95 px-6 py-4 backdrop-blur-xl">
          <ul className="flex flex-col gap-4 text-sm text-muted">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="block py-1 transition hover:text-brand-cyan"
                  onClick={(e) => {
                    e.preventDefault();
                    setMobileOpen(false);
                    setTimeout(() => {
                      document.querySelector(link.href)?.scrollIntoView({ behavior: "smooth" });
                    }, 300);
                  }}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-col gap-3">
            <button className="w-full rounded-lg border border-brand-purple/30 px-4 py-2 text-sm text-muted transition hover:border-brand-cyan/50 hover:text-foreground">
              EN
            </button>
            <Link
              href="/login"
              className="w-full rounded-lg border border-brand-purple/30 px-4 py-2 text-center text-sm font-medium text-foreground transition hover:border-brand-cyan/60"
              onClick={() => setMobileOpen(false)}
            >
              Sign In
            </Link>
            <Link
              href="/demo"
              className="w-full rounded-lg px-4 py-2 text-center text-sm font-medium text-white"
              style={{
                background: "linear-gradient(135deg, #8b5cf6 0%, #06b6d4 50%, #ec4899 100%)",
              }}
              onClick={() => setMobileOpen(false)}
            >
              Request a Demo
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}