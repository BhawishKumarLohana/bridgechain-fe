import Link from "next/link";

const columns = [
  {
    title: "Solutions",
    links: [
      { label: "SME Portal", href: "/sme/register" },
      { label: "Investor Portal", href: "/investor/register" },
      { label: "Validator Portal", href: "/validator/register" },
      { label: "Admin Console", href: "/login" },
    ],
  },
  {
    title: "For SMEs",
    links: [
      { label: "How to Apply", href: "/sme/register" },
      { label: "Invoice Submission", href: "/sme/invoice/new" },
      { label: "Wallet", href: "/sme/wallet" },
      { label: "Transaction History", href: "/sme/transactions" },
    ],
  },
  {
    title: "For Investors",
    links: [
      { label: "Marketplace Access", href: "/investor/register" },
      { label: "Opportunity Review", href: "/investor/dashboard" },
      { label: "Portfolio Dashboard", href: "/investor/dashboard" },
    ],
  },
  {
    title: "Validators",
    links: [
      { label: "Become a Validator", href: "/validator/register" },
      { label: "Verification Workspace", href: "/validator/dashboard" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About BridgeChain", href: "/about" },
      { label: "Security", href: "/security" },
      { label: "Contact", href: "/contact" },
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Use", href: "/terms" },
      { label: "Risk Disclosure", href: "/risk-disclosure" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-surface-border bg-surface px-6 py-16">
      <div className="mx-auto grid max-w-6xl gap-10 sm:grid-cols-2 lg:grid-cols-6">
        <div className="lg:col-span-1">
          <p className="text-lg font-semibold text-foreground">BridgeChain</p>
          <p className="mt-3 text-sm text-muted">
            Hong Kong-based B2B receivables-financing platform for the construction industry.
          </p>
        </div>

        {columns.map((col) => (
          <div key={col.title}>
            <p className="text-xs font-semibold tracking-widest text-muted">{col.title.toUpperCase()}</p>
            <ul className="mt-3 space-y-2">
              {col.links.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-muted transition hover:text-foreground">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mx-auto mt-12 max-w-6xl border-t border-surface-border pt-6">
        <p className="text-xs text-muted">
          BridgeChain is currently under development. Product availability, investment access, licensing arrangements, and functionality may change based on legal, regulatory, commercial, and technical requirements.
        </p>
        <p className="mt-4 text-xs text-muted">© 2026 BridgeChain. All rights reserved.</p>
      </div>
    </footer>
  );
}