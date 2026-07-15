import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ProblemSection from "./components/ProblemSection";
import ProcessSection from "./components/ProcessSection";
import PortalsSection from "./components/PortalsSection";
import CTASplit from "./components/CTASplit";
import FAQSection from "./components/FAQSection";
import FinalCTA from "./components/FinalCTA";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ProblemSection />
        <ProcessSection />
        <PortalsSection />
        <CTASplit />
        <FAQSection />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}