import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import LandingSections from "./components/LandingSections";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <div className="landing-shell">
      <Navbar />
      <main>
        <Hero />
        <LandingSections />
      </main>
      <Footer />
    </div>
  );
}
