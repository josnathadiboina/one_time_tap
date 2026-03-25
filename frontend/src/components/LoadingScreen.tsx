import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';
import { Cpu, Fingerprint, Globe2, ScanFace, CheckCircle2 } from 'lucide-react';

export default function LoadingScreen() {
  const navigate = useNavigate();
  const location = useLocation();
  const state = location.state || {};

  const [currentAction, setCurrentAction] = useState(0);

  const actions = [
    { text: "Securing connection...", icon: Fingerprint, color: "text-blue-400" },
    { text: "Fetching base profile...", icon: ScanFace, color: "text-purple-400" },
    { text: "Running smart inference...", icon: Cpu, color: "text-emerald-400" },
    { text: "Resolving geolocation...", icon: Globe2, color: "text-indigo-400" },
    { text: "Profile assembled.", icon: CheckCircle2, color: "text-teal-400" },
  ];

  useEffect(() => {
    let unmounted = false;
    const runSequence = async () => {
      for (let i = 0; i < actions.length; i++) {
        if (unmounted) return;
        setCurrentAction(i);
        // Wait longer on inference simply for the UI effect
        const delay = i === 2 ? 1500 : 700;
        await new Promise(r => setTimeout(r, delay));
      }

      if (unmounted) return;
      // Navigate to dashboard and construct the inferred smart profile
      const isEmail = state.email || '';
      const isEdu = isEmail.includes('.edu') || isEmail.includes('.ac.');
      
      navigate('/dashboard', {
        state: {
          name: state.name || "Alex User",
          email: state.email || "alex@example.com",
          phone: state.phone || "+1 555-0198",
          image: state.image || "https://i.pravatar.cc/150?img=11",
          country: state.phone?.startsWith('+44') ? "United Kingdom" : "United States",
          userType: isEdu ? "Student" : "Professional",
          dataSource: state.method === 'google' ? "Google + AI Inference" : "Phone + AI Inference"
        }
      });
    };

    runSequence();
    return () => { unmounted = true; };
  }, [navigate, state]);

  const CurrentIcon = actions[currentAction].icon;

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="flex flex-col items-center justify-center h-full bg-slate-900 z-30 relative overflow-hidden"
    >
        {/* Animated Background Rays */}
        <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute -top-[50%] -left-[50%] w-[200%] h-[200%] bg-[conic-gradient(from_0deg_at_50%_50%,rgba(168,85,247,0)_0deg,rgba(168,85,247,0.1)_180deg,rgba(168,85,247,0)_360deg)] opacity-50"
        />

        <div className="relative z-10 flex flex-col items-center">
            
            <div className="relative flex items-center justify-center w-32 h-32 mb-8">
                <svg className="absolute inset-0 w-full h-full text-purple-500/20" viewBox="0 0 100 100">
                    <circle className="stroke-current stroke-2" cx="50" cy="50" r="48" fill="none" />
                </svg>
                <motion.svg 
                    className="absolute inset-0 w-full h-full text-purple-500 -rotate-90" 
                    viewBox="0 0 100 100"
                >
                    <motion.circle 
                        className="stroke-current stroke-2 drop-shadow-[0_0_10px_rgba(168,85,247,0.8)]" 
                        cx="50" cy="50" r="48" fill="none"
                        strokeDasharray="301"
                        initial={{ strokeDashoffset: 301 }}
                        animate={{ strokeDashoffset: 301 - ((currentAction + 1) / actions.length) * 301 }}
                        transition={{ duration: 0.5 }}
                        strokeLinecap="round"
                    />
                </motion.svg>
                
                <motion.div
                    key={currentAction}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className={`w-16 h-16 rounded-2xl bg-slate-800 flex items-center justify-center border border-slate-700 shadow-2xl ${actions[currentAction].color}`}
                >
                    <CurrentIcon className="w-8 h-8" />
                </motion.div>
            </div>

            <motion.p 
                key={currentAction + "text"}
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="text-lg font-medium text-slate-300 font-mono tracking-wide"
            >
                {actions[currentAction].text}
            </motion.p>
        </div>
    </motion.div>
  );
}
