import Link from "next/link";

const columns = [
  { title: "Solutions", links: ["SME Portal", "Investor Portal", "Validator Portal", "Admin Console"] },
  { title: "For SMEs", links: ["How to Apply", "Invoice Submission", "Funding Process", "Settlement Tracking"] },
  { title: "For Investors", links: ["Marketplace Access", "Opportunity Review", "Portfolio Dashboard", "Risk Information"] },
  { title: "Validators", links: ["Become a Validator", "Verification Process", "Audit Tools", "Contact"] },
  { title: "Company", links: ["About BridgeChain", "Security", "Contact", "Privacy Policy", "Terms of Use", "Risk Disclosure"] },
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
                <li key={link}>
                  <Link href="#" className="text-sm text-muted transition hover:text-foreground">
                    {link}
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