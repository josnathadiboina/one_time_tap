import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

export default function FlashChallenge() {
  const navigate = useNavigate();
  const [timeLeft, setTimeLeft] = useState(60);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [status, setStatus] = useState<"playing" | "success" | "failed">("playing");

  const question = "What is the primary advantage of Virtual DOM in React?";
  const options = [
    "It directly manipulates the browser DOM faster.",
    "It caches state variables automatically.",
    "It minimizes expensive reflows by diffing memory trees.",
    "It removes the need for CSS styling."
  ];

  // Logic to tick timer
  useEffect(() => {
    if (status !== "playing" || timeLeft <= 0) {
      if (timeLeft <= 0 && status === "playing") setStatus("failed");
      return;
    }
    const timer = setInterval(() => setTimeLeft(prev => prev - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft, status]);

  const handleSubmit = () => {
    if (selectedAnswer === 2) {
       setStatus("success");
       setTimeout(() => navigate('/dashboard'), 2500);
    } else {
       setStatus("failed");
       setTimeout(() => setStatus("playing"), 2000); // give them another try or route away
    }
  };

  return (
    <div className="w-full flex-1 flex flex-col items-center justify-center p-6 text-white text-center">
      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="max-w-md w-full glass-panel p-8 rounded-3xl"
      >
        
        {status === "playing" ? (
          <>
            <div className="flex justify-between items-center mb-6">
              <span className="text-xs uppercase tracking-wider text-purple-300 font-bold">Tech Challenge</span>
              <span className={`font-mono text-xl ${timeLeft <= 10 ? 'text-red-400 animate-pulse' : 'text-blue-300'}`}>00:{timeLeft < 10 ? `0${timeLeft}` : timeLeft}</span>
            </div>
            
            <h2 className="text-xl font-medium mb-8 leading-snug">{question}</h2>

            <div className="space-y-3">
              {options.map((opt, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedAnswer(idx)}
                  className={`w-full p-4 rounded-xl text-left transition-all duration-300 ${selectedAnswer === idx ? 'bg-indigo-500 border border-indigo-400 shadow-[0_0_15px_rgba(99,102,241,0.5)]' : 'bg-black/30 border border-white/10 hover:border-purple-500'}`}
                >
                  {opt}
                </button>
              ))}
            </div>

            <button 
              onClick={handleSubmit}
              disabled={selectedAnswer === null}
              className="mt-8 w-full py-4 rounded-full font-bold bg-white text-purple-900 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-100 transition-colors"
            >
              Submit Verification
            </button>
          </>
        ) : status === "success" ? (
           <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="py-12 flex flex-col items-center space-y-4">
             <div className="w-16 h-16 rounded-full bg-green-500 flex items-center justify-center">
               <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg>
             </div>
             <h2 className="text-2xl font-bold">Verified Expertise!</h2>
             <p className="text-sm text-green-200">Your profile trust score has increased.</p>
           </motion.div>
        ) : (
           <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="py-12 flex flex-col items-center space-y-4">
             <div className="w-16 h-16 rounded-full bg-red-500 flex items-center justify-center">
               <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M6 18L18 6M6 6l12 12" /></svg>
             </div>
             <h2 className="text-2xl font-bold">Verification Failed</h2>
             <p className="text-sm text-red-200">Time ran out or incorrect answer.</p>
           </motion.div>
        )}

      </motion.div>
    </div>
  );
}
