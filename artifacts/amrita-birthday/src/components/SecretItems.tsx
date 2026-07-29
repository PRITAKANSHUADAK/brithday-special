import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, Mail, Disc, X, Play, Pause, Sparkles } from 'lucide-react';
import { TeddyBear } from './TeddyBear';

export function SecretItemsHub({ onComplete }: { onComplete: () => void }) {
  const [viewed, setViewed] = useState({ camera: false, letter: false, music: false });
  const [activeItem, setActiveItem] = useState<'camera' | 'letter' | 'music' | null>(null);

  const handleClose = (item: 'camera' | 'letter' | 'music') => {
    setViewed(prev => ({ ...prev, [item]: true }));
    setActiveItem(null);
  };

  const allViewed = viewed.camera && viewed.letter && viewed.music;

  return (
    <div className="relative w-full h-[100dvh] flex flex-col items-center justify-center bg-background overflow-hidden">
      <h2 className="font-display text-3xl md:text-5xl text-primary mb-12 text-center glow-text z-10 px-4">
        Click on each item to open your surprises, Amrita
      </h2>

      <div className="flex flex-wrap justify-center gap-8 md:gap-16 z-10">
        <ItemBtn icon={<Camera size={48}/>} label="Memory Gallery" onClick={() => setActiveItem('camera')} viewed={viewed.camera} />
        <ItemBtn icon={<Mail size={48}/>} label="Brother's Letter" onClick={() => setActiveItem('letter')} viewed={viewed.letter} />
        <ItemBtn icon={<Disc size={48}/>} label="Our Song" onClick={() => setActiveItem('music')} viewed={viewed.music} />
      </div>

      <AnimatePresence>
        {activeItem === 'camera' && <MemoryGallery onClose={() => handleClose('camera')} />}
        {activeItem === 'letter' && <LoveLetter onClose={() => handleClose('letter')} />}
        {activeItem === 'music' && <MusicPlayer onClose={() => handleClose('music')} />}
      </AnimatePresence>

      <AnimatePresence>
        {allViewed && (
          <motion.button
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="absolute bottom-12 px-8 py-4 bg-primary text-primary-foreground rounded-full font-bold shadow-[0_0_20px_#8A2BE2] z-10 cursor-pointer hover:scale-105 transition-transform"
            onClick={onComplete}
          >
            Next Surprise
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}

function ItemBtn({ icon, label, onClick, viewed }: any) {
  return (
    <motion.button
      whileHover={{ scale: 1.1, y: -10 }}
      whileTap={{ scale: 0.9 }}
      onClick={onClick}
      className={`flex flex-col items-center gap-4 cursor-pointer ${viewed ? 'opacity-60' : 'opacity-100'}`}
    >
      <div className="p-6 rounded-full bg-card border border-primary text-secondary shadow-[0_0_15px_#8A2BE2]">
        {icon}
      </div>
      <span className="font-sans font-semibold text-secondary">{label}</span>
    </motion.button>
  )
}

function MemoryGallery({ onClose }: { onClose: () => void }) {
  const photos = [
    { src: '/photos/photo1.jpg', caption: 'The early days... always smiling together.' },
    { src: '/photos/photo2.jpg', caption: 'Through thick and thin.' },
    { src: '/photos/photo3.jpg', caption: 'Partners in crime since day one.' },
    { src: '/photos/photo4.jpg', caption: 'You always knew how to make me laugh.' },
    { src: '/photos/photo5.jpg', caption: 'Growing up but never growing apart.' },
    { src: '/photos/photo6.jpg', caption: 'A bond that only gets stronger.' },
    { src: '/photos/photo7.jpg', caption: 'My sister, my best friend.' },
  ];
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}
      className="fixed inset-0 z-[80] bg-background/95 backdrop-blur flex flex-col items-center p-8 overflow-y-auto"
    >
      <button onClick={onClose} className="absolute top-8 right-8 text-foreground hover:text-secondary cursor-pointer"><X size={32}/></button>
      <h2 className="font-display text-4xl text-secondary mb-8 text-center mt-8 glow-text">Moments With My Sister</h2>
      
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-5xl w-full pb-24">
        {photos.map((p, i) => (
          <motion.div key={i} whileHover={{ y: -10, boxShadow: '0 0 20px #8A2BE2' }}
            className="aspect-square bg-card rounded-xl overflow-hidden cursor-pointer relative group border border-primary/20"
            onClick={() => setSelected(i)}
          >
            <img src={p.src} className="w-full h-full object-cover transition-transform group-hover:scale-110" alt="Memory" />
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {selected !== null && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[90] bg-black/90 flex flex-col items-center justify-center p-4 cursor-pointer"
            onClick={() => setSelected(null)}
          >
            <img src={photos[selected].src} className="max-w-full max-h-[70vh] rounded-lg shadow-2xl mb-6 border border-primary/50" alt="Selected" />
            <p className="font-cursive text-3xl text-primary text-center glow-text">{photos[selected].caption}</p>
          </motion.div>
        )}
      </AnimatePresence>
      <div className="absolute bottom-4 left-4"><TeddyBear emotion="happy" className="w-24 h-24" /></div>
    </motion.div>
  )
}

function LoveLetter({ onClose }: { onClose: () => void }) {
  const [opened, setOpened] = useState(false);
  
  return (
    <motion.div initial={{ opacity: 0, y: '100%' }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: '100%' }}
      className="fixed inset-0 z-[80] bg-[#2a1b3d] flex flex-col items-center justify-center p-4 overflow-hidden"
    >
      <button onClick={onClose} className="absolute top-8 right-8 text-foreground hover:text-secondary z-50 cursor-pointer"><X size={32}/></button>
      
      {!opened ? (
        <motion.div onClick={() => setOpened(true)} className="cursor-pointer group relative">
          <motion.div whileHover={{ scale: 1.05 }} className="w-64 h-48 bg-primary rounded-lg shadow-[0_0_30px_#8A2BE2] flex items-center justify-center relative overflow-hidden">
             <div className="absolute inset-0 border-t-[96px] border-t-white/20 border-l-[128px] border-l-transparent border-r-[128px] border-r-transparent rounded-t-lg z-10" />
             <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform z-20">
               <span className="font-cursive text-2xl text-background">Open</span>
             </div>
          </motion.div>
        </motion.div>
      ) : (
        <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="max-w-2xl w-full bg-[#fdfbf7] p-8 md:p-12 rounded-xl shadow-[0_0_50px_#8A2BE2] relative overflow-y-auto max-h-[80vh] text-slate-800">
          <div className="absolute top-4 left-4 text-primary opacity-20"><Sparkles size={48}/></div>
          <div className="absolute bottom-4 right-4 text-secondary opacity-20"><Sparkles size={48}/></div>
          
          <h3 className="font-cursive text-4xl text-primary mb-6">Happy Birthday, Amrita! 🎉💙</h3>
          <div className="font-cursive text-2xl space-y-6 leading-relaxed">
            <p>Dear Amrita,</p>
            <p>Wishing you a very Happy Birthday! 🎂✨</p>
            <p>May God bless you with good health, endless happiness, success, and countless beautiful memories. I hope every dream you have comes true and that you always have reasons to smile.</p>
            <p>Meeting you during my first year was truly a wonderful experience. Even though you're my junior, you've always felt like a younger sister to me. Your kind heart, humble nature, positive attitude, and the way you treat everyone with respect make you a genuinely special person. People like you are rare, and I hope you never lose these beautiful qualities.</p>
            <p>On your special day, I just want you to know that I'll always wish the best for you. Keep believing in yourself, keep working hard, and never stop chasing your dreams. I have no doubt that you'll achieve great things in life.</p>
            <p>No matter where life takes us, remember that you'll always have an elder brother who genuinely cares about your happiness and well-being. Whenever you need support, advice, or even someone to listen, I'll always be there for you.</p>
            <p>Thank you for being such a wonderful person. Stay kind, stay humble, keep smiling, and continue spreading positivity wherever you go.</p>
            <p>Once again, Happy Birthday, Little Sister! 🥳🎈</p>
            <p>May this new year of your life be filled with love, laughter, peace, and countless blessings.</p>
            <p className="text-right mt-8 font-bold text-primary">With lots of love and best wishes,<br/>Your Elder Brother,<br/>Pritakanshu Adak ❤️</p>
          </div>
          <div className="mt-8 flex justify-center"><TeddyBear emotion="reading" className="w-32 h-32" /></div>
        </motion.div>
      )}
    </motion.div>
  )
}

function MusicPlayer({ onClose }: { onClose: () => void }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  
  useEffect(() => {
    audioRef.current = document.getElementById('bgAudio') as HTMLAudioElement;
    if (audioRef.current) {
      setIsPlaying(!audioRef.current.paused);
      
      const handlePlay = () => setIsPlaying(true);
      const handlePause = () => setIsPlaying(false);
      
      audioRef.current.addEventListener('play', handlePlay);
      audioRef.current.addEventListener('pause', handlePause);
      
      return () => {
        audioRef.current?.removeEventListener('play', handlePlay);
        audioRef.current?.removeEventListener('pause', handlePause);
      }
    }
  }, []);

  const toggle = () => {
    if (audioRef.current) {
      if (audioRef.current.paused) audioRef.current.play();
      else audioRef.current.pause();
    }
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-[80] bg-background/80 backdrop-blur-md flex flex-col items-center justify-center p-4"
    >
      <button onClick={onClose} className="absolute top-8 right-8 text-foreground hover:text-secondary cursor-pointer"><X size={32}/></button>
      
      <div className="bg-card border-4 border-primary rounded-3xl p-8 max-w-md w-full shadow-[0_0_50px_#8A2BE2] flex flex-col items-center">
        <h2 className="font-display text-3xl text-secondary mb-2 text-center glow-text">Drama Queen</h2>
        <h3 className="font-sans text-sm text-muted-foreground mb-8 text-center uppercase tracking-widest">Our Sibling Anthem</h3>
        
        {/* Cassette UI */}
        <div className="w-full h-40 bg-zinc-800 rounded-xl mb-8 relative flex items-center justify-center gap-8 border-2 border-zinc-700 shadow-inner">
           {/* Reels */}
           <motion.div animate={{ rotate: isPlaying ? 360 : 0 }} transition={{ repeat: Infinity, duration: 2, ease: "linear" }} className="w-16 h-16 rounded-full border-4 border-zinc-600 flex items-center justify-center bg-zinc-900/50">
             <div className="w-4 h-4 bg-zinc-900 rounded-full" />
           </motion.div>
           <motion.div animate={{ rotate: isPlaying ? 360 : 0 }} transition={{ repeat: Infinity, duration: 2, ease: "linear" }} className="w-16 h-16 rounded-full border-4 border-zinc-600 flex items-center justify-center bg-zinc-900/50">
             <div className="w-4 h-4 bg-zinc-900 rounded-full" />
           </motion.div>
           <div className="absolute bottom-2 w-3/4 h-8 bg-zinc-900 rounded-md opacity-80" />
           {/* Tape label */}
           <div className="absolute top-2 w-3/4 h-8 bg-primary/20 rounded text-center text-xs text-primary pt-1 font-mono">Side A - Amrita</div>
        </div>

        {/* Visualizer */}
        <div className="flex gap-1 h-16 items-end mb-8 w-full justify-center px-4">
          {Array.from({length: 15}).map((_, i) => (
            <motion.div key={i}
              animate={isPlaying ? { height: ['10%', '100%', '30%', '80%', '20%'] } : { height: '10%' }}
              transition={{ repeat: Infinity, duration: 0.5 + Math.random(), ease: "easeInOut" }}
              className="w-full max-w-[12px] bg-primary rounded-t-sm"
              style={{ boxShadow: isPlaying ? '0 0 10px #8A2BE2' : 'none' }}
            />
          ))}
        </div>

        <button onClick={toggle} className="w-16 h-16 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center hover:scale-110 transition-transform shadow-[0_0_15px_#FF69B4] cursor-pointer">
          {isPlaying ? <Pause size={32} /> : <Play size={32} className="ml-1" />}
        </button>
      </div>
    </motion.div>
  )
}
