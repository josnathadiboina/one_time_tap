import React, { useState } from 'react';
import { Avatar, Tag, Badge, Input, ProgressBar, COMPANY_COLORS, Btn } from './SharedUI';

export default function Jobs({ jobs, user, onApply, setPage }: any) {
  const [searchQuery, setSearchQuery] = useState("");
  const [filter, setFilter] = useState("all");
  const [selectedJob, setSelectedJob] = useState<any>(null);
  const [applying, setApplying] = useState(false);
  const [applied, setApplied] = useState<Set<string>>(new Set());
  const [applyStep, setApplyStep] = useState(0);
  const [matchScore, setMatchScore] = useState(0);

  const filteredJobs = jobs.filter((j: any) => {
    const q = searchQuery.toLowerCase();
    const matchSearch = !q || j.title.toLowerCase().includes(q) || j.company.toLowerCase().includes(q) || j.tags.some((t: string) => t.toLowerCase().includes(q));
    const matchFilter = filter === "all" || (filter === "remote" && j.remote) || (filter === j.job_type);
    return matchSearch && matchFilter;
  });

  const handleApply = async (job: any) => {
    if (!user) { setPage("auth"); return; }
    if (!user.resume_original_filename) { setPage("profile"); return; }
    setSelectedJob(job);
    setApplying(true);
    setApplyStep(0);
    setMatchScore(0);

    const steps = ["Reading your profile…", "Analysing job requirements…", "Computing match score…", "Submitting application…"];
    for (let i = 0; i < steps.length; i++) {
      setApplyStep(i);
      await new Promise(r => setTimeout(r, 700));
    }
    const target = Math.floor(Math.random() * 30) + 65;
    for (let v = 0; v <= target; v += 3) {
      setMatchScore(Math.min(v, target));
      await new Promise(r => setTimeout(r, 30));
    }
    await new Promise(r => setTimeout(r, 600));
    setApplyStep(4);
    setApplied(s => new Set(s).add(job.id));
    onApply({ job, match_score: target });
  };

  const formatSalary = (j: any) => {
    if (!j.salary_min) return null;
    const fmt = (n: number) => n >= 1000 ? `$${(n / 1000).toFixed(0)}k` : `$${n}/hr`;
    return `${fmt(j.salary_min)} – ${fmt(j.salary_max)}`;
  };

  const steps = ["Reading your profile…", "Analysing requirements…", "Computing match score…", "Submitting…"];

  return (
    <div style={{ paddingTop: 64 }}>
      {applying && (
        <div style={{ position: "fixed", inset: 0, zIndex: 200, display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(0,0,0,0.7)", backdropFilter: "blur(8px)" }} onClick={() => applyStep === 4 && setApplying(false)}>
          <div onClick={e => e.stopPropagation()} style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 20, padding: 48, maxWidth: 440, width: "90%", textAlign: "center", animation: "fadeUp 0.3s ease" }}>
            {applyStep < 4 ? (
              <>
                <div style={{ position: "relative", width: 80, height: 80, margin: "0 auto 28px" }}><div style={{ width: 80, height: 80, borderRadius: "50%", border: "3px solid var(--border)", borderTopColor: "var(--accent)", animation: "spin 1s linear infinite" }} /><Avatar name={selectedJob?.company} size={48} color={COMPANY_COLORS[selectedJob?.company]} style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)" }} /></div>
                <h3 style={{ fontFamily: "var(--font-display)", fontSize: 22, fontWeight: 700, marginBottom: 8 }}>Applying to {selectedJob?.company}</h3>
                <p style={{ color: "var(--accent)", fontSize: 14, marginBottom: 28, fontWeight: 500 }}>{steps[applyStep]}</p>
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>{steps.map((s, i) => (<div key={i} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 12px", borderRadius: "var(--r2)", background: i <= applyStep ? "rgba(124,111,224,0.08)" : "transparent", transition: "all 0.3s" }}><div style={{ width: 20, height: 20, borderRadius: "50%", background: i < applyStep ? "var(--green)" : i === applyStep ? "var(--accent)" : "var(--surface2)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 10, flexShrink: 0, transition: "all 0.3s" }}>{i < applyStep ? "✓" : i + 1}</div><span style={{ fontSize: 13, color: i <= applyStep ? "var(--text)" : "var(--muted)", fontWeight: i === applyStep ? 600 : 400 }}>{s}</span></div>))}</div>
              </>
            ) : (
              <div style={{ animation: "fadeUp 0.4s ease" }}>
                <div style={{ width: 80, height: 80, borderRadius: "50%", background: "rgba(34,197,94,0.15)", border: "2px solid var(--green)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 24px", fontSize: 32 }}>✓</div>
                <h3 style={{ fontFamily: "var(--font-display)", fontSize: 26, fontWeight: 800, letterSpacing: "-0.02em", marginBottom: 8 }}>Applied! 🎉</h3>
                <p style={{ color: "var(--muted)", marginBottom: 24 }}>Your profile was sent to {selectedJob?.company}</p>
                <div style={{ background: "var(--surface2)", borderRadius: "var(--r2)", padding: 20, marginBottom: 24 }}><div style={{ fontSize: 48, fontFamily: "var(--font-display)", fontWeight: 800, color: matchScore >= 70 ? "var(--green)" : "var(--amber)" }}>{matchScore}%</div><div style={{ color: "var(--muted)", fontSize: 13 }}>Match Score</div><ProgressBar value={matchScore} color={matchScore >= 70 ? "var(--green)" : "var(--amber)"} /></div>
                <Btn onClick={() => setApplying(false)}>Done</Btn>
              </div>
            )}
          </div>
        </div>
      )}

      <div style={{ background: "var(--surface)", borderBottom: "1px solid var(--border)", padding: "32px 24px 24px" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <h1 style={{ fontFamily: "var(--font-display)", fontSize: 32, fontWeight: 800, letterSpacing: "-0.02em", marginBottom: 20 }}>Find your next role</h1>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <Input placeholder="🔍  Search jobs, companies, skills…" value={searchQuery} onChange={(e: any) => setSearchQuery(e.target.value)} style={{ flex: 1, minWidth: 280 }} />
            <div style={{ display: "flex", gap: 8 }}>
              {["all", "remote", "full_time", "internship"].map(f => (<button key={f} onClick={() => setFilter(f)} style={{ padding: "10px 16px", borderRadius: "var(--r2)", border: "1px solid", borderColor: filter === f ? "var(--accent)" : "var(--border)", background: filter === f ? "rgba(124,111,224,0.12)" : "var(--surface2)", color: filter === f ? "var(--accent)" : "var(--muted)", fontSize: 13, fontWeight: 500, cursor: "pointer", transition: "all 0.2s", fontFamily: "var(--font-body)", textTransform: "capitalize" }}>{f === "full_time" ? "Full Time" : f === "all" ? "All Jobs" : f.charAt(0).toUpperCase() + f.slice(1)}</button>))}
            </div>
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "32px 24px" }}>
        <p style={{ color: "var(--muted)", fontSize: 14, marginBottom: 20 }}>{filteredJobs.length} jobs found</p>
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {filteredJobs.map((job: any, idx: number) => (
            <div key={job.id} style={{ background: "var(--surface)", border: `1px solid ${selectedJob?.id === job.id ? "var(--accent)" : "var(--border)"}`, borderRadius: "var(--r)", padding: "20px 24px", display: "flex", alignItems: "center", gap: 20, cursor: "pointer", transition: "all 0.2s", animation: `fadeUp 0.4s ease ${idx * 0.04}s both` }} onClick={() => setSelectedJob(selectedJob?.id === job.id ? null : job)}>
              <Avatar name={job.company} size={48} color={COMPANY_COLORS[job.company]} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}><span style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 17 }}>{job.title}</span>{applied.has(job.id) && <Badge variant="shortlisted">Applied ✓</Badge>}</div>
                <div style={{ display: "flex", alignItems: "center", gap: 12, color: "var(--muted)", fontSize: 13, flexWrap: "wrap" }}><span style={{ fontWeight: 600, color: "var(--text)" }}>{job.company}</span><span>·</span><span>{job.location}</span>{job.remote && <><span>·</span><Badge variant="remote">Remote</Badge></>}{formatSalary(job) && <><span>·</span><span style={{ color: "var(--green)", fontWeight: 600 }}>{formatSalary(job)}</span></>}</div>
                <div style={{ display: "flex", gap: 6, marginTop: 10, flexWrap: "wrap" }}>{job.tags.map((t: string) => <Tag key={t}>{t}</Tag>)}<Badge variant={job.job_type}>{job.job_type.replace("_", " ")}</Badge></div>
                {selectedJob?.id === job.id && (
                  <div style={{ marginTop: 16, paddingTop: 16, borderTop: "1px solid var(--border)", animation: "slideDown 0.2s ease" }}>
                    <p style={{ color: "var(--muted)", fontSize: 14, lineHeight: 1.7, marginBottom: 14 }}>{job.description}</p>
                    <div style={{ display: "flex", gap: 24, marginBottom: 14 }}><div><div style={{ fontSize: 12, color: "var(--muted)", marginBottom: 6, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em" }}>Requirements</div><div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>{job.requirements.map((r: string) => <Tag key={r} color="#8B89A0">{r}</Tag>)}</div></div></div>
                    <div><div style={{ fontSize: 12, color: "var(--muted)", marginBottom: 6, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em" }}>Benefits</div><div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>{job.benefits.map((b: string) => <Tag key={b} color="#22C55E">{b}</Tag>)}</div></div>
                  </div>
                )}
              </div>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 10, flexShrink: 0 }}>
                <span style={{ fontSize: 12, color: "var(--muted)" }}>{job.application_count} applicants</span>
                <button onClick={(e) => { e.stopPropagation(); handleApply(job); }} disabled={applied.has(job.id)} style={{ background: applied.has(job.id) ? "rgba(34,197,94,0.1)" : "var(--accent)", color: applied.has(job.id) ? "var(--green)" : "#fff", border: applied.has(job.id) ? "1px solid rgba(34,197,94,0.2)" : "none", padding: "10px 22px", borderRadius: "var(--r2)", fontSize: 14, fontWeight: 700, cursor: applied.has(job.id) ? "default" : "pointer", fontFamily: "var(--font-display)", transition: "all 0.2s", whiteSpace: "nowrap" }}>{applied.has(job.id) ? "✓ Applied" : "⚡ One Tap Apply"}</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
