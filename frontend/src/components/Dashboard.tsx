import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { LayoutDashboard, Briefcase, FileText, UserCircle, CheckCircle, Activity } from 'lucide-react';
import { auth } from '../firebase';

export default function Dashboard() {
  const navigate = useNavigate();
  const [stats, setStats] = useState<{
    total_applications: number;
    active_applications: number;
    recent_applications: any[];
  }>({
    total_applications: 0,
    active_applications: 0,
    recent_applications: []
  });

  const [recommendedJobs, setRecommendedJobs] = useState<{id: number, title: string, company: string, location: string, required_skills: string, domain?: string}[]>([]);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        let token = "dev-mock-token";
        if (auth.currentUser) {
            token = await auth.currentUser.getIdToken() || token;
        }
        const res = await fetch('http://localhost:8000/dashboard/stats', {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        if (res.ok) {
           const data = await res.json();
           setStats(data);
        }
      } catch (e) {
        console.error(e);
        setStats({
            total_applications: 3,
            active_applications: 2,
            recent_applications: [
                { application_id: 1, job_title: "Frontend Engineer", company: "TechCorp", location: "Remote", domain: "Engineering", status: "Applied", applied_at: new Date().toISOString() },
                { application_id: 2, job_title: "UX Designer", company: "DesignCo", location: "San Francisco", domain: "Design", status: "Interview", applied_at: new Date(Date.now() - 86400000 * 2).toISOString() },
                { application_id: 3, job_title: "Full Stack Wizard", company: "Startup.ai", location: "New York", domain: "Engineering", status: "Rejected", applied_at: new Date(Date.now() - 86400000 * 5).toISOString() }
            ] as any[]
        });
      }
    };
    
    // Call immediately to populate initial stats
    fetchStats();
    
    auth.onAuthStateChanged((user) => {
        if (user) {
            fetchStats();
        }
    });

    // Mock / fallback
    setRecommendedJobs([
        { id: 1, title: "Frontend Engineer", company: "TechCorp", location: "Remote", required_skills: "React, TypeScript", domain: "Engineering" },
        { id: 3, title: "Visual Designer", company: "Startup.ai", location: "New York", required_skills: "Figma, UI/UX", domain: "Design" }
    ]);
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col h-full bg-slate-900 relative z-20 text-white overflow-hidden"
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between p-6 border-b border-slate-800/50 bg-slate-900/80 backdrop-blur-xl z-30">
        <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-white shadow-lg shadow-indigo-500/20">
              <Briefcase className="w-5 h-5" />
            </div>
            <span className="font-bold text-lg tracking-wide">OneTap Jobs</span>
        </div>
        <button onClick={() => navigate('/recruiter')} className="text-xs font-bold bg-slate-800 text-slate-300 px-3 py-1.5 rounded-lg border border-slate-700 hover:bg-slate-700 hover:text-white transition-colors">
            Employer Area
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-8 scrollbar-hide pb-24">
        
        {/* Metric Cards Grid */}
        <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="grid grid-cols-2 gap-4"
        >
            <div className="glass-card p-4 rounded-2xl border border-slate-700/50 bg-gradient-to-br from-slate-800 to-slate-900">
                <div className="flex items-center justify-between mb-2">
                    <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider">Applied</p>
                    <FileText className="w-4 h-4 text-indigo-400" />
                </div>
                <h2 className="text-3xl font-bold text-white">{stats.total_applications}</h2>
            </div>
            <div className="glass-card p-4 rounded-2xl border border-slate-700/50 bg-gradient-to-br from-slate-800 to-slate-900">
                <div className="flex items-center justify-between mb-2">
                    <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider">Active</p>
                    <Activity className="w-4 h-4 text-emerald-400" />
                </div>
                <h2 className="text-3xl font-bold text-white">{stats.active_applications}</h2>
            </div>
        </motion.div>

        {/* Recent Applications */}
        {stats.recent_applications.length > 0 && (
          <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.15 }}
              className="space-y-4"
          >
              <h3 className="font-bold text-lg text-white flex items-center">
                  <Activity className="w-5 h-5 text-indigo-400 mr-2" /> Recent Applications
              </h3>
              <div className="space-y-3">
                  {stats.recent_applications.map((app: any) => (
                      <div key={app.application_id || app.id} className="glass-card rounded-2xl p-4 border border-indigo-500/20 bg-indigo-500/5 relative overflow-hidden group hover:shadow-[0_0_20px_rgba(99,102,241,0.15)] hover:border-indigo-500/40 transition-all">
                          <div className="flex justify-between items-start">
                              <div>
                                  <h4 className="font-bold text-white mb-1">{app.job_title}</h4>
                                  <p className="text-sm text-slate-300">{app.company} • {app.location || "Remote"}</p>
                                  {app.domain && <div className="mt-2 text-[10px] font-bold text-indigo-300 uppercase tracking-wider bg-indigo-500/10 inline-block px-2 py-0.5 rounded-md border border-indigo-500/20">{app.domain}</div>}
                              </div>
                              <div className="flex flex-col items-end space-y-2">
                                  <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wider border ${
                                      app.status === 'Applied' ? 'bg-blue-500/20 text-blue-400 border-blue-500/30' :
                                      app.status === 'Viewed' ? 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30' :
                                      (app.status === 'Shortlisted' || app.status === 'Interview') ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30' :
                                      app.status === 'Rejected' ? 'bg-rose-500/20 text-rose-400 border-rose-500/30' :
                                      'bg-slate-500/20 text-slate-400 border-slate-500/30'
                                  }`}>
                                      {app.status}
                                  </span>
                                  {app.applied_at && <span className="text-[9px] text-slate-500 font-medium">Applied {new Date(app.applied_at).toLocaleDateString()}</span>}
                              </div>
                          </div>
                      </div>
                  ))}
              </div>
          </motion.div>
        )}

        {/* Recommended Jobs */}
        <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="space-y-4"
        >
            <div className="flex items-center justify-between">
                <h3 className="font-bold text-lg text-white flex items-center">
                    <CheckCircle className="w-5 h-5 text-emerald-400 mr-2" /> Recommended Matches
                </h3>
            </div>
            
            <div className="space-y-3">
                {recommendedJobs.map(job => (
                    <div key={job.id} onClick={() => navigate('/jobs')} className="glass-card rounded-2xl p-4 border border-emerald-500/20 bg-emerald-500/5 relative overflow-hidden group cursor-pointer hover:bg-emerald-500/10 transition-colors">
                        <div className="flex justify-between items-start">
                            <div>
                                <h4 className="font-bold text-white mb-1">{job.title}</h4>
                                <p className="text-sm text-slate-300">{job.company} • {job.location}</p>
                                <div className="mt-2 text-[10px] font-bold text-indigo-300 uppercase tracking-wider bg-indigo-500/10 inline-block px-2 py-0.5 rounded-md border border-indigo-500/20">{job.domain}</div>
                                <div className="mt-2 flex flex-wrap gap-2">
                                    {job.required_skills.split(',').map(s => (
                                        <span key={s} className="px-2 py-1 bg-emerald-500/20 text-emerald-400 text-[10px] rounded-full font-semibold">{s.trim()}</span>
                                    ))}
                                </div>
                            </div>
                            <button className="px-3 py-1.5 rounded-lg bg-emerald-500/20 text-emerald-400 font-bold text-xs" onClick={(e) => { e.stopPropagation(); navigate('/jobs'); }}>
                                Apply
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </motion.div>

      </div>

      {/* Bottom Nav Bar */}
      <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-slate-800/50 bg-slate-900/90 backdrop-blur-xl flex justify-around items-center z-30 pb-safe">
        <button className="flex flex-col items-center space-y-1 text-indigo-400">
            <LayoutDashboard className="w-6 h-6" />
            <span className="text-[10px] font-bold">Home</span>
        </button>
        <button onClick={() => navigate('/jobs')} className="flex flex-col items-center space-y-1 text-slate-500 hover:text-slate-300 transition-colors">
            <Briefcase className="w-6 h-6" />
            <span className="text-[10px] font-bold">Jobs</span>
        </button>
        <button onClick={() => navigate('/tracker')} className="flex flex-col items-center space-y-1 text-slate-500 hover:text-slate-300 transition-colors">
            <FileText className="w-6 h-6" />
            <span className="text-[10px] font-bold">Tracker</span>
        </button>
        <button onClick={() => navigate('/profile')} className="flex flex-col items-center space-y-1 text-slate-500 hover:text-slate-300 transition-colors">
            <UserCircle className="w-6 h-6" />
            <span className="text-[10px] font-bold">Profile</span>
        </button>
      </div>
    </motion.div>
  );
}
