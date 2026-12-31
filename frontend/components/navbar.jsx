export default function Navbar() {
  return (
    <header className="site-header">
      <a className="brand" href="/" aria-label="AuditTrail home">
        <span className="brand-mark" aria-hidden="true" />
        <span>AuditTrail</span>
      </a>
      <nav className="main-nav" aria-label="Main navigation">
        <a href="/">Home</a>
        <a href="/dashboard">Dashboard</a>
        <a href="/about">About</a>
        <a href="/login">Login</a>
        <span className="nav-avatar" aria-label="Account">JM</span>
      </nav>
    </header>
  );
}