import Link from "next/link";
import Image from "next/image";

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
  return (
    <header className="sticky top-0 z-50 border-b border-surface-border bg-background/80 backdrop-blur">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3">
        <Link href="/" className="flex items-center">
          <Image
            src="/logo.png"
            alt="BridgeChain"
            width={566}
            height={394}
            priority
            className="h-20 w-auto"
          />
        </Link>

        <ul className="hidden items-center gap-8 text-sm text-muted lg:flex">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a href={link.href} className="transition hover:text-foreground">
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <button className="hidden rounded-md border border-surface-border px-3 py-1.5 text-sm text-muted sm:block">
            EN
          </button>
          <Link
            href="/login"
            className="hidden rounded-md border border-surface-border px-4 py-2 text-sm font-medium text-foreground transition hover:border-brand-blue sm:block"
          >
            Sign In
          </Link>
          <Link
            href="/demo"
            className="rounded-md bg-brand-blue px-4 py-2 text-sm font-medium text-white transition hover:bg-brand-blue-hover"
          >
            Request a Demo
          </Link>
        </div>
      </nav>
    </header>
  );
}