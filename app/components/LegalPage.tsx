import Navbar from "./Navbar";
import Footer from "./Footer";

export default function LegalPage({
  title, paragraphs,
}: {
  title: string;
  paragraphs: string[];
}) {
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-3xl px-6 py-24">
        <h1 className="text-3xl font-bold text-foreground">{title}</h1>
        <div className="mt-6 space-y-4">
          {paragraphs.map((p, i) => (
            <p key={i} className="leading-relaxed text-muted">{p}</p>
          ))}
        </div>
      </main>
      <Footer />
    </>
  );
}