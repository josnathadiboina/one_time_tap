import React, { useState } from 'react';
import { Btn, Input, Avatar, Badge, Tag, ProgressBar } from './SharedUI';

export default function RecruiterDashboard({ applications, user, setPage }: any) {
  const [search, setSearch] = useState("");
  const [vault, setVault] = useState<any>(null);
  const [statusFilter, setStatusFilter] = useState("all");

  if (!user) return (
    <div style={{ minHeight: "80vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 20, padding: "80px 24px" }}>
      <div style={{ fontSize: 48 }}>🔒</div><h2 style={{ fontFamily: "var(--font-display)", fontSize: 26, fontWeight: 800 }}>Recruiter access required</h2><Btn onClick={() => setPage("auth")}>Sign In</Btn>
    </div>
  );

  const filtered = applications.filter((a: any) => {
    const q = search.toLowerCase();
    const matchQ = !q || a.job_title?.toLowerCase().includes(q) || a.company?.toLowerCase().includes(q) || a.candidate_name?.toLowerCase().includes(q);
    const matchS = statusFilter === "all" || a.status === statusFilter;
    return matchQ && matchS;
  });

  return (
    <div style={{ maxWidth: 1100, margin: "0 auto", padding: "96px 24px 60px" }}>
      {vault && (
        <div style={{ position: "fixed", inset: 0, zIndex: 200, background: "rgba(0,0,0,0.8)", backdropFilter: "blur(8px)", display: "flex", alignItems: "center", justifyContent: "center" }} onClick={() => setVault(null)}>
          <div onClick={e => e.stopPropagation()} style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 20, padding: 40, maxWidth: 560, width: "90%", maxHeight: "85vh", overflowY: "auto", animation: "fadeUp 0.3s ease" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24 }}><div><div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 4 }}><span style={{ fontSize: 12, color: "var(--green)", fontWeight: 700, background: "rgba(34,197,94,0.1)", padding: "2px 10px", borderRadius: 10 }}>🔓 Vault Access</span></div><h2 style={{ fontFamily: "var(--font-display)", fontSize: 24, fontWeight: 800 }}>{vault.candidate_name}</h2><p style={{ color: "var(--muted)", fontSize: 14 }}>{vault.candidate_title} · {vault.candidate_email}</p></div><button onClick={() => setVault(null)} style={{ background: "var(--surface2)", border: "1px solid var(--border)", borderRadius: 8, padding: "6px 12px", color: "var(--muted)", cursor: "pointer", fontFamily: "var(--font-body)" }}>Close</button></div>
            <div style={{ background: "var(--surface2)", borderRadius: "var(--r2)", padding: 20, marginBottom: 20 }}><div style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}><span style={{ fontWeight: 600 }}>Trust Score</span><span style={{ fontFamily: "var(--font-display)", fontWeight: 800, color: "var(--green)", fontSize: 22 }}>{vault.trust_score}</span></div><ProgressBar value={vault.trust_score} color="var(--green)" /><div style={{ display: "flex", justifyContent: "space-between", marginTop: 16 }}><span style={{ color: "var(--muted)", fontSize: 13 }}>Match Score</span><span style={{ color: "var(--amber)", fontWeight: 700 }}>{vault.match_score}%</span></div></div>
            <div style={{ marginBottom: 20 }}><div style={{ fontSize: 12, color: "var(--muted)", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 10 }}>Skills</div><div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>{vault.skills.map((s: string) => <Tag key={s}>{s}</Tag>)}</div></div>
            {vault.summary && (<div style={{ marginBottom: 20 }}><div style={{ fontSize: 12, color: "var(--muted)", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: 8 }}>Summary</div><p style={{ fontSize: 14, lineHeight: 1.7, color: "var(--muted)" }}>{vault.summary}</p></div>)}
            <div style={{ display: "flex", gap: 10, marginTop: 24 }}><Btn variant="success" style={{ flex: 1, justifyContent: "center" }}>Shortlist ✓</Btn><Btn variant="secondary" style={{ flex: 1, justifyContent: "center" }}>Request Interview</Btn></div>
          </div>
        </div>
      )}

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 32 }}>
        <div><h1 style={{ fontFamily: "var(--font-display)", fontSize: 32, fontWeight: 800, letterSpacing: "-0.02em" }}>Recruiter Dashboard</h1><p style={{ color: "var(--muted)", marginTop: 6 }}>{applications.length} total applications across all jobs</p></div>
      </div>

      <div style={{ display: "flex", gap: 12, marginBottom: 24, flexWrap: "wrap" }}>
        <Input placeholder="Search by name, role, company…" value={search} onChange={(e: any) => setSearch(e.target.value)} icon="🔍" style={{ flex: 1, minWidth: 240 }} />
        <div style={{ display: "flex", gap: 8 }}>{["all", "pending", "reviewed", "shortlisted", "hired"].map(s => (<button key={s} onClick={() => setStatusFilter(s)} style={{ padding: "10px 14px", borderRadius: "var(--r2)", border: "1px solid", borderColor: statusFilter === s ? "var(--accent)" : "var(--border)", background: statusFilter === s ? "rgba(124,111,224,0.12)" : "var(--surface2)", color: statusFilter === s ? "var(--accent)" : "var(--muted)", fontSize: 12, fontWeight: 600, cursor: "pointer", textTransform: "capitalize", fontFamily: "var(--font-body)", transition: "all 0.2s" }}>{s}</button>))}</div>
      </div>

      {applications.length === 0 ? (
        <div style={{ textAlign: "center", padding: "80px 24px", color: "var(--muted)" }}><div style={{ fontSize: 48, marginBottom: 16 }}>📋</div><h3 style={{ fontFamily: "var(--font-display)", fontSize: 20, fontWeight: 700, color: "var(--text)", marginBottom: 8 }}>No applications yet</h3><p>Applications will appear here when candidates apply to your jobs.</p></div>
      ) : (
        <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "var(--r)", overflow: "hidden" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 120px 100px 100px 140px", gap: 0, padding: "12px 20px", background: "var(--surface2)", borderBottom: "1px solid var(--border)" }}>{["Candidate", "Applied", "Match", "Status", "Action"].map(h => (<div key={h} style={{ fontSize: 11, fontWeight: 700, color: "var(--muted)", textTransform: "uppercase", letterSpacing: "0.06em" }}>{h}</div>))}</div>
          {filtered.map((app: any, i: number) => (
            <div key={app.id} style={{ display: "grid", gridTemplateColumns: "1fr 120px 100px 100px 140px", padding: "16px 20px", borderBottom: i < filtered.length - 1 ? "1px solid var(--border)" : "none", alignItems: "center", transition: "background 0.15s", animation: `fadeUp 0.3s ease ${i * 0.04}s both` }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}><Avatar name={app.candidate_name} size={36} color="var(--accent)" /><div><div style={{ fontWeight: 600, fontSize: 14 }}>{app.candidate_name}</div><div style={{ color: "var(--muted)", fontSize: 12 }}>{app.candidate_email} · {app.job_title}</div></div></div>
              <div style={{ color: "var(--muted)", fontSize: 13 }}>{new Date(app.applied_at).toLocaleDateString()}</div>
              <div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 18, color: app.match_score >= 70 ? "var(--green)" : "var(--amber)" }}>{app.match_score}%</div>
              <div><Badge variant={app.status}>{app.status}</Badge></div>
              <button onClick={() => setVault(app)} style={{ background: "rgba(124,111,224,0.1)", border: "1px solid rgba(124,111,224,0.2)", borderRadius: "var(--r2)", padding: "7px 14px", color: "var(--accent)", fontSize: 12, fontWeight: 700, cursor: "pointer", fontFamily: "var(--font-body)", transition: "all 0.2s" }}>🔓 View Vault</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
