import { useState, useMemo } from "react";

const JOBS = [
  { id: 1, title: "Frontend Developer", company: "Zoho Corporation", role: "Frontend", location: "Chennai", type: "Full-time", salary: "₹6–9 LPA", posted: "2 days ago", isNew: true, desc: "Build responsive UIs for our SaaS suite using React and TypeScript.", skills: ["React", "TypeScript", "CSS", "Figma"], requirements: ["1–3 yrs experience", "B.E/B.Tech in CS or related", "Portfolio of web projects"] },
  { id: 2, title: "Data Analyst Intern", company: "Freshworks", role: "Data", location: "Chennai", type: "Internship", salary: "₹15,000/mo", posted: "1 day ago", isNew: true, desc: "Support the analytics team with dashboards, SQL queries, and reporting.", skills: ["SQL", "Python", "Power BI", "Excel"], requirements: ["Final year students", "Statistics or CS background", "Immediate joiners"] },
  { id: 3, title: "Full Stack Engineer", company: "Infosys", role: "Full Stack", location: "Bangalore", type: "Full-time", salary: "₹8–12 LPA", posted: "5 days ago", isNew: false, desc: "Develop end-to-end features across Node.js backend and React frontend for enterprise clients.", skills: ["Node.js", "React", "MongoDB", "REST APIs"], requirements: ["2+ yrs full-stack", "Agile team experience", "Problem-solving skills"] },
  { id: 4, title: "Backend Developer", company: "TCS", role: "Backend", location: "Hyderabad", type: "Full-time", salary: "₹7–10 LPA", posted: "3 days ago", isNew: false, desc: "Design and maintain scalable microservices using Java and Spring Boot.", skills: ["Java", "Spring Boot", "PostgreSQL", "Kubernetes"], requirements: ["2–4 yrs backend exp", "Microservices knowledge", "CS/IT degree"] },
  { id: 5, title: "UI/UX Designer", company: "Swiggy", role: "Design", location: "Bangalore", type: "Full-time", salary: "₹7–11 LPA", posted: "Today", isNew: true, desc: "Own design from wireframe to pixel-perfect delivery for mobile and web.", skills: ["Figma", "Prototyping", "User Research", "Design Systems"], requirements: ["Portfolio required", "2+ yrs product design", "Mobile-first mindset"] },
  { id: 6, title: "DevOps Engineer", company: "Wipro", role: "DevOps", location: "Remote", type: "Full-time", salary: "₹9–14 LPA", posted: "4 days ago", isNew: false, desc: "Manage CI/CD pipelines, cloud infra on AWS, and container orchestration.", skills: ["AWS", "Docker", "Kubernetes", "Jenkins"], requirements: ["3+ yrs DevOps", "AWS certification preferred", "Linux proficiency"] },
  { id: 7, title: "React Native Developer", company: "Ola", role: "Frontend", location: "Mumbai", type: "Full-time", salary: "₹8–12 LPA", posted: "1 week ago", isNew: false, desc: "Build cross-platform mobile apps for millions of daily users.", skills: ["React Native", "JavaScript", "Redux", "REST APIs"], requirements: ["2+ yrs mobile dev", "Published apps preferred", "Performance tuning skills"] },
  { id: 8, title: "Machine Learning Intern", company: "Freshworks", role: "Data", location: "Remote", type: "Internship", salary: "₹20,000/mo", posted: "Today", isNew: true, desc: "Assist in training NLP models and improving recommendation systems.", skills: ["Python", "TensorFlow", "NLP", "Pandas"], requirements: ["M.Tech/M.Sc in CS or AI", "Research aptitude", "Hands-on ML projects"] },
];

const ROLES = ["", "Frontend", "Backend", "Full Stack", "Data", "Design", "DevOps"];
const LOCATIONS = ["", "Remote", "Chennai", "Bangalore", "Hyderabad", "Mumbai"];
const TYPES = ["", "Full-time", "Internship", "Part-time"];

const TAG = {
  role: { background: "#dbeafe", color: "#1e40af" },
  loc:  { background: "#dcfce7", color: "#166534" },
  type: { background: "#fef9c3", color: "#854d0e" },
  new:  { background: "#d1fae5", color: "#065f46" },
  skill:{ background: "#ede9fe", color: "#5b21b6" },
};

function Tag({ children, variant }) {
  return (
    <span style={{ fontSize: 11, padding: "3px 9px", borderRadius: 20, fontWeight: 600, ...TAG[variant] }}>
      {children}
    </span>
  );
}

export default function JobPortal() {
  const [query, setQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState("");
  const [locFilter, setLocFilter] = useState("");
  const [typeFilter, setTypeFilter] = useState("");
  const [tab, setTab] = useState("all");
  const [saved, setSaved] = useState(new Set());
  const [selectedJob, setSelectedJob] = useState(null);

  const toggleSave = (id, e) => {
    if (e) e.stopPropagation();
    setSaved(prev => {
      const n = new Set(prev);
      n.has(id) ? n.delete(id) : n.add(id);
      return n;
    });
  };

  const filtered = useMemo(() => JOBS.filter(j => {
    if (tab === "saved" && !saved.has(j.id)) return false;
    if (roleFilter && j.role !== roleFilter) return false;
    if (locFilter && j.location !== locFilter) return false;
    if (typeFilter && j.type !== typeFilter) return false;
    if (query && !`${j.title} ${j.company} ${j.skills.join(" ")}`.toLowerCase().includes(query.toLowerCase())) return false;
    return true;
  }), [query, roleFilter, locFilter, typeFilter, tab, saved]);

  const sel = { padding: "8px 10px", border: "1px solid #e2e8f0", borderRadius: 8, fontSize: 12, background: "#fff", color: "#334155", cursor: "pointer", outline: "none" };

  return (
    <div style={{ height: "100vh", display: "flex", flexDirection: "column", background: "#f1f5f9", fontFamily: "'Segoe UI',sans-serif", overflow: "hidden" }}>

      {/* HEADER */}
      <div style={{ background: "linear-gradient(135deg,#1e3a5f,#185FA5)", padding: "14px 24px", flexShrink: 0 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 10 }}>
          <div>
            <h1 style={{ margin: 0, fontSize: 20, fontWeight: 800, color: "#fff", letterSpacing: "-0.5px" }}>💼 JobPortal</h1>
            <p style={{ margin: "3px 0 0", fontSize: 11, color: "#93c5fd" }}>Explore openings — filter by role, location & type</p>
          </div>
          <div style={{ display: "flex", gap: 6 }}>
            {["all", "saved"].map(t => (
              <button key={t} onClick={() => { setTab(t); setSelectedJob(null); }}
                style={{ padding: "6px 14px", borderRadius: 20, border: "none", cursor: "pointer", fontSize: 12, fontWeight: 600, background: tab === t ? "#fff" : "rgba(255,255,255,0.15)", color: tab === t ? "#185FA5" : "#fff" }}>
                {t === "all" ? "All Jobs" : `⭐ Saved (${saved.size})`}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* FILTER BAR */}
      <div style={{ background: "#fff", borderBottom: "1px solid #e2e8f0", padding: "10px 24px", flexShrink: 0 }}>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <div style={{ flex: "1 1 200px", position: "relative" }}>
            <span style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", fontSize: 13, opacity: 0.4 }}>🔍</span>
            <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search jobs, skills, companies..."
              style={{ width: "100%", padding: "8px 10px 8px 30px", border: "1px solid #e2e8f0", borderRadius: 8, fontSize: 13, outline: "none", background: "#f8fafc", boxSizing: "border-box" }} />
          </div>
          <select value={roleFilter} onChange={e => setRoleFilter(e.target.value)} style={sel}>
            {ROLES.map(r => <option key={r} value={r}>{r || "All Roles"}</option>)}
          </select>
          <select value={locFilter} onChange={e => setLocFilter(e.target.value)} style={sel}>
            {LOCATIONS.map(l => <option key={l} value={l}>{l || "All Locations"}</option>)}
          </select>
          <select value={typeFilter} onChange={e => setTypeFilter(e.target.value)} style={sel}>
            {TYPES.map(t => <option key={t} value={t}>{t || "All Types"}</option>)}
          </select>
          <button onClick={() => { setQuery(""); setRoleFilter(""); setLocFilter(""); setTypeFilter(""); }}
            style={{ padding: "8px 12px", border: "1px solid #e2e8f0", borderRadius: 8, background: "#f8fafc", color: "#64748b", fontSize: 12, cursor: "pointer" }}>✕ Reset</button>
        </div>
        <p style={{ margin: "8px 0 0", fontSize: 12, color: "#94a3b8" }}>
          <span style={{ color: "#185FA5", fontWeight: 700 }}>{filtered.length}</span> job{filtered.length !== 1 ? "s" : ""} found
        </p>
      </div>

      {/* MAIN */}
      <div style={{ flex: 1, display: "grid", gridTemplateColumns: selectedJob ? "1fr 380px" : "1fr", overflow: "hidden" }}>

        {/* JOB LIST */}
        <div style={{ overflowY: "auto", padding: "16px 24px", display: "flex", flexDirection: "column", gap: 10 }}>
          {filtered.length === 0 ? (
            <div style={{ textAlign: "center", padding: "60px 20px", color: "#94a3b8" }}>
              <div style={{ fontSize: 40, marginBottom: 12 }}>🔍</div>
              <p style={{ fontSize: 15, fontWeight: 600, color: "#475569" }}>No jobs found</p>
              <p style={{ fontSize: 13 }}>Try adjusting your filters</p>
            </div>
          ) : filtered.map(job => (
            <div key={job.id} onClick={() => setSelectedJob(selectedJob?.id === job.id ? null : job)}
              style={{ background: "#fff", border: selectedJob?.id === job.id ? "2px solid #185FA5" : "1px solid #e2e8f0", borderRadius: 14, padding: "16px", cursor: "pointer", boxShadow: "0 1px 3px rgba(0,0,0,0.06)", transition: "all 0.15s" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 2 }}>
                    <span style={{ fontSize: 15, fontWeight: 700, color: "#0f172a" }}>{job.title}</span>
                    {job.isNew && <Tag variant="new">🟢 New</Tag>}
                  </div>
                  <p style={{ margin: "0 0 10px", fontSize: 12, color: "#64748b" }}>🏢 {job.company}</p>
                </div>
                <button onClick={e => toggleSave(job.id, e)}
                  style={{ background: saved.has(job.id) ? "#dbeafe" : "#f8fafc", border: "1px solid #e2e8f0", borderRadius: 8, padding: "5px 10px", fontSize: 14, cursor: "pointer", color: saved.has(job.id) ? "#185FA5" : "#94a3b8" }}>
                  {saved.has(job.id) ? "✦" : "☆"}
                </button>
              </div>
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 12 }}>
                <Tag variant="role">{job.role}</Tag>
                <Tag variant="loc">📍 {job.location}</Tag>
                <Tag variant="type">{job.type}</Tag>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: 14, fontWeight: 700, color: "#185FA5" }}>{job.salary}</span>
                <span style={{ fontSize: 11, color: "#94a3b8" }}>🕐 {job.posted}</span>
              </div>
            </div>
          ))}
        </div>

        {/* DETAIL PANEL */}
        {selectedJob && (
          <div style={{ overflowY: "auto", borderLeft: "1px solid #e2e8f0", background: "#fff", padding: "20px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 }}>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}>
                  <h2 style={{ margin: 0, fontSize: 18, fontWeight: 800, color: "#0f172a" }}>{selectedJob.title}</h2>
                  {selectedJob.isNew && <Tag variant="new">New</Tag>}
                </div>
                <p style={{ margin: 0, fontSize: 13, color: "#64748b" }}>🏢 {selectedJob.company} · 📍 {selectedJob.location}</p>
              </div>
              <button onClick={() => setSelectedJob(null)}
                style={{ background: "#f1f5f9", border: "none", borderRadius: 8, padding: "5px 10px", fontSize: 16, cursor: "pointer", color: "#64748b" }}>✕</button>
            </div>

            <div style={{ background: "#f8fafc", borderRadius: 10, padding: "12px 14px", marginBottom: 16, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              {[["💰 Salary", selectedJob.salary], ["⏰ Type", selectedJob.type], ["📍 Location", selectedJob.location], ["🕐 Posted", selectedJob.posted]].map(([label, val]) => (
                <div key={label}>
                  <p style={{ margin: 0, fontSize: 10, color: "#94a3b8", fontWeight: 700, textTransform: "uppercase" }}>{label}</p>
                  <p style={{ margin: "3px 0 0", fontSize: 13, fontWeight: 600, color: "#1e293b" }}>{val}</p>
                </div>
              ))}
            </div>

            <p style={{ margin: "0 0 6px", fontSize: 10, fontWeight: 700, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.5px" }}>Skills Required</p>
            <div style={{ display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 16 }}>
              {selectedJob.skills.map(s => <Tag key={s} variant="skill">{s}</Tag>)}
            </div>

            <p style={{ margin: "0 0 6px", fontSize: 10, fontWeight: 700, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.5px" }}>About the Role</p>
            <p style={{ margin: "0 0 16px", fontSize: 13, color: "#334155", lineHeight: 1.7 }}>{selectedJob.desc}</p>

            <p style={{ margin: "0 0 6px", fontSize: 10, fontWeight: 700, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.5px" }}>Requirements</p>
            <ul style={{ margin: "0 0 20px", paddingLeft: 16 }}>
              {selectedJob.requirements.map(r => (
                <li key={r} style={{ fontSize: 13, color: "#334155", lineHeight: 1.8 }}>{r}</li>
              ))}
            </ul>

            <div style={{ display: "flex", gap: 8 }}>
              <button onClick={() => alert(`Applied for ${selectedJob.title} at ${selectedJob.company}!`)}
                style={{ flex: 1, padding: "11px", background: "#185FA5", color: "#fff", border: "none", borderRadius: 10, fontSize: 14, fontWeight: 700, cursor: "pointer" }}>
                Apply Now →
              </button>
              <button onClick={e => toggleSave(selectedJob.id, e)}
                style={{ padding: "11px 14px", border: "1px solid #e2e8f0", borderRadius: 10, background: saved.has(selectedJob.id) ? "#dbeafe" : "#f8fafc", color: saved.has(selectedJob.id) ? "#185FA5" : "#64748b", fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
                {saved.has(selectedJob.id) ? "✦ Saved" : "☆ Save"}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}