import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface OneTapButtonProps {
  onSuccess: () => void;
}

export default function OneTapButton({ onSuccess }: OneTapButtonProps) {
  const [status, setStatus] = useState<"idle" | "authenticating" | "generating" | "success">("idle");

  const handleOneTap = async () => {
    setStatus("authenticating");
    
    try {
      // Prompt biometric / passkey via WebAuthn
      // The below is a mock of navigator.credentials.get for the UI flow
      if (window.PublicKeyCredential) {
        // Typically: await navigator.credentials.get({ publicKey: ... })
        await new Promise(resolve => setTimeout(resolve, 1500)); 
      } else {
        await new Promise(resolve => setTimeout(resolve, 1000));
      }

      setStatus("generating");
      
      // Simulate backend generation of TLAT Vault & PDF Brief
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      setStatus("success");
      setTimeout(() => onSuccess(), 1000);
      
    } catch (err) {
      console.error(err);
      setStatus("idle");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center space-y-4 my-6">
      <AnimatePresence mode="wait">
        {status === "idle" && (
          <motion.button
            key="idleBtn"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleOneTap}
            className="relative px-8 py-4 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full font-bold text-white shadow-[0_0_20px_rgba(168,85,247,0.4)] overflow-hidden group"
          >
            <div className="absolute inset-0 bg-white/20 group-hover:translate-x-full transition-transform duration-500 ease-in-out -skew-x-12 -translate-x-full" />
            <span className="flex items-center space-x-2 relative z-10">
               <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 11c0 3.517-1.009 6.799-2.753 9.571m-3.44-2.04l.054-.09A13.916 13.916 0 008 11a4 4 0 118 0c0 1.017-.07 2.019-.203 3m-2.118 6.844A21.88 21.88 0 0015.171 17m3.839 1.132c.645-2.266.99-4.659.99-7.132A8 8 0 008 4.07M3 15.364c.64-1.319 1-2.8 1-4.364 0-1.457.39-2.823 1.07-4" /></svg>
               <span>One-Tap Apply</span>
            </span>
          </motion.button>
        )}

        {status === "authenticating" && (
          <motion.div
            key="authStatus"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex items-center space-x-3 text-purple-200"
          >
            <div className="w-5 h-5 border-2 border-purple-500 border-t-transparent rounded-full animate-spin" />
            <span>Verifying Face/Touch ID...</span>
          </motion.div>
        )}

        {status === "generating" && (
          <motion.div
            key="generateStatus"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center space-y-2 text-indigo-300"
          >
            <div className="flex space-x-2">
              <motion.div animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }} transition={{ repeat: Infinity, duration: 1 }} className="w-3 h-3 bg-indigo-500 rounded-full" />
              <motion.div animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }} transition={{ repeat: Infinity, duration: 1, delay: 0.2 }} className="w-3 h-3 bg-purple-500 rounded-full" />
              <motion.div animate={{ scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }} transition={{ repeat: Infinity, duration: 1, delay: 0.4 }} className="w-3 h-3 bg-pink-500 rounded-full" />
            </div>
            <span className="text-sm font-medium animate-pulse">Securing Vault & Generating Insights...</span>
          </motion.div>
        )}

        {status === "success" && (
          <motion.div
            key="successStatus"
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="flex items-center space-x-2 text-green-400 font-bold"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
            <span>Vault Opened Successfully!</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
