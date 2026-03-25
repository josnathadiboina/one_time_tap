import React from 'react';

export const MOCK_JOBS = [
    { id: "1", title: "Senior Frontend Engineer", company: "Stripe", location: "San Francisco, CA", remote: true, job_type: "full_time", salary_min: 160000, salary_max: 220000, salary_currency: "USD", tags: ["React", "TypeScript", "Fintech"], description: "Build beautiful, high-performance UIs for Stripe's global payments platform. You'll work with a world-class team shipping features used by millions of businesses worldwide.", requirements: ["react", "typescript", "css", "graphql", "performance optimization"], benefits: ["Equity", "Health insurance", "Flexible PTO", "Remote-first"], posted_at: "2026-03-20", application_count: 47 },
    { id: "2", title: "Backend Engineer — Python", company: "Notion", location: "New York, NY", remote: false, job_type: "full_time", salary_min: 140000, salary_max: 190000, salary_currency: "USD", tags: ["Python", "PostgreSQL", "SaaS"], description: "Scale Notion's backend infrastructure to serve millions of users daily. You'll own large parts of the stack and have real impact on product direction.", requirements: ["python", "fastapi", "postgresql", "redis", "aws"], benefits: ["401k", "Learning budget", "Meals", "Stock options"], posted_at: "2026-03-19", application_count: 32 },
    { id: "3", title: "Machine Learning Engineer", company: "Cohere", location: "Toronto, Canada", remote: true, job_type: "full_time", salary_min: 170000, salary_max: 250000, salary_currency: "USD", tags: ["ML", "LLM", "Python", "AI"], description: "Train and deploy large language models that power enterprise AI applications. Work on cutting-edge research with direct production impact.", requirements: ["pytorch", "python", "transformers", "mlops", "distributed training"], benefits: ["Equity", "Remote-first", "Conference budget", "Health & dental"], posted_at: "2026-03-18", application_count: 89 },
    { id: "4", title: "Product Designer", company: "Linear", location: "Remote", remote: true, job_type: "full_time", salary_min: 130000, salary_max: 170000, salary_currency: "USD", tags: ["Design", "Figma", "UX", "B2B"], description: "Craft the next generation of the world's best project management tool. You'll shape the visual and interaction design that thousands of teams rely on.", requirements: ["figma", "ui/ux", "design systems", "prototyping", "user research"], benefits: ["Fully remote", "Top-of-market salary", "Home office budget"], posted_at: "2026-03-17", application_count: 21 },
    { id: "5", title: "DevOps / Platform Engineer", company: "Vercel", location: "Remote — Global", remote: true, job_type: "full_time", salary_min: 150000, salary_max: 200000, salary_currency: "USD", tags: ["DevOps", "Kubernetes", "Go", "Edge"], description: "Build the edge infrastructure that powers millions of Next.js deployments per day. You'll operate at a scale very few engineers ever experience.", requirements: ["kubernetes", "terraform", "aws", "go", "ci/cd"], benefits: ["Unlimited PTO", "100% remote", "Equity", "Top-tier healthcare"], posted_at: "2026-03-16", application_count: 15 },
    { id: "6", title: "iOS Engineer", company: "Duolingo", location: "Pittsburgh, PA", remote: false, job_type: "full_time", salary_min: 135000, salary_max: 185000, salary_currency: "USD", tags: ["iOS", "Swift", "Mobile", "EdTech"], description: "Build delightful, gamified mobile experiences for 500M language learners. Your work will be seen and used every single day by millions.", requirements: ["swift", "swiftui", "ios", "core data", "animations"], benefits: ["Relocation assistance", "Equity", "Free lunch", "Language classes"], posted_at: "2026-03-15", application_count: 38 },
];

export const COMPANY_COLORS: any = {
    Stripe: "#635BFF", Notion: "#000000", Cohere: "#D4A853", Linear: "#5E6AD2",
    Vercel: "#000000", Duolingo: "#58CC02", Figma: "#F24E1E", Loom: "#625DF5",
};

export const COMPANY_INITIALS = (name: string) => name.slice(0, 2).toUpperCase();

export const Tag = ({ children, color }: any) => (
    <span style={{
        display: "inline-flex", alignItems: "center", padding: "3px 10px",
        background: color ? `${color}18` : "rgba(124,111,224,0.12)",
        color: color || "var(--accent)", borderRadius: 20,
        fontSize: 12, fontWeight: 500, border: `1px solid ${color ? color + "30" : "rgba(124,111,224,0.2)"}`,
        fontFamily: "var(--font-body)",
    }}>{children}</span>
);

export const Badge = ({ children, variant = "default" }: any) => {
    const variants: any = {
        default: { bg: "rgba(255,255,255,0.06)", color: "var(--muted)" },
        pending: { bg: "rgba(245,158,11,0.12)", color: "#F59E0B" },
        reviewed: { bg: "rgba(124,111,224,0.12)", color: "var(--accent)" },
        shortlisted: { bg: "rgba(34,197,94,0.12)", color: "#22C55E" },
        rejected: { bg: "rgba(239,68,68,0.12)", color: "#EF4444" },
        hired: { bg: "rgba(34,197,94,0.2)", color: "#22C55E" },
        remote: { bg: "rgba(34,197,94,0.1)", color: "#22C55E" },
        full_time: { bg: "rgba(124,111,224,0.1)", color: "var(--accent)" },
        internship: { bg: "rgba(245,158,11,0.1)", color: "#F59E0B" },
    };
    const s = variants[variant] || variants.default;
    return (
        <span style={{
            padding: "2px 10px", borderRadius: 20, fontSize: 11, fontWeight: 600,
            background: s.bg, color: s.color, textTransform: "uppercase", letterSpacing: "0.05em",
        }}>{children}</span>
    );
};

export const Btn = ({ children, onClick, variant = "primary", disabled, style = {} }: any) => {
    const styles: any = {
        primary: { background: "var(--accent)", color: "#fff", border: "none" },
        secondary: { background: "transparent", color: "var(--text)", border: "1px solid var(--border2)" },
        ghost: { background: "transparent", color: "var(--muted)", border: "none" },
        danger: { background: "rgba(239,68,68,0.12)", color: "#EF4444", border: "1px solid rgba(239,68,68,0.2)" },
        success: { background: "var(--green)", color: "#fff", border: "none" },
    };
    return (
        <button onClick={onClick} disabled={disabled} style={{
            ...styles[variant], padding: "10px 20px", borderRadius: "var(--r2)",
            fontWeight: 600, fontSize: 14, display: "inline-flex", alignItems: "center",
            gap: 8, transition: "all 0.2s", opacity: disabled ? 0.5 : 1,
            cursor: disabled ? "not-allowed" : "pointer", fontFamily: "var(--font-body)", ...style,
        }}>{children}</button>
    );
};

export const Input = ({ placeholder, value, onChange, type = "text", icon, style = {} }: any) => (
    <div style={{ position: "relative", ...style }}>
        {icon && <span style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "var(--muted)", fontSize: 16, pointerEvents: "none" }}>{icon}</span>}
        <input type={type} placeholder={placeholder} value={value} onChange={onChange} style={{
            width: "100%", background: "var(--surface2)", border: "1px solid var(--border)",
            borderRadius: "var(--r2)", color: "var(--text)", padding: icon ? "10px 12px 10px 38px" : "10px 14px",
            fontSize: 14, transition: "border-color 0.2s",
        }} onFocus={(e: any) => e.target.style.borderColor = "var(--accent)"}
            onBlur={(e: any) => e.target.style.borderColor = "var(--border)"} />
    </div>
);

export const Avatar = ({ name, color, size = 40 }: any) => (
    <div style={{
        width: size, height: size, borderRadius: size / 2,
        background: color || "var(--accent)", display: "flex", alignItems: "center",
        justifyContent: "center", fontFamily: "var(--font-display)", fontWeight: 700,
        fontSize: size * 0.38, color: "#fff", flexShrink: 0,
    }}>{name ? COMPANY_INITIALS(name) : "?"}</div>
);

export const Spinner = ({ size = 20 }: any) => (
    <div style={{ width: size, height: size, border: `2px solid rgba(255,255,255,0.1)`, borderTopColor: "var(--accent)", borderRadius: "50%", animation: "spin 0.7s linear infinite" }} />
);

export const ProgressBar = ({ value, color = "var(--accent)" }: any) => (
    <div style={{ width: "100%", height: 6, background: "var(--surface2)", borderRadius: 3, overflow: "hidden" }}>
        <div style={{ width: `${value}%`, height: "100%", background: color, borderRadius: 3, transition: "width 1s ease" }} />
    </div>
);