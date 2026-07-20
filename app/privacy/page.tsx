import LegalPage from "../components/LegalPage";

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      paragraphs={[
        "BridgeChain collects information you provide directly, such as company registration details, contact information, and financial documents submitted for verification.",
        "Information is used solely to operate the platform: verifying identity, processing receivable submissions, and facilitating funding between SMEs and investors.",
        "BridgeChain does not sell personal or company data to third parties.",
        "This policy will be updated as the platform develops and formal legal review is completed.",
      ]}
    />
  );
}