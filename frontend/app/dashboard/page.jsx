"use client";

import { useState } from "react";
import Navbar from "../../components/navbar";

const applicants = [
  { name: "Jordan Lee", loan: "$24,000", decision: "Approved", date: "Dec 12, 2026", income: "$72,000", score: "742" },
  { name: "Casey Morgan", loan: "$18,500", decision: "Manual Review", date: "Dec 11, 2026", income: "$68,000", score: "701" },
  { name: "Riley Chen", loan: "$42,000", decision: "Rejected", date: "Dec 10, 2026", income: "$54,000", score: "615" },
  { name: "Taylor Patel", loan: "$12,000", decision: "Approved", date: "Dec 09, 2026", income: "$81,500", score: "758" },
  { name: "Alex Rivera", loan: "$36,000", decision: "Manual Review", date: "Dec 08, 2026", income: "$63,000", score: "694" },
  { name: "Jamie Brooks", loan: "$27,500", decision: "Rejected", date: "Dec 07, 2026", income: "$49,000", score: "602" },
];

function WorkspaceSidebar({ active, setActive }) {
  return (
    <aside className="workspace-sidebar">
      <div>
        <div className="workspace-label">Workspace</div>
        <nav className="side-nav" aria-label="Workspace">
          <a className={active === "applicants" ? "active" : ""} href="#applicants" onClick={() => setActive("applicants")}>
            <span className="side-icon">A</span><span>Applicants</span>
          </a>
          <a className={active === "reports" ? "active" : ""} href="#reports" onClick={() => setActive("reports")}>
            <span className="side-icon">R</span><span>Reports</span>
          </a>
          <a className={active === "integrity" ? "active" : ""} href="#integrity" onClick={() => setActive("integrity")}>
            <span className="side-icon">V</span><span>Verify Integrity</span>
          </a>
          <a className={active === "settings" ? "active" : ""} href="/settings">
            <span className="side-icon">S</span><span>Settings</span>
          </a>
        </nav>
      </div>
      <div />
    </aside>
  );
}

function Applicants({ onOpen, query, setQuery, status, setStatus }) {
  const filtered = applicants.filter((applicant) => {
    const matchesQuery = applicant.name.toLowerCase().includes(query.toLowerCase());
    const matchesStatus = status === "All statuses" || applicant.decision === status;
    return matchesQuery && matchesStatus;
  });

  return (
    <>
      <div className="page-heading">
        <div>
          <h1>Applicants</h1>
          <p>Review decisions and open an applicant's audit trail.</p>
        </div>
        <div className="heading-actions">
          <button className="outline-button" onClick={() => window.print()}>Export PDF</button>
          <button className="outline-button" onClick={() => {
            const csv = ["Name,Loan Amount,Decision,Date", ...filtered.map(a => `${a.name},${a.loan},${a.decision},${a.date}`)].join("\n");
            const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
            const link = document.createElement("a");
            link.href = url;
            link.download = "applicants.csv";
            link.click();
            URL.revokeObjectURL(url);
          }}>Export CSV</button>
        </div>
      </div>
      <section className="panel">
        <div className="table-toolbar">
          <input className="search-input" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search applicants" />
          <select className="status-select" value={status} onChange={(event) => setStatus(event.target.value)}>
            <option>All statuses</option>
            <option>Approved</option>
            <option>Manual Review</option>
            <option>Rejected</option>
          </select>
        </div>
        <table className="applicant-table">
          <thead>
            <tr><th>Name</th><th>Loan Amount</th><th>Decision</th><th>Date</th></tr>
          </thead>
          <tbody>
            {filtered.map((applicant) => (
              <tr key={applicant.name} onClick={() => onOpen(applicant)}>
                <td>{applicant.name}</td>
                <td>{applicant.loan}</td>
                <td><span className={`decision ${applicant.decision === "Approved" ? "approved" : applicant.decision === "Rejected" ? "rejected" : "review"}`}>{applicant.decision}</span></td>
                <td>{applicant.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="table-footer">
          <span>Showing {filtered.length} applicants</span>
          <span />
        </div>
      </section>
    </>
  );
}

function ApplicantDetail({ applicant, onBack, failure = false }) {
  const timeline = [
    { time: "Dec 12, 2026\n09:30:00", title: "Application received", detail: "Application ID  APL-2026-1042", status: "Verified" },
    { time: "Dec 12, 2026\n09:30:01", title: "Deterministic rules evaluated", detail: `Input: Annual income ${applicant.income} · Credit score ${applicant.score} · Requested ${applicant.loan}`, status: "Verified" },
    { time: "Dec 12, 2026\n09:30:02", title: "AI rationale recorded", detail: "Input: Rule outcomes and application summary\nOutput: Rationale added to the audit trail", status: failure ? "Failed" : "Verified", failed: failure },
    { time: "Dec 12, 2026\n09:30:03", title: "Decision signed and logged", detail: "Input: Rule outcomes and recorded rationale\nOutput: Approved · Signed audit entry saved", status: failure ? "Not checked" : "Verified", failed: failure },
  ];

  return (
    <>
      <div className="page-heading">
        <div><h1>Applicant Detail</h1><p>Audit trail for {applicant.name}</p></div>
        <button className="outline-button" onClick={onBack}>Back to Applicants</button>
      </div>
      <div className="detail-grid">
        <section className="panel">
          <div className="summary-grid">
            <div className="summary-cell"><label>Name</label><strong>{applicant.name}</strong></div>
            <div className="summary-cell"><label>Annual income</label><strong>{applicant.income}</strong></div>
            <div className="summary-cell"><label>Credit score</label><strong>{applicant.score}</strong></div>
          </div>
          <h2 className="section-title">Audit Timeline</h2>
          <div className="timeline">
            {timeline.map((item, index) => (
              <div className="timeline-item" key={item.title}>
                <div className="timeline-time">{item.time.split("\n").map((line, i) => <span key={i}>{line}<br /></span>)}</div>
                <div className="timeline-line"><span className="timeline-dot" /></div>
                <div className="timeline-body">
                  <h3>{index + 1}. {item.title}</h3>
                  <p>{item.detail}</p>
                </div>
                <div className={`timeline-status ${item.failed ? "failed" : ""}`}>{item.status}</div>
              </div>
            ))}
          </div>
        </section>
        <div>
          <section className="panel integrity-card">
            <h2>Verify Integrity Result</h2>
            {failure ? (
              <div className="integrity-fail"><strong>TAMPERED</strong><span>Entry #3 failed verification</span></div>
            ) : (
              <div className="integrity-pass"><strong>PASS — Valid</strong><span>Audit chain intact</span></div>
            )}
            <button className="dark-button" onClick={() => onBack()}>Back to Applicant</button>
          </section>
        </div>
      </div>
    </>
  );
}

function Integrity({ applicant, onOpen }) {
  return (
    <>
      <div className="page-heading">
        <div><h1>Verify Integrity</h1><p>Check a hash-chained audit trail for tampering.</p></div>
        <button className="outline-button" onClick={() => onOpen(applicant, true)}>Run Example Verification</button>
      </div>
      <section className="panel" style={{ maxWidth: 620, padding: 18 }}>
        <div className="integrity-pass"><strong>Valid audit chain</strong><span>Example results for the saved audit trail.</span></div>
      </section>
    </>
  );
}

export default function Dashboard() {
  const [active, setActive] = useState("applicants");
  const [selected, setSelected] = useState(null);
  const [failure, setFailure] = useState(false);
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("All statuses");

  const openApplicant = (applicant, tampered = false) => {
    setSelected(applicant);
    setFailure(tampered);
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <div className="workspace">
        <WorkspaceSidebar active={selected ? "applicants" : active} setActive={(value) => { setSelected(null); setActive(value); }} />
        <main className="workspace-content">
          {selected ? (
            <ApplicantDetail applicant={selected} failure={failure} onBack={() => setSelected(null)} />
          ) : active === "integrity" ? (
            <Integrity applicant={applicantPreview} onOpen={openApplicant} />
          ) : (
            <Applicants onOpen={openApplicant} query={query} setQuery={setQuery} status={status} setStatus={setStatus} />
          )}
        </main>
      </div>
    </div>
  );
}

const applicantPreview = applicants[0];