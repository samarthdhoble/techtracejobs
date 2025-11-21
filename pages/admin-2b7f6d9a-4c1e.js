// pages/admin-2b7f6d9a-4c1e.js
// Modern, clean admin dashboard (full file)

import { useEffect, useState } from "react";

function formatDateForInput(d) {
  if (!d) return "";
  const dt = new Date(d);
  const y = dt.getFullYear();
  const m = String(dt.getMonth() + 1).padStart(2, "0");
  const day = String(dt.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export default function AdminPage() {
  const [password, setPassword] = useState("");
  const [loggedIn, setLoggedIn] = useState(false);
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const emptyForm = {
    title: "", company: "", type: "",
    apply_link: "", apply_by: "",
    eligibility: "", location: "",
    description: "", tags: ""
  };
  const [form, setForm] = useState(emptyForm);

  const [jobs, setJobs] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [saving, setSaving] = useState(false);

  // NEW modern classes
  const inputClass = "modern-input";
  const textareaClass = "modern-textarea";
  const primaryBtnClass = "modern-btn modern-btn-primary";
  const ghostBtnClass = "modern-btn modern-btn-ghost";

  useEffect(() => {
    if (loggedIn) loadJobs();
  }, [loggedIn]);

  async function doLogin(e) {
    e.preventDefault();
    setMsg("");
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (data.success) {
        setLoggedIn(true);
        setMsg("Logged in.");
      } else setMsg(data.error || "Login failed");
    } catch (err) {
      setMsg("Network error");
    }
  }

  async function loadJobs() {
    setLoading(true);
    setMsg("");
    try {
      const res = await fetch("/api/jobs");
      const data = await res.json();
      if (data.success) setJobs(data.data || []);
      else setMsg("Failed to load jobs");
    } catch (err) {
      setMsg("Network error");
    }
    setLoading(false);
  }

  async function createJob(e) {
    e.preventDefault();
    if (!form.title || !form.apply_link) {
      setMsg("Title and Apply link required");
      return;
    }
    setSaving(true);
    setMsg("");
    try {
      const payload = {
        ...form,
        tags: form.tags ? form.tags.split(",").map(t => t.trim()).filter(Boolean) : []
      };
      const res = await fetch("/api/admin/jobs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (data.success) {
        setMsg("Job created");
        setForm(emptyForm);
        loadJobs();
      } else setMsg(data.error || "Create failed");
    } catch {
      setMsg("Network error");
    }
    setSaving(false);
  }

  function startEdit(job) {
    setEditingId(job._id);
    setForm({
      title: job.title || "",
      company: job.company || "",
      type: job.type || "",
      apply_link: job.apply_link || "",
      apply_by: job.apply_by ? formatDateForInput(job.apply_by) : "",
      eligibility: job.eligibility || "",
      location: job.location || "",
      description: job.description || "",
      tags: job.tags ? job.tags.join(", ") : "",
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

    function cancelEdit() {
    // clear edit state and reset form
    setEditingId(null);
    setForm(emptyForm);
    setMsg(""); // optional: clear any temporary messages
  }


  async function saveEdit(e) {
    e.preventDefault();
    if (!editingId) return;

    setSaving(true);
    setMsg("");
    try {
      const updates = {
        ...form,
        tags: form.tags ? form.tags.split(",").map(t => t.trim()).filter(Boolean) : []
      };

      const res = await fetch("/api/admin/jobs", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: editingId, ...updates })
      });

      const data = await res.json();
      if (data.success) {
        setMsg("Job updated");
        setEditingId(null);
        setForm(emptyForm);
        loadJobs();
      } else setMsg(data.error || "Update failed");

    } catch {
      setMsg("Network error");
    }
    setSaving(false);
  }

  async function deleteJob(id) {
    if (!confirm("Delete job? This cannot be undone.")) return;
    try {
      const res = await fetch(`/api/admin/jobs?id=${id}`, { method: "DELETE" });
      const data = await res.json();
      if (data.success) {
        setMsg("Job deleted");
        loadJobs();
      } else setMsg(data.error || "Delete failed");
    } catch {
      setMsg("Network error");
    }
  }

  return (
    <div className="min-h-screen" style={{ background: "#f5f7fa" }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "28px 20px" }}>

        {/* Header */}
        <div style={{
          display: "flex", justifyContent: "space-between",
          alignItems: "center", marginBottom: 32
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <img src="/logo.jpg" alt="logo"
                 style={{ height: 48, borderRadius: 8 }} />
            <div>
              <div style={{ fontSize: 20, fontWeight: 800 }}>
                TechTrace <span style={{ color: "#5568f0" }}>Admin</span>
              </div>
              <div style={{ fontSize: 13, color: "#6b7280" }}>
                Manage your postings effortlessly
              </div>
            </div>
          </div>

          <div style={{ display: "flex", gap: 10 }}>
            <button className={ghostBtnClass}
                    onClick={() => navigator.clipboard.writeText(window.location.href)}>
              Copy admin URL
            </button>
            <button className={primaryBtnClass}
                    onClick={() => window.open("/", "_blank")}>
              Open site
            </button>
          </div>
        </div>

        {/* Two Column Layout */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "1fr 360px",
          gap: 24
        }}>

          {/* LEFT: Login or Job Form */}
          <div>
            <div style={{
              background: "#fff",
              border: "1px solid #e9edf3",
              boxShadow: "0 8px 20px rgba(18,28,46,0.05)",
              borderRadius: 12,
              padding: 22
            }}>
              {!loggedIn ? (
                <>
                  <h3 style={{ margin: 0, fontSize: 17, fontWeight: 700 }}>
                    Admin Login
                  </h3>
                  <p style={{ color: "#6b7280", marginTop: 6 }}>
                    Enter password to continue.
                  </p>

                  <form onSubmit={doLogin}
                        style={{ marginTop: 16, display: "grid", gap: 12 }}>
                    <input
                      className={inputClass}
                      type="password"
                      placeholder="Password"
                      value={password}
                      onChange={e => setPassword(e.target.value)}
                    />

                    <div style={{ display: "flex", gap: 10 }}>
                      <button type="submit" className={primaryBtnClass}>
                        Login
                      </button>
                      <button type="button" className={ghostBtnClass}
                              onClick={() => setPassword("")}>
                        Clear
                      </button>
                      <div style={{
                        marginLeft: "auto", fontSize: 13,
                        alignSelf: "center", color: "#ef4444"
                      }}>{msg}</div>
                    </div>
                  </form>
                </>
              ) : (
                <>
                  <h3 style={{ margin: 0, fontSize: 17, fontWeight: 700 }}>
                    {editingId ? "Edit Job" : "Create New Job"}
                  </h3>

                  <form onSubmit={editingId ? saveEdit : createJob}
                        style={{
                          marginTop: 18,
                          display: "grid",
                          gridTemplateColumns: "repeat(2, 1fr)",
                          gap: 14
                        }}>

                    <input className={inputClass} placeholder="Title"
                           value={form.title}
                           onChange={e => setForm({ ...form, title: e.target.value })} />

                    <input className={inputClass} placeholder="Company"
                           value={form.company}
                           onChange={e => setForm({ ...form, company: e.target.value })} />

                    <input className={inputClass} placeholder="Type"
                           value={form.type}
                           onChange={e => setForm({ ...form, type: e.target.value })} />

                    <input className={inputClass} placeholder="Apply link"
                           value={form.apply_link}
                           onChange={e => setForm({ ...form, apply_link: e.target.value })} />

                    <input className={inputClass} type="date"
                           value={form.apply_by}
                           onChange={e => setForm({ ...form, apply_by: e.target.value })} />

                    <input className={inputClass} placeholder="Location"
                           value={form.location}
                           onChange={e => setForm({ ...form, location: e.target.value })} />

                    <input className={inputClass}
                           style={{ gridColumn: "1 / -1" }}
                           placeholder="Eligibility"
                           value={form.eligibility}
                           onChange={e => setForm({ ...form, eligibility: e.target.value })} />

                    <input className={inputClass}
                           style={{ gridColumn: "1 / -1" }}
                           placeholder="Tags (comma separated)"
                           value={form.tags}
                           onChange={e => setForm({ ...form, tags: e.target.value })} />

                    <textarea
                      className={textareaClass}
                      style={{ gridColumn: "1 / -1" }}
                      placeholder="Job description"
                      rows={5}
                      value={form.description}
                      onChange={e => setForm({ ...form, description: e.target.value })}
                    />

                    <div style={{
                      gridColumn: "1 / -1",
                      display: "flex",
                      gap: 10,
                      marginTop: 10
                    }}>
                      <button type="submit"
                              className={primaryBtnClass}
                              disabled={saving}>
                        {editingId ? "Save changes" : "Create job"}
                      </button>

                      {editingId && (
                        <button type="button"
                                onClick={cancelEdit}
                                className={ghostBtnClass}>
                          Cancel
                        </button>
                      )}

                      <div style={{
                        marginLeft: "auto",
                        fontSize: 13,
                        alignSelf: "center",
                        color: "#16a34a"
                      }}>{msg}</div>
                    </div>
                  </form>
                </>
              )}
            </div>
          </div>

          {/* RIGHT: Job List */}
          <div>
            <div style={{
              background: "#fff",
              border: "1px solid #e9edf3",
              borderRadius: 12,
              padding: 18,
              maxHeight: "65vh",
              overflowY: "auto",
              boxShadow: "0 6px 18px rgba(18,28,46,0.04)"
            }}>
              <h3 style={{ margin: 0, marginBottom: 10, fontSize: 16, fontWeight: 700 }}>
                Existing Jobs
              </h3>

              {loading && <div style={{ color: "#6b7280" }}>Loading…</div>}
              {!loading && jobs.length === 0 && (
                <div style={{ color: "#6b7280" }}>No jobs yet.</div>
              )}

              <div style={{ display: "grid", gap: 12 }}>
                {jobs.map(j => (
                  <div key={j._id} style={{
                    border: "1px solid #e5e7eb",
                    borderRadius: 10,
                    padding: 12,
                    background: "#fff"
                  }}>
                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                      <div>
                        <div style={{ fontWeight: 700 }}>{j.title}</div>
                        <div style={{ fontSize: 13, color: "#6b7280", marginTop: 4 }}>
                          {j.company || "—"} • {j.type || "—"}
                        </div>
                        <div style={{ fontSize: 13, color: "#6b7280", marginTop: 4 }}>
                          {j.location || "Remote"}
                          {j.apply_by ? ` • Apply by ${new Date(j.apply_by).toLocaleDateString()}` : ""}
                        </div>
                      </div>
                      <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                        <button
                          className={ghostBtnClass}
                          onClick={() => startEdit(j)}
                        >
                          Edit
                        </button>
                        <button
                          style={{
                            background: "#ef4444",
                            color: "#fff",
                            border: "none"
                          }}
                          className="modern-btn small-btn"
                          onClick={() => deleteJob(j._id)}
                        >
                          Delete
                        </button>
                      </div>
                    </div>

                  </div>
                ))}
              </div>

            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
