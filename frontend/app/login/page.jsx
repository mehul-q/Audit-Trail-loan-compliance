import Navbar from "../../components/navbar";
import Footer from "../../components/footer";

export default function Login() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="auth-page">
        <form className="auth-card" action="/dashboard">
          <h1>Log in to your workspace</h1>
          <p>Loan Decision Compliance Logger</p>
          <label htmlFor="email">Email</label>
          <input id="email" type="email" placeholder="name@example.com" />
          <label htmlFor="password">Password</label>
          <input id="password" type="password" placeholder="Enter your password" />
          <label>Role</label>
          <select className="status-select" style={{ width: "100%", marginBottom: 16 }} defaultValue="Loan Officer">
            <option>Loan Officer</option>
            <option>Compliance Auditor</option>
          </select>
          <button className="dark-button" type="submit">Login</button>
          <p className="signup">Don't have an account? <a href="/login">Sign up</a></p>
        </form>
      </main>
      <Footer />
    </div>
  );
}