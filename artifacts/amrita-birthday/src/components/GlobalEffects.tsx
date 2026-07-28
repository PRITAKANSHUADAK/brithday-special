import React, { useEffect, useState, RefObject } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Music, Music4 } from 'lucide-react';

export function GlobalEffects({ audioRef }: { audioRef: RefObject<HTMLAudioElement | null> }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [trails, setTrails] = useState<{id: number, x: number, y: number}[]>([]);

  useEffect(() => {
    let timeout: NodeJS.Timeout;
    const handleMouseMove = (e: MouseEvent) => {
      if (Math.random() > 0.8) {
        setTrails(prev => [...prev, { id: Date.now(), x: e.clientX, y: e.clientY }].slice(-15));
      }
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const toggleAudio = () => {
    if (audioRef.current) {
      if (audioRef.current.paused) {
        audioRef.current.play();
        setIsPlaying(true);
      } else {
        audioRef.current.pause();
        setIsPlaying(false);
      }
    }
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    
    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);
    
    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);
    
    return () => {
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
    }
  }, [audioRef]);

  return (
    <>
      {/* Cursor Trails */}
      <div className="fixed inset-0 pointer-events-none z-[100] overflow-hidden">
        <AnimatePresence>
          {trails.map(t => (
            <motion.div key={t.id}
              initial={{ opacity: 1, scale: 1, x: t.x, y: t.y }}
              animate={{ opacity: 0, scale: 0, y: t.y - 50 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1 }}
              className="absolute w-3 h-3 bg-primary rounded-full blur-[2px]"
              style={{ boxShadow: '0 0 10px #8A2BE2' }}
            />
          ))}
        </AnimatePresence>
      </div>

      {/* Audio Toggle */}
      <motion.button 
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={toggleAudio}
        className="fixed bottom-6 left-6 z-[90] p-4 bg-card/80 backdrop-blur border border-primary rounded-full text-primary shadow-[0_0_15px_#8A2BE2] flex items-center justify-center cursor-pointer"
      >
        {isPlaying ? <Music size={24} className="animate-pulse" /> : <Music4 size={24} className="opacity-50" />}
      </motion.button>
    </>
  );
}
