import Link from "next/link";

const blockchainCapabilities = [
  {
    number: "01",
    title: "Permissioned tokenization",
    body: "ERC-3643 based infrastructure for controlled ownership and transfer.",
  },
  {
    number: "02",
    title: "Programmable compliance",
    body: "Identity and eligibility checks can run before each transaction.",
  },
  {
    number: "03",
    title: "Shared asset record",
    body: "A consistent history helps prevent the same invoice being listed more than once.",
  },
];

const agents = [
  ["Onboarding", "Collect complete SME information."],
  ["Asset Review", "Review invoice, buyer, and transaction evidence."],
  ["Fraud Investigation", "Investigate suspicious cases."],
  ["Portfolio Monitoring", "Surface emerging portfolio risk."],
];

export default function LandingSections() {
  return (
    <>
      <section id="why-bridgechain" className="paper-section section-anchor">
        <div className="section-frame compact-section-frame">
          <div className="section-marker"><span>02</span><span>Core product</span></div>
          <div className="core-product-heading">
            <p className="eyebrow">From invoice to investable asset</p>
            <h2 className="display-heading dark-heading">Verify. Tokenize. List.</h2>
          </div>

          <div className="product-flow" aria-label="BridgeChain product flow">
            <div><span>01</span><strong>Verified invoice</strong></div>
            <b aria-hidden="true">→</b>
            <div><span>02</span><strong>Permissioned token</strong></div>
            <b aria-hidden="true">→</b>
            <div><span>03</span><strong>Private marketplace</strong></div>
            <b aria-hidden="true">→</b>
            <div><span>04</span><strong>Investment and settlement</strong></div>
          </div>

          <div className="core-product-grid">
            <article id="tokenization" className="core-product-panel section-anchor">
              <span>Tokenization</span>
              <h3>Make private receivables programmable.</h3>
              <p>Represent verified invoices through an ERC-3643 based permissioned framework.</p>
              <ul>
                <li>Fractional investment access</li>
                <li>Controlled ownership and transfer</li>
                <li>Automated participant eligibility</li>
              </ul>
            </article>

            <article id="marketplace" className="core-product-panel core-product-panel-blue section-anchor">
              <span>Marketplace</span>
              <h3>Connect SMEs with qualified capital.</h3>
              <p>Offer verified tokenized receivables through a controlled private marketplace.</p>
              <ul>
                <li>Structured asset information</li>
                <li>Risk and verification signals</li>
                <li>Rules-based auto investment</li>
              </ul>
              <Link href="/marketplace" className="core-product-link">Explore the demo marketplace <span aria-hidden="true">→</span></Link>
            </article>
          </div>
        </div>
      </section>

      <section id="technology" className="technology-core section-anchor">
        <div className="section-frame compact-section-frame">
          <div className="section-marker section-marker-dark"><span>03</span><span>Technology</span></div>
          <div className="technology-core-heading">
            <p className="eyebrow eyebrow-mint">Blockchain and artificial intelligence</p>
            <h2 className="display-heading">The asset layer and the intelligence layer.</h2>
          </div>

          <div className="blockchain-capabilities compact-capabilities">
            {blockchainCapabilities.map((capability) => (
              <article key={capability.number} className="blockchain-capability compact-capability">
                <div className="capability-index"><span>{capability.number}</span></div>
                <h3>{capability.title}</h3>
                <p>{capability.body}</p>
              </article>
            ))}
          </div>

          <div className="agent-section-heading">
            <span>AI agents</span>
            <p>Specialised agents use shared risk, verification, and fraud signals.</p>
          </div>
          <div className="agent-grid compact-agent-grid">
            {agents.map(([title, body], index) => (
              <article key={title} className="agent-card compact-agent-card">
                <span>{String(index + 1).padStart(2, "0")}</span>
                <h3>{title}</h3>
                <p>{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="audience-section paper-section">
        <div className="section-frame compact-section-frame">
          <div className="section-marker"><span>04</span><span>Marketplace participation</span></div>
          <div className="audience-grid compact-audience-grid">
            <article id="for-smes" className="audience-panel compact-audience-panel section-anchor">
              <p className="eyebrow">For SMEs</p>
              <h2>Bring verified invoices to the marketplace.</h2>
              <p>Upload documents, track verification, and follow listing and settlement.</p>
              <Link href="/sme/invoices/new" className="arrow-link">Upload invoices <span aria-hidden="true">→</span></Link>
            </article>
            <article id="for-investors" className="audience-panel audience-panel-blue compact-audience-panel section-anchor">
              <p className="eyebrow eyebrow-light">For investors</p>
              <h2>Access tokenized invoice assets with clearer data.</h2>
              <p>Review assets, risk signals, allocation rules, and portfolio status.</p>
              <Link href="/login" className="arrow-link arrow-link-light">Enter the marketplace <span aria-hidden="true">→</span></Link>
            </article>
          </div>
        </div>
      </section>

      <section className="final-cta compact-final-cta">
        <div>
          <p className="eyebrow">BridgeChain</p>
          <h2>Technology with a clear purpose.</h2>
          <p>More accessible working capital for the SMEs driving economic growth.</p>
          <div className="final-actions">
            <Link href="/sme/invoices/new" className="blue-button">Upload invoices</Link>
            <a href="mailto:bridgechainlimited@gmail.com" className="outline-button-dark">Contact the team</a>
          </div>
        </div>
      </section>
    </>
  );
}
