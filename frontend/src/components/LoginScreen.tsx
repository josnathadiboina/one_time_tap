import React, { useState } from 'react';
import { Spinner, Input } from './SharedUI';

export default function LoginScreen({ onLogin }: any) {
  const [mode, setMode] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setLoading(true);
    await new Promise(r => setTimeout(r, 1200));
    onLogin({
      id: "u1", firebase_uid: "mock-uid-123",
      display_name: name || email.split("@")[0] || "Job Seeker",
      email: email || null, phone: phone || null,
      avatar_url: null, skills: [], trust_score: 10,
      resume_original_filename: null, experience_years: null,
      current_title: null, summary: null, education: [], work_history: [],
    });
    setLoading(false);
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "80px 24px", position: "relative" }}>
      <div style={{ position: "absolute", inset: 0, overflow: "hidden", pointerEvents: "none" }}>
        <div style={{ position: "absolute", top: "30%", left: "20%", width: 600, height: 600, borderRadius: "50%", background: "radial-gradient(circle, rgba(124,111,224,0.1) 0%, transparent 70%)" }} />
      </div>
      <div style={{ width: "100%", maxWidth: 420, animation: "fadeUp 0.5s ease" }}>
        <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 20, padding: 40 }}>
          <div style={{ textAlign: "center", marginBottom: 32 }}>
            <div style={{ width: 48, height: 48, borderRadius: 12, background: "var(--accent)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M12 3L12 21M7 9L12 3L17 9" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M4 21H20" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
            </div>
            <h1 style={{ fontFamily: "var(--font-display)", fontSize: 26, fontWeight: 800, letterSpacing: "-0.02em" }}>{mode === "login" ? "Welcome back" : "Create account"}</h1>
            <p style={{ color: "var(--muted)", fontSize: 14, marginTop: 6 }}>{mode === "login" ? "Sign in to your OneTapJobs account" : "Start applying in one tap"}</p>
          </div>

          <button onClick={handleSubmit} disabled={loading} style={{
            width: "100%", background: "var(--surface2)", border: "1px solid var(--border2)", borderRadius: "var(--r2)", padding: "12px 16px", display: "flex", alignItems: "center", justifyContent: "center", gap: 10, color: "var(--text)", fontSize: 15, fontWeight: 600, marginBottom: 20, transition: "all 0.2s", fontFamily: "var(--font-body)", cursor: loading ? "wait" : "pointer"
          }}>
            {loading ? <Spinner size={18} /> : (
              <svg width="18" height="18" viewBox="0 0 48 48">
                <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.2l6.8-6.8C35.8 2.2 30.2 0 24 0 14.7 0 6.7 5.5 3 13.5l7.9 6.1C12.6 13.5 17.8 9.5 24 9.5z" />
                <path fill="#4285F4" d="M46.1 24.5c0-1.6-.1-3.1-.4-4.5H24v8.5h12.4c-.5 2.7-2.1 5-4.4 6.5l6.8 5.3c4-3.7 6.3-9.2 6.3-15.8z" />
                <path fill="#FBBC05" d="M10.9 28.6A14.8 14.8 0 0 1 9.5 24c0-1.6.3-3.1.7-4.6L2.3 13.4A23.6 23.6 0 0 0 0 24c0 3.8.9 7.3 2.3 10.5l8.6-5.9z" />
                <path fill="#34A853" d="M24 48c6.2 0 11.4-2 15.2-5.5l-6.8-5.3c-2 1.3-4.5 2.1-8.4 2.1-6.2 0-11.4-4-13.3-9.5L2.4 35.5C6.1 42.5 14.5 48 24 48z" />
              </svg>
            )}
            {loading ? "Signing in…" : "Continue with Google"}
          </button>

          <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
            <div style={{ flex: 1, height: 1, background: "var(--border)" }} />
            <span style={{ color: "var(--muted)", fontSize: 12 }}>or</span>
            <div style={{ flex: 1, height: 1, background: "var(--border)" }} />
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {mode === "signup" && <Input placeholder="Full name" value={name} onChange={(e: any) => setName(e.target.value)} icon="👤" />}
            <Input placeholder="Email address" value={email} onChange={(e: any) => setEmail(e.target.value)} type="email" icon="✉️" />
            <Input placeholder="Phone (for OTP)" value={phone} onChange={(e: any) => setPhone(e.target.value)} type="tel" icon="📱" />
          </div>

          <button onClick={handleSubmit} disabled={loading} style={{ width: "100%", marginTop: 20, background: "var(--accent)", color: "#fff", border: "none", borderRadius: "var(--r2)", padding: "13px", fontSize: 15, fontWeight: 700, fontFamily: "var(--font-display)", transition: "all 0.2s", cursor: loading ? "wait" : "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
            {loading ? <><Spinner size={16} /> Signing in…</> : (mode === "login" ? "Sign In" : "Create Account")}
          </button>

          <p style={{ textAlign: "center", marginTop: 20, color: "var(--muted)", fontSize: 13 }}>
            {mode === "login" ? "New here? " : "Already have an account? "}
            <button onClick={() => setMode(mode === "login" ? "signup" : "login")} style={{ background: "none", color: "var(--accent)", fontWeight: 600, border: "none", fontSize: 13, cursor: "pointer", fontFamily: "var(--font-body)" }}>{mode === "login" ? "Create account" : "Sign in"}</button>
          </p>
        </div>
      </div>
    </div>
  );
}
