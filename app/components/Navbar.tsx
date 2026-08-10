"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "How It Works", href: "#" },
  { label: "For SMEs", href: "#how-it-works" },
  { label: "For Investors", href: "#for-investors" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  function goToSection(hash: string) {
    if (pathname === "/") {
      document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" });
    } else {
      router.push(`/${hash}`);
    }
  }

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-surface-border bg-background/90 backdrop-blur-md"
          : "border-b border-transparent bg-background/50 backdrop-blur-sm"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2">
        <Link href="/" className="flex items-center">
          <Image
            src="/logo.png"
            alt="BridgeChain"
            width={566}
            height={394}
            priority
            className="h-10 w-auto"
          />
        </Link>

        <ul className="hidden items-center gap-7 text-sm text-muted md:flex">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a
                href={`/${link.href}`}
                className="transition-colors duration-200 hover:text-foreground"
                onClick={(e) => {
                  e.preventDefault();
                  goToSection(link.href);
                }}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/login"
            className="btn-primary rounded-lg px-4 py-2 text-sm font-medium"
          >
            Sign In
          </Link>
        </div>

        <button
          className="rounded-lg border border-surface-border p-2 text-muted transition hover:text-foreground md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>

      <div
        className={`md:hidden ${
          mobileOpen ? "max-h-80 opacity-100" : "max-h-0 opacity-0"
        } overflow-hidden transition-all duration-300 ease-in-out`}
      >
        <div className="border-t border-surface-border bg-background/95 px-6 py-4 backdrop-blur-md">
          <ul className="flex flex-col gap-3 text-sm text-muted">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={`/${link.href}`}
                  className="block py-1 transition hover:text-foreground"
                  onClick={(e) => {
                    e.preventDefault();
                    setMobileOpen(false);
                    setTimeout(() => goToSection(link.href), 200);
                  }}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <Link
            href="/login"
            className="btn-primary mt-4 block w-full rounded-lg px-4 py-2 text-center text-sm font-medium"
            onClick={() => setMobileOpen(false)}
          >
            Sign In
          </Link>
        </div>
      </div>
    </header>
  );
}
