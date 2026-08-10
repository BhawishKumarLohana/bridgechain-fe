import Link from "next/link";
import Image from "next/image";
import { Mail } from "lucide-react";

const socialLinks = [
  {
    label: "Email BridgeChain",
    href: "mailto:bridgechainlimited@gmail.com",
    external: false,
    icon: <Mail className="h-5 w-5" aria-hidden="true" />,
  },
  {
    label: "BridgeChain on X",
    href: "https://x.com/bridgechainltd",
    external: true,
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-5 w-5"
        aria-hidden="true"
      >
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    label: "BridgeChain on LinkedIn",
    href: "https://www.linkedin.com/company/bridgechain-cupp/",
    external: true,
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-5 w-5"
        aria-hidden="true"
      >
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer id="contact" className="relative mt-auto">
      <div className="section-divider" />
      <div className="bg-background/80 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-6 py-10 sm:flex-row sm:justify-between">
          <Link href="/" className="flex items-center">
            <Image
              src="/logo.png"
              alt="BridgeChain"
              width={566}
              height={394}
              className="h-10 w-auto"
            />
          </Link>

          <a
            href="mailto:bridgechainlimited@gmail.com"
            className="text-sm text-muted transition hover:text-foreground"
          >
          </a>

          <div className="flex items-center gap-4">
            {socialLinks.map(({ label, href, icon, external }) => (
              <a
                key={href}
                href={href}
                {...(external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                aria-label={label}
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-surface-border text-muted transition hover:border-muted hover:text-foreground"
              >
                {icon}
              </a>
            ))}
          </div>
        </div>

        <div className="border-t border-surface-border">
          <p className="mx-auto max-w-7xl px-6 py-4 text-center text-sm text-muted">
            &copy; {year} BridgeChain Ltd. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
