import LegalPage from "../components/LegalPage";

export default function RiskDisclosurePage() {
  return (
    <LegalPage
      title="Risk Disclosure"
      paragraphs={[
        "Indicative returns shown on the platform are not guaranteed. Actual returns depend on the terms of each receivable and applicable agreements.",
        "Investing in receivables carries risk, including the possibility of delayed or non-payment by the underlying buyer.",
        "Validators perform documentation and duplicate-financing checks, but this does not eliminate credit or counterparty risk.",
        "Participants should conduct their own due diligence before funding any opportunity.",
      ]}
    />
  );
}