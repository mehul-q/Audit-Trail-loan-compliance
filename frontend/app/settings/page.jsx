"use client";

import { useState } from "react";
import Navbar from "../../components/navbar";

function WorkspaceSidebar() {
  return (
    <aside className="workspace-sidebar">
      <div>
        <div className="workspace-label">Workspace</div>
        <nav className="side-nav">
          <a href="/dashboard"><span className="side-icon">A</span><span>Applicants</span></a>
          <a href="/dashboard"><span className="side-icon">R</span><span>Reports</span></a>
          <a href="/dashboard"><span className="side-icon">V</span><span>Verify Integrity</span></a>
          <a className="active" href="/settings"><span className="side-icon">S</span><span>Settings</span></a>
        </nav>
      </div>
    </aside>
  );
}

export default function Settings() {
  const [saved, setSaved] = useState(false);

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="workspace">
        <WorkspaceSidebar />
        <main className="workspace-content">
          <div className="page-heading">
            <div><h1>Settings</h1><p>Manage your profile and audit preferences.</p></div>
          </div>
          <div className="settings-grid">
            <section className="settings-card">
              <h2>Profile</h2>
              <label>Name</label>
              <input defaultValue="Alex Morgan" />
              <label>Email</label>
              <input type="email" defaultValue="alex@example.com" />
              <label>Role</label>
              <input defaultValue="Loan Officer" />
            </section>
            <section className="settings-card">
              <h2>Rule Thresholds</h2>
              <label>Minimum annual income</label>
              <input defaultValue="$35,000" />
              <label>Minimum credit score</label>
              <input defaultValue="680" />
              <label>Maximum loan amount</label>
              <input defaultValue="$50,000" />
            </section>
            <section className="settings-card">
              <h2>Keys</h2>
              <label>OpenAI key</label>
              <input type="password" defaultValue="*************" />
            </section>
            <section className="settings-card">
              <h2>Notification preferences</h2>
              <label className="checkbox-row"><input type="checkbox" defaultChecked /> Email me when a decision is logged</label>
              <label className="checkbox-row"><input type="checkbox" defaultChecked /> Alert me when verification fails</label>
              <label className="checkbox-row"><input type="checkbox" /> Send a weekly audit summary</label>
            </section>
          </div>
          <div className="settings-save">
            <button className="dark-button" onClick={() => setSaved(true)}>{saved ? "Saved" : "Save Changes"}</button>
          </div>
        </main>
      </div>
    </div>
  );
}
