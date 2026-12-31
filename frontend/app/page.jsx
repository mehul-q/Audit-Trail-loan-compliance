import Navbar from "../components/navbar";
import Hero from "../components/hero";
import Card from "../components/card";
import Footer from "../components/footer";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="home-main">
        <Hero />
        <section className="features" aria-label="How it works">
          <Card title="Deterministic Rules" description="Apply consistent thresholds to every application." />
          <Card title="Hash-Chained Audit Log" description="Record decisions in order and verify the audit trail." />
          <Card title="AI Decision Rationale" description="Review the explanation recorded for each decision." />
        </section>
      </main>
      <Footer />
    </div>
  );
}