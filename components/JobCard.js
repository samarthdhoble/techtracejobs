// components/JobCard.js
// Clean neomorphic job card without logo

export default function JobCard({ job }) {
  const applyBy = job.apply_by ? new Date(job.apply_by).toLocaleDateString() : null;
  const isExpired = job.expired || (job.apply_by && new Date(job.apply_by) < new Date());

  return (
    <article className="job-card fade-in-up">
      {/* Top section */}
      <div className="flex items-start justify-between gap-4">
        
        {/* Left content */}
        <div style={{flex: 1}}>
          <div className="job-title" style={{ fontSize: 16 }}>{job.title}</div>

          <div className="job-sub" style={{ marginTop: 6 }}>
            {job.company || "—"} 
            <span style={{ color: "rgba(99,102,241,0.6)" }}> • </span>
            {job.type || "Any"}
          </div>

          {job.description && (
            <p className="job-desc" style={{ marginTop: 10, lineHeight: "1.45" }}>
              {job.description}
            </p>
          )}

          {/* Tags */}
          <div className="mt-3 flex flex-wrap gap-2">
            {job.tags && job.tags.length > 0 && (
              job.tags.slice(0, 6).map(t => (
                <span key={t} className="tag">
                  #{t}
                </span>
              ))
            )}
          </div>
        </div>

        {/* Right meta section */}
        <div className="flex flex-col items-end gap-3">
          {applyBy && (
            <div 
              className={`job-badge ${
                isExpired 
                  ? "bg-red-100 text-red-700" 
                  : "bg-yellow-50 text-yellow-800"
              }`}
            >
              {isExpired ? "Expired" : `Apply by ${applyBy}`}
            </div>
          )}

          <div className="muted" style={{ fontSize: 12 }}>
            {job.location || "Remote"}
          </div>
        </div>
      </div>

      {/* Bottom row */}
      <div className="mt-4 flex items-center justify-between">
        <div className="muted" style={{ fontSize: 13 }}>
          Posted: {new Date(job.posted_at || Date.now()).toLocaleDateString()}
        </div>

        <div className="flex items-center gap-3">
          <a
            href={job.apply_link}
            target="_blank"
            rel="noreferrer"
            className="apply-link"
          >
            Apply
          </a>

          <button
            className="neo-inset"
            style={{ padding: "6px 8px", fontSize: 12 , marginLeft: 10}}
            onClick={() => navigator.clipboard.writeText(job.apply_link)}
          >
            Copy link
          </button>
        </div>
      </div>
    </article>
  );
}
