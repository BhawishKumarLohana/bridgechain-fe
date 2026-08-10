import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import ProblemSection from "./components/ProblemSection";
import ProcessSection from "./components/ProcessSection";
import InvestorsSection from "./components/InvestorsSection";
import PortalsSection from "./components/PortalsSection";
import Footer from "./components/Footer";
import Web3Background from "./components/Web3Background";

export default function Home() {
  return (
    <>
      <Web3Background />
      <Navbar />
      <main className="relative flex-1">
        <Hero />
        <ProblemSection />
        <ProcessSection />
        <InvestorsSection />
      </main>
      <Footer />
    </>
  );
}