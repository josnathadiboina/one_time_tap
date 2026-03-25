import React from 'react';
import { Btn, Avatar, Badge, COMPANY_COLORS } from './SharedUI';

export default function Tracker({ applications, user, setPage }: any) {
  if (!user) return (
    <div style={{ minHeight: "80vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 20, padding: "80px 24px" }}>
      <div style={{ fontSize: 48 }}>🔒</div>
      <h2 style={{ fontFamily: "var(--font-display)", fontSize: 26, fontWeight: 800 }}>Sign in to track applications</h2>
      <Btn onClick={() => setPage("auth")}>Sign In</Btn>
    </div>
  );

  const statusOrder: any = { hired: 0, shortlisted: 1, reviewed: 2, pending: 3, rejected: 4 };
  const sorted = [...applications].sort((a, b) => (statusOrder[a.status] ?? 5) - (statusOrder[b.status] ?? 5));

  return (
    <div style={{ maxWidth: 1000, margin: "0 auto", padding: "96px 24px 60px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 32 }}>
        <div>
          <h1 style={{ fontFamily: "var(--font-display)", fontSize: 32, fontWeight: 800, letterSpacing: "-0.02em" }}>My Applications</h1>
          <p style={{ color: "var(--muted)", marginTop: 6 }}>{applications.length} applications tracked</p>
        </div>
        <Btn onClick={() => setPage("jobs")} style={{ padding: "10px 20px" }}>+ Apply to more jobs</Btn>
      </div>
      {applications.length === 0 ? (
        <div style={{ textAlign: "center", padding: "80px 24px" }}><div style={{ fontSize: 56, marginBottom: 16 }}>📭</div><h3 style={{ fontFamily: "var(--font-display)", fontSize: 22, fontWeight: 700, marginBottom: 8 }}>No applications yet</h3><p style={{ color: "var(--muted)", marginBottom: 24 }}>Start applying to jobs with one tap.</p><Btn onClick={() => setPage("jobs")}>Browse Jobs</Btn></div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {sorted.map((app: any, i: number) => (
            <div key={app.id} style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "var(--r)", padding: "20px 24px", display: "grid", gridTemplateColumns: "auto 1fr auto auto", alignItems: "center", gap: 20, animation: `fadeUp 0.4s ease ${i * 0.06}s both` }}>
              <Avatar name={app.company} size={44} color={COMPANY_COLORS[app.company] || "var(--accent)"} />
              <div><div style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 16, marginBottom: 3 }}>{app.job_title}</div><div style={{ color: "var(--muted)", fontSize: 13 }}>{app.company} · Applied {new Date(app.applied_at).toLocaleDateString()}</div></div>
              <div style={{ textAlign: "center" }}>{app.match_score && (<><div style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 22, color: app.match_score >= 70 ? "var(--green)" : "var(--amber)" }}>{app.match_score}%</div><div style={{ color: "var(--muted)", fontSize: 11 }}>match</div></>)}</div>
              <Badge variant={app.status}>{app.status}</Badge>
            </div>
          ))}
        </div>
      )}
      {applications.length > 0 && (
        <div style={{ marginTop: 32, background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "var(--r)", padding: 24 }}>
          <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 16, marginBottom: 20 }}>Pipeline Summary</h3>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(5, 1fr)", gap: 12 }}>
            {["pending", "reviewed", "shortlisted", "hired", "rejected"].map(s => {
              const count = applications.filter((a: any) => a.status === s).length;
              return (<div key={s} style={{ textAlign: "center", padding: 16, background: "var(--surface2)", borderRadius: "var(--r2)" }}><div style={{ fontFamily: "var(--font-display)", fontSize: 28, fontWeight: 800 }}>{count}</div><div style={{ marginTop: 4 }}><Badge variant={s}>{s}</Badge></div></div>);
            })}
          </div>
        </div>
      )}
    </div>
  );
}
