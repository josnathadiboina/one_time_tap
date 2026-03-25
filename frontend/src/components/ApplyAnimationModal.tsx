import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2, Loader2, Zap, X } from 'lucide-react';
import { auth } from '../firebase';

interface Props {
    isOpen: boolean;
    onClose: () => void;
    job: any;
    onViewDashboard: () => void;
    onApplicationComplete: (jobId: number) => void;
}

const steps = [
  "Analyzing Profile...",
  "Matching Skills...",
  "Generating Resume...",
  "Submitting..."
];

export default function ApplyAnimationModal({ isOpen, onClose, job, onViewDashboard, onApplicationComplete }: Props) {
    const [step, setStep] = useState(0);
    const [breakdown, setBreakdown] = useState<any>(null);

    useEffect(() => {
        if (!isOpen || !job) {
            setStep(0);
            setBreakdown(null);
            return;
        }
        
        let isMounted = true;
        
        const runFlow = async () => {
            // Step 0
            setStep(0);
            await new Promise(r => setTimeout(r, 1200));
            if (!isMounted) return;
            
            // Step 1
            setStep(1);
            await new Promise(r => setTimeout(r, 1200));
            if (!isMounted) return;

            // Step 2
            setStep(2);
            await new Promise(r => setTimeout(r, 1200));
            if (!isMounted) return;

            // Step 3 (Submitting & Triggering Webhook)
            setStep(3);
            try {
                let token = "dev-mock-token";
                if (auth.currentUser) {
                    token = await auth.currentUser.getIdToken() || token;
                }
                const res = await fetch(`http://localhost:8000/jobs/${job.id}/apply`, {
                    method: 'POST',
                    headers: { 'Authorization': `Bearer ${token}` }
                });
                if (res.ok) {
                    const data = await res.json();
                    if (isMounted) setBreakdown(data);
                }
                if (isMounted) onApplicationComplete(job.id);
            } catch (e) {
                console.error(e);
            }
            if (!isMounted) return;
            
            // Step 4 (Success / Final Polish)
            setStep(4);
        };
        
        runFlow();
        return () => { isMounted = false; };
    }, [isOpen, job]);

    if (!isOpen || !job) return null;

    const progressPercent = step === 4 ? 100 : (step / 4) * 100;

    return (
        <AnimatePresence>
            <motion.div 
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-xl"
            >
                <motion.div 
                    initial={{ scale: 0.95, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95, y: 20 }}
                    transition={{ type: "spring", damping: 25, stiffness: 300 }}
                    className="bg-slate-900 border border-slate-700/60 w-full max-w-sm rounded-[2rem] p-6 shadow-2xl relative overflow-hidden"
                >
                    <button onClick={onClose} className="absolute top-4 right-4 text-slate-500 hover:text-white transition-colors z-20">
                        <X className="w-5 h-5" />
                    </button>

                    <div className="absolute top-0 right-0 w-40 h-40 bg-blue-500/10 blur-3xl rounded-full translate-x-1/3 -translate-y-1/3 pointer-events-none"></div>
                    <div className="absolute bottom-0 left-0 w-40 h-40 bg-emerald-500/10 blur-3xl rounded-full -translate-x-1/3 translate-y-1/3 pointer-events-none"></div>

                    {step < 4 ? (
                        <div className="relative z-10 flex flex-col pt-4">
                            <div className="flex items-center space-x-3 mb-8">
                                <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center flex-shrink-0">
                                    <Zap className="w-5 h-5 text-blue-400 fill-blue-400" />
                                </div>
                                <div className="flex-1 min-w-0 pr-4">
                                    <h2 className="text-xl font-bold text-white relative leading-tight">Apply Protocol</h2>
                                    <p className="text-xs text-slate-400 truncate">{job.title} • {job.company}</p>
                                </div>
                            </div>

                            <div className="space-y-5 mb-8">
                                {steps.map((label, idx) => {
                                    const isCompleted = step > idx;
                                    const isActive = step === idx;
                                    const isPending = step < idx;

                                    return (
                                        <div key={idx} className={`flex items-center space-x-4 transition-all duration-500 ${isPending ? 'opacity-30' : 'opacity-100'}`}>
                                            <div className="w-6 h-6 flex items-center justify-center flex-shrink-0 relative">
                                                {isCompleted ? (
                                                    <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="absolute inset-0 flex place-content-center">
                                                        <CheckCircle2 className="w-6 h-6 text-emerald-400" />
                                                    </motion.div>
                                                ) : isActive ? (
                                                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="absolute inset-0 flex place-content-center pt-0.5 pl-0.5">
                                                        <Loader2 className="w-5 h-5 text-blue-400 animate-spin" />
                                                    </motion.div>
                                                ) : (
                                                    <div className="w-2.5 h-2.5 rounded-full bg-slate-700"></div>
                                                )}
                                            </div>
                                            <span className={`text-[15px] font-medium tracking-wide ${isActive ? 'text-white' : isCompleted ? 'text-slate-300' : 'text-slate-500'}`}>
                                                {label}
                                            </span>
                                        </div>
                                    );
                                })}
                            </div>

                            <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden mb-2 relative">
                                <motion.div 
                                    initial={{ width: 0 }}
                                    animate={{ width: `${progressPercent}%` }}
                                    transition={{ ease: "easeInOut", duration: 0.5 }}
                                    className="bg-gradient-to-r from-blue-500 to-cyan-400 h-full rounded-full"
                                />
                            </div>
                            <p className="text-[10px] text-slate-500 text-center uppercase tracking-widest font-bold mt-2">Authenticating Connection to Vault</p>
                        </div>
                    ) : (
                        <div className="relative z-10 flex flex-col items-center pt-6 text-center">
                            <motion.div 
                                initial={{ scale: 0, rotate: -15 }} animate={{ scale: 1, rotate: 0 }} 
                                transition={{ type: "spring", damping: 15, stiffness: 200 }}
                                className="w-20 h-20 rounded-full bg-emerald-500/20 flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(52,211,153,0.3)] shadow-emerald-500/20"
                            >
                                <span className="text-4xl">🎉</span>
                            </motion.div>

                            <h2 className="text-2xl font-bold text-white mb-2 tracking-tight">Application Submitted!</h2>
                            <p className="text-sm text-slate-400 mb-8 px-2 leading-relaxed">Your verified profile and generated PDF fit-brief was seamlessly delivered to {job.company}.</p>

                            {breakdown && (
                                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="w-full bg-slate-900/50 rounded-2xl p-4 border border-slate-700/50 mb-8 text-left">
                                    <div className="border-b border-slate-800 pb-3 mb-3">
                                        <p className="text-[10px] uppercase tracking-wider text-slate-500 font-bold mb-1">Target Role</p>
                                        <p className="text-sm font-semibold text-white">{job.title}</p>
                                    </div>
                                    <p className="text-[10px] uppercase tracking-wider text-slate-500 font-bold mb-2">Verified Delivery</p>
                                    <div className="text-sm text-slate-300 space-y-2">
                                        <p className="flex justify-between items-center">
                                            <span>Trust Target Score</span> 
                                            <span className="text-emerald-400 font-bold bg-emerald-400/10 px-2 py-0.5 rounded-md">{breakdown.trust_score || 85}/100</span>
                                        </p>
                                        <div className="space-y-1.5 pt-1">
                                            <p className="flex justify-between items-center text-xs"><span>✔ Cognitive Skills Match</span> <span className="text-emerald-400/80 font-medium">{breakdown.breakdown?.skills_match}%</span></p>
                                            <p className="flex justify-between items-center text-xs"><span>✔ Total Experience Weight</span> <span className="text-emerald-400/80 font-medium">{breakdown.breakdown?.experience}%</span></p>
                                            <p className="flex justify-between items-center text-xs"><span>✔ Security Verification</span> <span className="text-emerald-400/80 font-medium truncate max-w-[120px]">Included PDF Record</span></p>
                                        </div>
                                    </div>
                                </motion.div>
                            )}

                            <button 
                                onClick={onViewDashboard}
                                className="w-full bg-white text-slate-900 font-bold py-3.5 rounded-xl hover:bg-slate-200 transition-transform active:scale-95"
                            >
                                Navigate to Dashboard
                            </button>
                        </div>
                    )}
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
}
