import Navbar from "../../components/navbar";
import Footer from "../../components/footer";

export default function About() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="home-main">
        <section className="hero" style={{ minHeight: 520 }}>
          <h1>About AuditTrail</h1>
          <p>A tamper-evident audit system for AI-assisted loan decisions.</p>
          <a className="dark-button" href="/dashboard" style={{ display: "inline-grid", placeItems: "center" }}>Open Workspace</a>
        </section>
      </main>
      <Footer />
    </div>
  );
}