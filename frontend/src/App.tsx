import { useState, useEffect } from 'react';
import { Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import WelcomeScreen from './components/WelcomeScreen';
import LoginScreen from './components/LoginScreen';
import Profile from './components/Profile';
import Jobs from './components/Jobs';
import Tracker from './components/Tracker';
import RecruiterDashboard from './components/RecruiterDashboard';
import { Btn, Avatar, MOCK_JOBS } from './components/SharedUI';
import './claude-styles.css';

const Nav = ({ page, setPage, user, onLogout }: any) => {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const h = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", h);
    return () => window.removeEventListener("scroll", h);
  }, []);

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      background: scrolled ? "rgba(10,10,15,0.92)" : "transparent",
      backdropFilter: scrolled ? "blur(20px)" : "none",
      borderBottom: scrolled ? "1px solid var(--border)" : "1px solid transparent",
      transition: "all 0.3s",
    }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px", height: 64, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <button onClick={() => setPage("home")} style={{ background: "none", display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 32, height: 32, borderRadius: 8, background: "var(--accent)", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path d="M9 2L9 16M4 7L9 2L14 7" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M3 16H15" stroke="white" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </div>
          <span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 18, letterSpacing: "-0.02em" }}>OneTap<span style={{ color: "var(--accent)" }}>Jobs</span></span>
        </button>

        <div style={{ display: "flex", alignItems: "center", gap: 4 }}>
          {["jobs", "tracker", "recruiter"].map(p => (
            <button key={p} onClick={() => setPage(p)} style={{
              background: page === p ? "rgba(124,111,224,0.12)" : "transparent",
              color: page === p ? "var(--accent)" : "var(--muted)",
              border: "none", padding: "6px 14px", borderRadius: "var(--r2)",
              fontSize: 14, fontWeight: 500, transition: "all 0.2s", textTransform: "capitalize",
              fontFamily: "var(--font-body)",
            }}>{p === "tracker" ? "My Applications" : p === "recruiter" ? "Recruiter" : "Jobs"}</button>
          ))}
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          {user ? (
            <>
              <button onClick={() => setPage("profile")} style={{
                background: "var(--surface2)", border: "1px solid var(--border)",
                borderRadius: 20, padding: "5px 14px 5px 6px", display: "flex", alignItems: "center",
                gap: 8, color: "var(--text)", fontSize: 13, fontWeight: 500,
                transition: "border-color 0.2s", fontFamily: "var(--font-body)",
              }}>
                <Avatar name={user.display_name || user.email} size={26} color={user.trust_score > 70 ? "var(--green)" : "var(--accent)"} />
                {user.display_name || "Profile"}
              </button>
              <Btn variant="ghost" onClick={onLogout} style={{ fontSize: 13, padding: "6px 12px" }}>Sign out</Btn>
            </>
          ) : (
            <Btn onClick={() => setPage("auth")} style={{ padding: "8px 20px" }}>Get Started</Btn>
          )}
        </div>
      </div>
    </nav>
  );
};

function App() {
  const location = useLocation();
  const navigate = useNavigate();
  const [user, setUser] = useState<any>(null);
  const [applications, setApplications] = useState<any[]>([]);

  const currentPage = location.pathname === "/" ? "home" :
    location.pathname === "/login" ? "auth" :
      location.pathname.substring(1);

  const setPage = (page: string) => {
    const routes: Record<string, string> = { home: "/", auth: "/login", profile: "/profile", jobs: "/jobs", tracker: "/tracker", recruiter: "/recruiter" };
    navigate(routes[page] || "/");
  };

  const handleApply = ({ job, match_score }: any) => {
    const newApp = {
      id: `app-${Date.now()}`, job_id: job.id, job_title: job.title, company: job.company, status: "pending", match_score,
      applied_at: new Date().toISOString(), candidate_name: user?.display_name || "You", candidate_email: user?.email || "you@example.com",
      candidate_title: user?.current_title || "Software Engineer", trust_score: user?.trust_score || 70, skills: user?.skills || [], summary: user?.summary || "",
    };
    setApplications((a) => [newApp, ...a]);
  };

  return (
    <>
      <Nav page={currentPage} setPage={setPage} user={user} onLogout={() => { setUser(null); setApplications([]); setPage("home"); }} />
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<WelcomeScreen jobs={MOCK_JOBS} setPage={setPage} />} />
        <Route path="/login" element={<LoginScreen onLogin={(u: any) => { setUser(u); setPage("profile"); }} />} />
        <Route path="/profile" element={<Profile user={user} setUser={setUser} />} />
        <Route path="/jobs" element={<Jobs jobs={MOCK_JOBS} user={user} onApply={handleApply} setPage={setPage} />} />
        <Route path="/tracker" element={<Tracker applications={applications} user={user} setPage={setPage} />} />
        <Route path="/recruiter" element={<RecruiterDashboard applications={applications} user={user} setPage={setPage} />} />
      </Routes>
    </>
  )
}

export default App
