import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TeddyBear } from './TeddyBear';
import { ArrowRight } from 'lucide-react';

export function HeroSection({ onComplete }: { onComplete: () => void }) {
  const [flowers, setFlowers] = useState<{x: number, y: number, id: number, type: number}[]>([]);
  
  const handleClick = (e: React.MouseEvent) => {
    if (flowers.length >= 4) return;
    setFlowers([...flowers, { x: e.clientX, y: e.clientY, id: Date.now(), type: Math.floor(Math.random() * 4) }]);
  };

  useEffect(() => {
    if (flowers.length >= 4) {
      const t = setTimeout(onComplete, 3000);
      return () => clearTimeout(t);
    }
  }, [flowers.length, onComplete]);

  return (
    <div className="relative w-full h-[100dvh] bg-background overflow-hidden cursor-crosshair" onClick={handleClick}>
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-30 mix-blend-screen" />
      
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
        className="absolute top-1/4 left-0 w-full text-center pointer-events-none px-4"
      >
        <h1 className="font-display text-4xl md:text-6xl text-accent glow-gold mb-4">Click anywhere to plant a flower for Amrita...</h1>
        <p className="font-sans text-secondary text-xl">({flowers.length}/4 flowers planted)</p>
      </motion.div>

      {flowers.map(f => (
        <Flower key={f.id} x={f.x} y={f.y} type={f.type} />
      ))}
    </div>
  )
}

function Flower({ x, y, type }: { x: number, y: number, type: number }) {
  const colors = ['#FF69B4', '#9370DB', '#FFD700', '#FFB6C1'];
  const color = colors[type % colors.length];
  const stemHeight = window.innerHeight - y;

  return (
    <motion.div 
      initial={{ height: 0 }} 
      animate={{ height: stemHeight }}
      className="absolute bottom-0 flex flex-col items-center justify-end pointer-events-none"
      style={{ left: x - 15, width: 30 }}
    >
      <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.2 }} className="mb-[-10px] z-10 drop-shadow-md">
        <svg width="40" height="40" viewBox="0 0 40 40">
           <circle cx="20" cy="20" r="15" fill={color} opacity="0.8" />
           <circle cx="20" cy="20" r="10" fill={color} />
           <circle cx="20" cy="20" r="5" fill="#FFF" />
        </svg>
      </motion.div>
      <div className="w-1.5 h-full bg-green-500 rounded-t-full shadow-[0_0_10px_#2E8B57]" />
    </motion.div>
  )
}

export function PasswordGate({ onComplete }: { onComplete: () => void }) {
  const [pwd, setPwd] = useState('');
  const [error, setError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (pwd === '3007') {
      onComplete();
    } else {
      setError(true);
      setTimeout(() => setError(false), 500);
      setPwd('');
    }
  };

  return (
    <div className="relative w-full h-[100dvh] flex items-center justify-center bg-background p-4">
      <motion.form 
        animate={error ? { x: [-10, 10, -10, 10, 0] } : {}}
        transition={{ duration: 0.4 }}
        onSubmit={handleSubmit}
        className="bg-card border border-primary p-8 rounded-2xl shadow-[0_0_30px_rgba(138,43,226,0.3)] max-w-md w-full text-center relative z-10"
      >
        <h2 className="font-display text-2xl text-foreground mb-6">Enter the password to unlock Amrita's surprise</h2>
        <input 
          type="password" 
          value={pwd} 
          onChange={e => setPwd(e.target.value)}
          className="w-full bg-background border-b-2 border-primary text-center text-4xl text-secondary py-2 mb-6 focus:outline-none focus:border-accent font-mono tracking-[0.5em]"
          autoFocus
        />
        {error && <p className="text-destructive mb-4">Nice try, but you're not family!</p>}
        <button type="submit" className="w-full py-3 bg-primary text-primary-foreground rounded-lg font-bold hover:bg-primary/80 transition-colors cursor-pointer">
          Unlock
        </button>
      </motion.form>
    </div>
  )
}

export function YesNoSection({ onComplete }: { onComplete: () => void }) {
  const [state, setState] = useState<'ask'|'yes'|'no'>('ask');

  return (
    <div className="relative w-full h-[100dvh] flex flex-col items-center justify-center p-4 overflow-hidden"
         style={{ background: 'repeating-linear-gradient(45deg, #fdfbf7, #fdfbf7 20px, #e6e6fa 20px, #e6e6fa 40px)' }}>
      {state === 'yes' && <Confetti />}
      
      <motion.div 
        key={state}
        initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
        className="bg-white/80 backdrop-blur p-8 rounded-3xl shadow-xl flex flex-col items-center text-center max-w-lg z-10 border border-purple-200"
      >
        <TeddyBear emotion={state === 'no' ? 'sad' : state === 'yes' ? 'happy' : 'normal'} className="mb-6 w-48 h-48" />
        
        {state === 'ask' && (
          <>
            <h2 className="font-cursive text-4xl text-primary mb-8 leading-relaxed">Hey Amrita! Your brother made something special... do you wanna see it?</h2>
            <div className="flex gap-4 w-full">
              <button onClick={() => setState('yes')} className="flex-1 py-4 bg-primary text-white rounded-xl font-bold text-xl hover:scale-105 transition-transform shadow-[0_5px_15px_rgba(138,43,226,0.4)] cursor-pointer">YES!</button>
              <button onClick={() => setState('no')} className="flex-1 py-4 bg-gray-200 text-gray-700 rounded-xl font-bold text-xl hover:bg-gray-300 transition-colors cursor-pointer">No</button>
            </div>
          </>
        )}

        {state === 'yes' && (
          <>
            <h2 className="font-display text-3xl text-secondary mb-8">That's my sister!</h2>
            <button onClick={onComplete} className="w-full py-4 bg-accent text-accent-foreground rounded-xl font-bold text-xl hover:scale-105 transition-transform cursor-pointer">Click to continue</button>
          </>
        )}

        {state === 'no' && (
          <>
            <h2 className="font-display text-2xl text-destructive mb-8">SERIOUSLY!? How dare you say no to your brother hmph</h2>
            <button onClick={() => setState('ask')} className="w-full py-4 bg-gray-800 text-white rounded-xl font-bold text-xl hover:scale-105 transition-transform cursor-pointer">Go back and fix it</button>
          </>
        )}
      </motion.div>
    </div>
  )
}

function Confetti() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
      {Array.from({ length: 100 }).map((_, i) => (
        <motion.div
          key={i}
          initial={{ y: -50, x: Math.random() * window.innerWidth, opacity: 1 }}
          animate={{ y: window.innerHeight, x: Math.random() * window.innerWidth + (Math.random() * 200 - 100), rotate: 360, opacity: 0 }}
          transition={{ duration: 1 + Math.random() * 3, ease: "easeOut" }}
          className="absolute w-3 h-3 rounded-sm"
          style={{ backgroundColor: ['#8A2BE2', '#FFB6C1', '#FFD700', '#00FA9A'][Math.floor(Math.random() * 4)] }}
        />
      ))}
    </div>
  )
}

export function BirthdaySplash({ onComplete }: { onComplete: () => void }) {
  const letters = "HAPPY BIRTHDAY AMRITA".split("");

  return (
    <div className="relative w-full h-[100dvh] bg-background flex flex-col items-center justify-center p-4 overflow-hidden">
      {/* Floating balloons background */}
      <div className="absolute inset-0 pointer-events-none">
         {Array.from({length: 15}).map((_, i) => (
           <motion.div key={i}
             initial={{ y: window.innerHeight + 100, x: Math.random() * window.innerWidth }}
             animate={{ y: -200 }}
             transition={{ duration: 10 + Math.random() * 10, repeat: Infinity, ease: "linear" }}
             className="absolute w-16 h-20 rounded-[50%] opacity-40 shadow-lg flex justify-center"
             style={{ backgroundColor: ['#8A2BE2', '#FFB6C1', '#FFD700'][i % 3] }}
           >
             <div className="absolute -bottom-10 w-[1px] h-10 bg-white/50" />
           </motion.div>
         ))}
      </div>

      <div className="flex flex-nowrap justify-center mb-12 z-10 px-4 w-full">
        {letters.map((char, i) => (
          <motion.span
            key={i}
            initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1, type: "spring" }}
            className={`font-display text-2xl sm:text-4xl md:text-6xl font-bold ${char === ' ' ? 'w-2 sm:w-3 md:w-5 shrink-0' : 'shrink-0'} bg-clip-text text-transparent bg-gradient-to-br from-primary to-accent inline-block`}
            style={{ textShadow: '0 5px 15px rgba(138,43,226,0.3)' }}
          >
            {char}
          </motion.span>
        ))}
      </div>

      <div className="flex flex-col md:flex-row items-center gap-12 z-10">
        <motion.div 
          initial={{ rotate: -10, scale: 0.8 }} animate={{ rotate: -5, scale: 1 }} transition={{ delay: 2, type: "spring" }}
          whileHover={{ rotate: 0, scale: 1.05 }}
          className="bg-white p-4 pb-12 rounded-sm shadow-2xl relative"
        >
          <img src="/photos/photo9.jpg" alt="Amrita" className="w-64 h-64 object-cover object-center bg-gray-200" />
          <div className="absolute bottom-3 w-full text-center text-gray-400 font-cursive text-xl left-0">Our Memories</div>
        </motion.div>

        <motion.div initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 2.5 }} className="relative">
          <TeddyBear emotion="party" className="w-48 h-48" />
          {/* Cake */}
          <div className="absolute -bottom-4 -left-4 w-16 h-12 bg-pink-300 rounded-lg border-b-4 border-pink-400 flex justify-center">
            {/* Candle */}
            <div className="w-2 h-6 bg-white -mt-4 relative">
               <motion.div animate={{ scale: [1, 1.2, 1], opacity: [0.8, 1, 0.8] }} transition={{ repeat: Infinity, duration: 0.2 }} className="absolute -top-3 -left-1 w-4 h-4 bg-orange-400 rounded-full blur-[2px]" />
            </div>
          </div>
        </motion.div>
      </div>

      <motion.button initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 4 }}
        onClick={onComplete}
        className="absolute bottom-8 right-8 px-6 py-3 bg-secondary text-secondary-foreground font-bold rounded-full flex items-center gap-2 hover:scale-110 transition-transform shadow-[0_0_15px_#FF69B4] z-20 cursor-pointer"
      >
        Next <ArrowRight size={20} />
      </motion.button>
    </div>
  )
}
