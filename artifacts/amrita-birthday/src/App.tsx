import React, { useState, useRef, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

import { GlobalEffects } from '@/components/GlobalEffects';
import { HeroSection, PasswordGate, YesNoSection, BirthdaySplash } from '@/components/Sections';
import { SecretItemsHub } from '@/components/SecretItems';
import { PCBSection, Finale } from '@/components/FinaleSections';

const variants = {
  enter: { opacity: 0 },
  center: { opacity: 1 },
  exit: { opacity: 0 }
};

export default function App() {
  const [step, setStep] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  // Play audio on first interaction if possible
  useEffect(() => {
    const handleFirstClick = () => {
      if (audioRef.current && audioRef.current.paused && step > 0) {
        audioRef.current.play().catch(() => {});
      }
      window.removeEventListener('click', handleFirstClick);
    };
    window.addEventListener('click', handleFirstClick);
    return () => window.removeEventListener('click', handleFirstClick);
  }, [step]);

  return (
    <div className="min-h-[100dvh] w-full bg-background text-foreground overflow-x-hidden font-sans">
      <GlobalEffects audioRef={audioRef} />
      
      <AnimatePresence mode="wait">
        <motion.div 
          key={step} 
          variants={variants} initial="enter" animate="center" exit="exit" transition={{ duration: 0.8 }}
          className="w-full min-h-[100dvh] flex flex-col"
        >
          {step === 0 && <HeroSection onComplete={() => setStep(1)} />}
          {step === 1 && <PasswordGate onComplete={() => setStep(2)} />}
          {step === 2 && <YesNoSection onComplete={() => setStep(3)} />}
          {step === 3 && <BirthdaySplash onComplete={() => setStep(4)} />}
          {step === 4 && <SecretItemsHub onComplete={() => setStep(5)} />}
          {step === 5 && <PCBSection onComplete={() => setStep(6)} />}
          {step === 6 && <Finale onReset={() => setStep(0)} />}
        </motion.div>
      </AnimatePresence>

      <audio id="bgAudio" src="/audio/song.mp3" loop ref={audioRef} />
    </div>
  );
}
