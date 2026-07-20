import LegalPage from "../components/LegalPage";

export default function SecurityPage() {
  return (
    <LegalPage
      title="Security"
      paragraphs={[
        "BridgeChain uses a permissioned consortium network to record verified receivables, with role-based access for SMEs, investors, validators, and administrators.",
        "Every submitted receivable undergoes duplicate-financing checks before becoming available for funding.",
        "Documents and identity information are handled according to our Privacy Policy.",
      ]}
    />
  );
}