import React, { useState, useRef } from 'react';
import { Avatar, Btn, Badge, Input, Spinner, ProgressBar } from './SharedUI';

export default function Profile({ user, setUser }: any) {
    const [uploading, setUploading] = useState(false);
    const [uploadDone, setUploadDone] = useState(!!user?.resume_original_filename);
    const [skill, setSkill] = useState("");
    const [editing, setEditing] = useState(false);
    const [formName, setFormName] = useState(user?.display_name || "");
    const [formTitle, setFormTitle] = useState(user?.current_title || "");
    const [formSummary, setFormSummary] = useState(user?.summary || "");
    const fileRef = useRef<HTMLInputElement>(null);

    const handleFileUpload = async (file: any) => {
        if (!file) return;
        setUploading(true);
        await new Promise(r => setTimeout(r, 2000));
        const parsed = {
            resume_original_filename: file.name,
            skills: ["React", "TypeScript", "Python", "Node.js", "SQL", "AWS", "Docker"],
            experience_years: 4,
            current_title: "Software Engineer",
            summary: "Full-stack engineer with 4 years of experience building scalable web applications.",
            education: [{ raw: "B.Tech Computer Science, 2020" }],
            work_history: [{ title: "Software Engineer", company: "TechCorp", period: "2022–Present" }],
            trust_score: 87,
        };
        setUser((u: any) => ({ ...u, ...parsed }));
        setUploadDone(true);
        setUploading(false);
    };

    const addSkill = () => {
        if (skill.trim() && !user.skills?.includes(skill.trim())) {
            setUser((u: any) => ({ ...u, skills: [...(u.skills || []), skill.trim()] }));
            setSkill("");
        }
    };
    const removeSkill = (s: string) => setUser((u: any) => ({ ...u, skills: u.skills.filter((x: any) => x !== s) }));
    const saveProfile = () => {
        setUser((u: any) => ({ ...u, display_name: formName, current_title: formTitle, summary: formSummary }));
        setEditing(false);
    };

    const trustColor = user?.trust_score >= 70 ? "var(--green)" : user?.trust_score >= 40 ? "var(--amber)" : "var(--red)";

    return (
        <div style={{ maxWidth: 900, margin: "0 auto", padding: "96px 24px 60px" }}>
            <h1 style={{ fontFamily: "var(--font-display)", fontSize: 36, fontWeight: 800, letterSpacing: "-0.02em", marginBottom: 8 }}>My Profile</h1>
            <p style={{ color: "var(--muted)", marginBottom: 40 }}>Your profile is sent to employers when you apply. Keep it complete for the best results.</p>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: 24 }}>
                <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                    <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "var(--r)", padding: 28 }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 24 }}>
                            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                                <Avatar name={user?.display_name || user?.email} size={56} color={trustColor} />
                                <div>
                                    <div style={{ fontFamily: "var(--font-display)", fontSize: 20, fontWeight: 700 }}>{user?.display_name || "Your Name"}</div>
                                    <div style={{ color: "var(--muted)", fontSize: 14 }}>{user?.current_title || "Add your title"}</div>
                                    <div style={{ color: "var(--muted)", fontSize: 13 }}>{user?.email}</div>
                                </div>
                            </div>
                            <Btn variant="secondary" onClick={() => setEditing(!editing)} style={{ padding: "7px 14px", fontSize: 13 }}>{editing ? "Cancel" : "✏️ Edit"}</Btn>
                        </div>
                        {editing ? (
                            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                                <Input placeholder="Full name" value={formName} onChange={(e: any) => setFormName(e.target.value)} />
                                <Input placeholder="Current title" value={formTitle} onChange={(e: any) => setFormTitle(e.target.value)} />
                                <textarea placeholder="Short bio / summary…" value={formSummary} onChange={(e: any) => setFormSummary(e.target.value)} rows={3} style={{ width: "100%", background: "var(--surface2)", border: "1px solid var(--border)", borderRadius: "var(--r2)", color: "var(--text)", padding: "10px 14px", fontSize: 14, resize: "vertical" }} />
                                <Btn onClick={saveProfile} style={{ alignSelf: "flex-start" }}>Save Changes</Btn>
                            </div>
                        ) : (user?.summary && <p style={{ color: "var(--muted)", fontSize: 14, lineHeight: 1.7 }}>{user.summary}</p>)}
                    </div>

                    <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "var(--r)", padding: 28 }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
                            <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 18 }}>Resume</h3>
                            {uploadDone && <Badge variant="shortlisted">Parsed ✓</Badge>}
                        </div>
                        {uploadDone ? (
                            <div style={{ display: "flex", alignItems: "center", gap: 14, background: "var(--surface2)", border: "1px solid var(--border)", borderRadius: "var(--r2)", padding: "14px 18px" }}>
                                <div style={{ fontSize: 28 }}>📄</div>
                                <div style={{ flex: 1 }}>
                                    <div style={{ fontWeight: 600, fontSize: 14 }}>{user?.resume_original_filename}</div>
                                    <div style={{ color: "var(--green)", fontSize: 12, marginTop: 2 }}>AI parsed · {user?.experience_years} yrs exp · {user?.skills?.length} skills found</div>
                                </div>
                                <button onClick={() => fileRef.current?.click()} style={{ background: "none", color: "var(--muted)", border: "none", fontSize: 12, cursor: "pointer", fontFamily: "var(--font-body)" }}>Replace</button>
                            </div>
                        ) : (
                            <div onClick={() => fileRef.current?.click()} onDragOver={e => e.preventDefault()} onDrop={e => { e.preventDefault(); handleFileUpload(e.dataTransfer.files[0]); }} style={{ border: "2px dashed var(--border2)", borderRadius: "var(--r)", padding: 40, textAlign: "center", cursor: "pointer", transition: "all 0.2s" }}>
                                {uploading ? (<div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}><Spinner size={32} /><p style={{ color: "var(--muted)", fontSize: 14 }}>Parsing your resume with AI…</p></div>) : (<><div style={{ fontSize: 36, marginBottom: 12 }}>📤</div><p style={{ fontWeight: 600, marginBottom: 6 }}>Drop your resume here</p><p style={{ color: "var(--muted)", fontSize: 13 }}>PDF or DOCX · Max 10MB</p></>)}
                            </div>
                        )}
                        <input ref={fileRef} type="file" accept=".pdf,.docx,.doc" style={{ display: "none" }} onChange={(e: any) => handleFileUpload(e.target.files[0])} />
                    </div>

                    <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "var(--r)", padding: 28 }}>
                        <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 18, marginBottom: 20 }}>Skills</h3>
                        <div style={{ display: "flex", flexWrap: "wrap", gap: 8, marginBottom: 16 }}>
                            {(user?.skills || []).map((s: string) => (<button key={s} onClick={() => removeSkill(s)} style={{ background: "rgba(124,111,224,0.1)", border: "1px solid rgba(124,111,224,0.2)", borderRadius: 20, padding: "4px 12px", color: "var(--accent)", fontSize: 13, fontWeight: 500, cursor: "pointer", display: "flex", alignItems: "center", gap: 6, fontFamily: "var(--font-body)", transition: "all 0.15s" }}>{s} <span style={{ opacity: 0.5, fontSize: 11 }}>×</span></button>))}
                            {(!user?.skills || user.skills.length === 0) && <p style={{ color: "var(--muted)", fontSize: 14 }}>No skills yet — upload a resume to auto-detect.</p>}
                        </div>
                        <div style={{ display: "flex", gap: 8 }}><Input placeholder="Add a skill…" value={skill} onChange={(e: any) => setSkill(e.target.value)} style={{ flex: 1 }} /><Btn onClick={addSkill} style={{ padding: "8px 16px" }}>Add</Btn></div>
                    </div>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
                    <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "var(--r)", padding: 24 }}>
                        <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}><span style={{ fontWeight: 600, fontSize: 15 }}>Trust Score</span><span style={{ fontFamily: "var(--font-display)", fontWeight: 800, fontSize: 22, color: trustColor }}>{user?.trust_score || 0}</span></div>
                        <ProgressBar value={user?.trust_score || 0} color={trustColor} />
                        <p style={{ color: "var(--muted)", fontSize: 12, marginTop: 10, lineHeight: 1.5 }}>{user?.trust_score >= 70 ? "Great! Your profile is highly complete." : "Upload a resume to improve your score."}</p>
                    </div>
                    <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "var(--r)", padding: 24 }}>
                        <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 16, marginBottom: 16 }}>Profile Stats</h3>
                        {[{ label: "Experience", value: user?.experience_years ? `${user.experience_years} years` : "—" }, { label: "Skills", value: `${user?.skills?.length || 0} detected` }, { label: "Education", value: user?.education?.length ? `${user.education.length} entry` : "—" }, { label: "Work History", value: user?.work_history?.length ? `${user.work_history.length} roles` : "—" }].map(({ label, value }) => (<div key={label} style={{ display: "flex", justifyContent: "space-between", marginBottom: 12 }}><span style={{ color: "var(--muted)", fontSize: 13 }}>{label}</span><span style={{ fontSize: 13, fontWeight: 600 }}>{value}</span></div>))}
                    </div>
                    {user?.work_history?.length > 0 && (<div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "var(--r)", padding: 24 }}><h3 style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 16, marginBottom: 16 }}>Work History</h3>{user.work_history.map((w: any, i: number) => (<div key={i} style={{ marginBottom: 12, paddingBottom: 12, borderBottom: i < user.work_history.length - 1 ? "1px solid var(--border)" : "none" }}><div style={{ fontWeight: 600, fontSize: 13 }}>{w.title}</div><div style={{ color: "var(--accent)", fontSize: 12 }}>{w.company}</div><div style={{ color: "var(--muted)", fontSize: 12 }}>{w.period}</div></div>))}</div>)}
                </div>
            </div>
        </div>
    );
}
