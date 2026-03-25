import React from 'react';
import { Avatar, Tag, COMPANY_COLORS } from './SharedUI';

export default function WelcomeScreen({ jobs, setPage }: any) {
  const stats = [
    { label: "Jobs Available", value: "2,400+" },
    { label: "Avg Apply Time", value: "1 tap" },
    { label: "Companies", value: "800+" },
    { label: "Hired This Month", value: "340" },
  ];
  const companies = ["Stripe", "Notion", "Vercel", "Linear", "Cohere", "Figma", "Duolingo", "Loom"];

  return (
    <div style={{ paddingTop: 64 }}>
      <section style={{ minHeight: "90vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: "80px 24px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none" }}>
          <div style={{ position: "absolute", top: "20%", left: "10%", width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle, rgba(124,111,224,0.12) 0%, transparent 70%)", filter: "blur(40px)" }} />
          <div style={{ position: "absolute", bottom: "10%", right: "5%", width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle, rgba(168,85,247,0.08) 0%, transparent 70%)", filter: "blur(40px)" }} />
          <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: 800, height: 800, borderRadius: "50%", background: "radial-gradient(circle, rgba(124,111,224,0.04) 0%, transparent 60%)" }} />
        </div>

        <div style={{ position: "relative", maxWidth: 780, animation: "fadeUp 0.7s ease" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(124,111,224,0.1)", border: "1px solid rgba(124,111,224,0.2)", borderRadius: 20, padding: "6px 16px", fontSize: 13, color: "var(--accent)", marginBottom: 32, fontWeight: 500 }}>
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--green)", animation: "pulse 2s infinite" }} />
            340 people hired this month
          </div>

          <h1 style={{ fontFamily: "var(--font-display)", fontSize: "clamp(48px, 8vw, 88px)", fontWeight: 800, lineHeight: 1.05, letterSpacing: "-0.03em", marginBottom: 24 }}>
            Apply to jobs<br />
            <span style={{ color: "var(--accent)", position: "relative" }}>
              in one tap.
              <svg style={{ position: "absolute", bottom: -8, left: 0, width: "100%", height: 8 }} viewBox="0 0 300 8" preserveAspectRatio="none">
                <path d="M0 6 Q75 0 150 4 Q225 8 300 2" stroke="var(--accent)" strokeWidth="2.5" fill="none" strokeLinecap="round" opacity="0.5" />
              </svg>
            </span>
          </h1>
          <p style={{ fontSize: "clamp(16px, 2.5vw, 20px)", color: "var(--muted)", marginBottom: 40, lineHeight: 1.6, maxWidth: 560, margin: "0 auto 40px" }}>
            Upload your resume once. Browse thousands of jobs. Apply instantly — no forms, no cover letters, no friction.
          </p>
          <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <button onClick={() => setPage("jobs")} style={{ background: "var(--accent)", color: "#fff", border: "none", padding: "14px 32px", borderRadius: "var(--r)", fontSize: 16, fontWeight: 700, fontFamily: "var(--font-display)", letterSpacing: "-0.01em", boxShadow: "0 0 40px rgba(124,111,224,0.4)", transition: "all 0.2s", animation: "glow 3s ease infinite" }}>Browse Jobs →</button>
            <button onClick={() => setPage("auth")} style={{ background: "transparent", color: "var(--text)", border: "1px solid var(--border2)", padding: "14px 32px", borderRadius: "var(--r)", fontSize: 16, fontWeight: 600, fontFamily: "var(--font-body)", transition: "all 0.2s" }}>Create Profile</button>
          </div>
        </div>

        <div style={{ position: "relative", marginTop: 80, width: "100%", maxWidth: 900, animation: "fadeUp 0.9s ease 0.2s both" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, opacity: 0.7 }}>
            {jobs.slice(0, 3).map((job: any, i: number) => (
              <div key={job.id} style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "var(--r)", padding: 20, textAlign: "left", animation: `float ${3 + i * 0.5}s ease-in-out infinite`, animationDelay: `${i * 0.3}s` }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
                  <Avatar name={job.company} size={32} color={COMPANY_COLORS[job.company]} />
                  <div>
                    <div style={{ fontSize: 11, color: "var(--muted)" }}>{job.company}</div>
                    <div style={{ fontSize: 13, fontWeight: 600 }}>{job.title}</div>
                  </div>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <Tag>{job.tags[0]}</Tag>
                  <span style={{ fontSize: 11, color: "var(--green)" }}>●  Apply</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)", background: "var(--surface)" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "48px 24px", display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 0 }}>
          {stats.map((s, i) => (
            <div key={i} style={{ textAlign: "center", borderRight: i < 3 ? "1px solid var(--border)" : "none", padding: "0 24px" }}>
              <div style={{ fontFamily: "var(--font-display)", fontSize: 42, fontWeight: 800, color: "var(--accent)", letterSpacing: "-0.03em" }}>{s.value}</div>
              <div style={{ color: "var(--muted)", fontSize: 14, marginTop: 4 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section style={{ maxWidth: 1200, margin: "0 auto", padding: "100px 24px" }}>
        <div style={{ textAlign: "center", marginBottom: 64 }}>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: 42, fontWeight: 800, letterSpacing: "-0.03em", marginBottom: 12 }}>How it works</h2>
          <p style={{ color: "var(--muted)", fontSize: 16, maxWidth: 400, margin: "0 auto" }}>Three steps between you and your next job offer.</p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 32 }}>
          {[
            { num: "01", title: "Upload your resume", desc: "One PDF or DOCX. Our AI extracts your skills, experience, and history automatically.", icon: "📄" },
            { num: "02", title: "Browse & discover", desc: "Search thousands of curated jobs. Filter by role, location, salary, or remote status.", icon: "🔍" },
            { num: "03", title: "One tap, done", desc: "Hit apply. Your profile is sent instantly. Track your status in real time.", icon: "⚡" },
          ].map((step, i) => (
            <div key={i} style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "var(--r)", padding: 32, position: "relative", overflow: "hidden" }}>
              <div style={{ position: "absolute", top: 16, right: 20, fontFamily: "var(--font-display)", fontSize: 72, fontWeight: 800, color: "rgba(124,111,224,0.06)", lineHeight: 1 }}>{step.num}</div>
              <div style={{ fontSize: 32, marginBottom: 16 }}>{step.icon}</div>
              <h3 style={{ fontFamily: "var(--font-display)", fontSize: 20, fontWeight: 700, marginBottom: 10, letterSpacing: "-0.02em" }}>{step.title}</h3>
              <p style={{ color: "var(--muted)", fontSize: 15, lineHeight: 1.6 }}>{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section style={{ borderTop: "1px solid var(--border)", padding: "60px 24px", background: "var(--surface)", textAlign: "center" }}>
        <p style={{ color: "var(--muted)", fontSize: 13, letterSpacing: "0.08em", textTransform: "uppercase", fontWeight: 600, marginBottom: 32 }}>Hiring from</p>
        <div style={{ display: "flex", justifyContent: "center", flexWrap: "wrap", gap: 24, maxWidth: 800, margin: "0 auto" }}>
          {companies.map(c => (
            <div key={c} style={{ display: "flex", alignItems: "center", gap: 8, opacity: 0.6 }}>
              <Avatar name={c} size={24} color={COMPANY_COLORS[c]} />
              <span style={{ fontFamily: "var(--font-display)", fontSize: 15, fontWeight: 700 }}>{c}</span>
            </div>
          ))}
        </div>
      </section>

      <section style={{ textAlign: "center", padding: "100px 24px" }}>
        <h2 style={{ fontFamily: "var(--font-display)", fontSize: 52, fontWeight: 800, letterSpacing: "-0.03em", marginBottom: 20 }}>
          Ready to apply<br /><span style={{ color: "var(--accent)" }}>smarter?</span>
        </h2>
        <p style={{ color: "var(--muted)", marginBottom: 40, fontSize: 17 }}>Join thousands of candidates who've cut their application time by 95%.</p>
        <button onClick={() => setPage("auth")} style={{ background: "var(--accent)", color: "#fff", border: "none", padding: "16px 40px", borderRadius: "var(--r)", fontSize: 17, fontWeight: 700, fontFamily: "var(--font-display)", boxShadow: "0 0 60px rgba(124,111,224,0.35)", transition: "all 0.2s" }}>Start for free — no card needed</button>
      </section>

      <footer style={{ borderTop: "1px solid var(--border)", padding: "32px 24px", display: "flex", justifyContent: "center", alignItems: "center" }}>
        <span style={{ color: "var(--muted)", fontSize: 13 }}>© 2026 OneTapJobs. Built to remove friction from hiring.</span>
      </footer>
    </div>
  );
}
