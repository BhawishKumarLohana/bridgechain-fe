import LegalPage from "../components/LegalPage";

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Use"
      paragraphs={[
        "Access to BridgeChain is limited to verified businesses and qualified institutional participants.",
        "Users are responsible for the accuracy of information and documents submitted through the platform.",
        "BridgeChain is currently under development. Product availability, functionality, and features may change.",
        "Full terms will be finalized ahead of public launch.",
      ]}
    />
  );
}