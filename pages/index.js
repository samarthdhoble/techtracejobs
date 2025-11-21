// pages/index.js
// Logo original upload path reference: /mnt/data/techtracejob logo.jpg
// The site uses /logo.jpg in public/ (recommended).

import { useEffect, useState } from "react";
import JobCard from "../components/JobCard";

export default function Home() {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");
  const [q, setQ] = useState("");

  useEffect(() => {
    setLoading(true);
    fetch("/api/jobs")
      .then(r => r.json())
      .then(data => {
        if (data?.success) setJobs(data.data || []);
        else setErr("Failed to load jobs");
      })
      .catch(() => setErr("Network error"))
      .finally(() => setLoading(false));
  }, []);

  const filtered = jobs.filter(j => {
    if (!q) return true;
    const s = q.toLowerCase();
    return (j.title||"").toLowerCase().includes(s) ||
           (j.company||"").toLowerCase().includes(s) ||
           (j.tags||[]).join(" ").toLowerCase().includes(s);
  });

  return (
    <div>
      <header className="site-header">
        <div className="site-container">
          <div className="site-hero">
            <div style={{display:"flex", alignItems:"center", gap:16}}>
              <img src="/logo.jpg" alt="TechTrace Jobs" className="logo-img" />
              <div>
                <div className="h1">TechTrace <span style={{color:"var(--accent)"}}>Jobs</span></div>
                <div className="lead">Neomorphic job board — soft UI, clear listings.</div>
              </div>
            </div>

            <div className="cta-wrap" style={{display:"flex", flexDirection:"column", alignItems:"flex-end", gap:8}}>
              <button className="btn btn-primary" onClick={()=>{ navigator.clipboard?.writeText(window.location.href); }}>
                Bookmark this page
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="site-container" style={{paddingTop: 24}}>
        {/* replace the single input with this wrapper */}
        <div className="search-wrapper" role="search" aria-label="Search jobs">
          <div className="search-icon" aria-hidden>
            {/* magnifier SVG — paste inline for crisp rendering */}
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden>
              <path d="M21 21l-4.35-4.35" stroke="#64748b" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
              <circle cx="11" cy="11" r="6" stroke="#64748b" strokeWidth="1.6" fill="none"/>
            </svg>
          </div>

          <input
            value={q}
            onChange={e => setQ(e.target.value)}
            placeholder="Search title, company or tags — try ‘react’ or ‘internship’"
            className="search-input"
          />
        </div>


        <section>
          {loading && <div className="muted">Loading jobs…</div>}
          {err && <div className="text-red-600">{err}</div>}

          {!loading && filtered.length === 0 && (
            <div className="neo p-6 text-center muted">No jobs found — try another search later.</div>
          )}

          <div className="job-grid mt-4">
            {filtered.map(job => <JobCard job={job} key={job._id} />)}
          </div>
        </section>

        <footer className="footer-muted" style={{textAlign:"center"}}>
          Built with ❤️ by TechTraceJobs 
        </footer>
      </main>
    </div>
  );
}
