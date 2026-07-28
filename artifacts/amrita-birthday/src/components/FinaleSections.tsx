import React from 'react';
import { motion } from 'framer-motion';
import { TeddyBear } from './TeddyBear';
import { ArrowRight, RotateCcw } from 'lucide-react';

export function PCBSection({ onComplete }: { onComplete: () => void }) {
  return (
    <div className="relative w-full h-[100dvh] bg-[#2E8B57] flex flex-col items-center justify-center overflow-hidden">
      {/* Background PCB lines */}
      <div className="absolute inset-0 opacity-20 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#006400 2px, transparent 2px)', backgroundSize: '30px 30px' }} />
      
      <h2 className="font-display text-3xl md:text-5xl text-[#FFD700] mb-8 text-center z-10 drop-shadow-lg px-4 glow-gold">
        Our Sibling Bond = The Perfect Circuit
      </h2>
      
      <div className="relative w-64 h-64 md:w-96 md:h-96 z-10 mb-8">
        <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-[0_0_15px_#FFD700]">
          <motion.path 
            d="M 50,30 C 50,30 45,15 30,15 C 10,15 10,40 10,40 C 10,60 50,90 50,90 C 50,90 90,60 90,40 C 90,40 90,15 70,15 C 55,15 50,30 50,30 Z"
            fill="none" stroke="#FFD700" strokeWidth="2" strokeDasharray="300"
            initial={{ strokeDashoffset: 300 }} animate={{ strokeDashoffset: 0 }}
            transition={{ duration: 4, ease: "easeInOut" }}
          />
          {/* Decorative nodes */}
          <circle cx="30" cy="15" r="3" fill="#8A2BE2" className="animate-pulse" />
          <circle cx="70" cy="15" r="3" fill="#8A2BE2" className="animate-pulse" />
          <circle cx="50" cy="90" r="3" fill="#8A2BE2" className="animate-pulse" />
          <circle cx="10" cy="40" r="2" fill="#fff" />
          <circle cx="90" cy="40" r="2" fill="#fff" />
        </svg>
      </div>

      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3 }} className="text-center z-10 px-4">
        <p className="font-sans text-xl md:text-2xl text-white mb-4">"Like electrons in a circuit, our bond has no resistance."</p>
        <p className="font-sans text-lg text-[#FFD700] mb-2 font-semibold">You're the proton to my electron ⚛️</p>
        <p className="font-sans text-lg text-[#FFD700] mb-12 font-semibold">Our bond has infinite conductivity ⚡</p>
        
        <button onClick={onComplete} className="px-8 py-3 bg-[#FFD700] text-[#006400] font-bold rounded-full hover:scale-105 transition-transform flex items-center justify-center mx-auto gap-2 shadow-[0_0_20px_#FFD700] cursor-pointer">
          Complete Circuit <ArrowRight size={20} />
        </button>
      </motion.div>
    </div>
  )
}

export function Finale({ onReset }: { onReset: () => void }) {
  const finalePhotos = ['/photos/photo10.jpg', '/photos/photo11.jpg', '/photos/photo12.jpg', '/photos/photo13.jpg'];

  return (
    <div className="relative w-full h-[100dvh] bg-gradient-to-b from-background to-[#3a1b38] flex flex-col items-center justify-center overflow-hidden">
      {/* Snowfall / Stars */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({length: 40}).map((_, i) => (
          <motion.div key={i}
            initial={{ y: -10, x: Math.random() * window.innerWidth, opacity: Math.random() }}
            animate={{ y: window.innerHeight, opacity: 0 }}
            transition={{ duration: 5 + Math.random() * 5, repeat: Infinity, ease: "linear" }}
            className="absolute w-1 h-1 bg-white rounded-full shadow-[0_0_5px_#fff]"
          />
        ))}
      </div>

      <motion.h2 initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
        className="font-display text-2xl md:text-4xl text-center text-foreground px-4 mb-6 max-w-4xl leading-tight glow-text z-20"
      >
        May all the good things you've been waiting for finally find you this year, Amrita
      </motion.h2>

      <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", delay: 1 }}
        className="relative z-20 mt-4 mb-8"
      >
         <TeddyBear emotion="party" className="w-56 h-56 md:w-80 md:h-80" />
         <motion.div animate={{ scale: [1, 1.1, 1] }} transition={{ repeat: Infinity, duration: 1.5 }}
           className="absolute -bottom-10 -right-4"
         >
           <svg width="120" height="120" viewBox="0 0 100 100" className="drop-shadow-[0_0_30px_#8A2BE2]">
             <path d="M 50,30 C 50,30 45,15 30,15 C 10,15 10,40 10,40 C 10,60 50,90 50,90 C 50,90 90,60 90,40 C 90,40 90,15 70,15 C 55,15 50,30 50,30 Z" fill="#8A2BE2"/>
           </svg>
         </motion.div>
      </motion.div>

      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2 }}
        className="font-sans text-lg md:text-xl text-secondary text-center max-w-2xl px-4 mt-8 mb-4 z-20"
      >
        Happy Birthday, Amrita. You're my sister, my friend, my forever partner-in-crime.
      </motion.p>

      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3 }}
        className="font-cursive text-3xl md:text-5xl text-accent glow-gold text-center px-4 mb-12 z-20"
      >
        With all my love, your brother Pritakanshu Adak
      </motion.p>

      <motion.button initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 4 }}
        onClick={onReset}
        className="flex items-center gap-2 px-6 py-2 bg-background/80 border border-primary text-primary-foreground rounded-full hover:bg-primary/40 transition-colors z-20 cursor-pointer mb-24 md:mb-32"
      >
        <RotateCcw size={16} /> Replay
      </motion.button>

      {/* Infinite scrolling photo strip at bottom */}
      <div className="absolute bottom-0 w-full overflow-hidden h-32 md:h-48 opacity-40 pointer-events-none z-10 flex items-end pb-4 border-t border-primary/20">
        <motion.div 
          animate={{ x: ["0%", "-50%"] }} 
          transition={{ repeat: Infinity, ease: "linear", duration: 30 }}
          className="flex gap-4 w-[200%] h-[90%]"
        >
           {[...finalePhotos, ...finalePhotos, ...finalePhotos].map((src, i) => (
             <img key={i} src={src} className="h-full w-auto object-cover rounded-lg border border-primary/50" alt="" />
           ))}
        </motion.div>
      </div>
    </div>
  )
}
