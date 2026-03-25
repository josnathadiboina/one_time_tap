import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useParams, useNavigate } from 'react-router-dom';
import { ShieldCheck, FileText, CheckCircle2, UserCircle, Briefcase, ChevronLeft, Download, Zap } from 'lucide-react';

export default function Vault() {
  const { token } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
     const fetchVault = async () => {
         try {
             const res = await fetch(`http://localhost:8000/vault/${token}`);
             if (res.ok) {
                 const result = await res.json();
                 setData(result);
             } else {
                 setError(true);
             }
         } catch(e) {
             setError(true);
         }
         setLoading(false);
     };
     fetchVault();
  }, [token]);

  if (loading) return <div className="h-screen flex items-center justify-center bg-slate-900 text-slate-400">Decrypting identity...</div>;
  if (error || !data) return <div className="h-screen flex items-center justify-center bg-slate-900 text-rose-400 text-center p-6">Access Denied or Link Expired.<br/>The candidate's vault is closed.</div>;

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="min-h-screen bg-slate-900 relative p-4 py-12 md:p-8 flex flex-col items-center overflow-auto scrollbar-hide">
        {/* Nav */}
        <div className="w-full max-w-2xl flex items-center justify-between mb-8 relative z-10 space-x-4">
            <button onClick={() => navigate(-1)} className="flex items-center text-slate-400 hover:text-white transition-colors bg-slate-800/50 border border-slate-700/50 rounded-full px-4 py-2">
                <ChevronLeft className="w-4 h-4 mr-1"/> Back
            </button>
            <div className="flex items-center space-x-2 bg-emerald-500/10 border border-emerald-500/20 px-4 py-2 rounded-full text-emerald-400 text-[10px] sm:text-xs font-bold tracking-wider">
                <ShieldCheck className="w-4 h-4 hidden sm:block" /> <span>CRYPTOGRAPHIC SECURED</span>
            </div>
        </div>
        
        {/* Vault Main Container */}
        <motion.div initial={{ y: 20 }} animate={{ y: 0 }} className="w-full max-w-2xl glass-card rounded-[2rem] p-6 lg:p-10 border border-slate-700/50 shadow-2xl relative overflow-hidden bg-gradient-to-br from-slate-800/90 to-slate-900/90 backdrop-blur-3xl">
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 blur-3xl rounded-full translate-x-1/2 -translate-y-1/2 pointer-events-none"></div>
            
            <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-8 space-y-6 sm:space-y-0 relative z-10 pt-2">
                <div className="flex items-center space-x-4">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-b from-slate-700 to-slate-800 border border-slate-600 flex items-center justify-center text-slate-400 shadow-inner shrink-0">
                        <UserCircle className="w-10 h-10" />
                    </div>
                    <div>
                        <h1 className="text-2xl lg:text-3xl font-bold text-white mb-1 leading-tight">{data.candidate}</h1>
                        <p className="text-sm font-medium text-slate-400">{data.email}</p>
                    </div>
                </div>
                {/* Score */}
                <div className="flex items-center space-x-3 bg-slate-900/80 p-3 rounded-2xl border border-slate-800 shadow-inner px-5">
                    <div className="text-center">
                        <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest mb-1">Trust Score</p>
                        <p className="text-2xl font-black text-emerald-400">{data.trust_score}</p>
                    </div>
                    {data.biometric_verified && (
                        <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center shrink-0 border border-emerald-500/30" title="Biometrically Verified">
                           <CheckCircle2 className="w-5 h-5 text-emerald-400 drop-shadow-lg" />
                        </div>
                    )}
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10 relative z-10">
                <div className="bg-slate-800/40 rounded-2xl p-5 border border-slate-700/50 hover:bg-slate-800/60 transition-colors">
                    <p className="text-[11px] text-slate-500 uppercase font-bold tracking-widest mb-3 flex items-center"><Briefcase className="w-4 h-4 mr-2 text-indigo-400"/> Experience</p>
                    <p className="text-xl font-bold text-white">{data.experience} Years Active</p>
                </div>
                <div className="bg-slate-800/40 rounded-2xl p-5 border border-slate-700/50 hover:bg-slate-800/60 transition-colors">
                    <p className="text-[11px] text-slate-500 uppercase font-bold tracking-widest mb-3 flex items-center"><Zap className="w-4 h-4 mr-2 text-blue-400"/> Core Skills</p>
                    <div className="flex flex-wrap gap-2 pt-0.5">
                        {data.skills?.split(',').map((s:string) => (
                            <span key={s} className="px-3 py-1 bg-slate-900 border border-slate-700/80 text-blue-200 text-[11px] font-semibold rounded-lg shadow-sm">{s.trim()}</span>
                        ))}
                    </div>
                </div>
            </div>

            <div className="relative z-10">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4 flex items-center">
                    Secured Documents
                    <div className="ml-3 h-px flex-1 bg-slate-800/80"></div>
                </h3>
                <div className="space-y-3">
                    {data.documents?.map((doc: any, i: number) => (
                        <div key={i} className="flex items-center justify-between p-4 bg-slate-800/40 rounded-2xl border border-slate-700/50 hover:bg-slate-800/80 transition-all group overflow-hidden relative">
                            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/0 via-blue-500/0 to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
                            
                            <div className="flex items-center space-x-4 relative z-10">
                                <div className="p-3 bg-blue-500/10 border border-blue-500/20 rounded-xl text-blue-400 group-hover:bg-blue-500/20 transition-colors shadow-inner">
                                    <FileText className="w-6 h-6" />
                                </div>
                                <div>
                                    <p className="font-bold text-sm text-white group-hover:text-blue-200 transition-colors">{doc.file_name}</p>
                                    <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold mt-1">{doc.file_type}</p>
                                </div>
                            </div>
                            <button className="text-slate-500 hover:text-white p-3 rounded-xl hover:bg-slate-700/50 transition-all relative z-10">
                                <Download className="w-5 h-5" />
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </motion.div>
    </motion.div>
  );
}
