import React from 'react';
import { motion } from 'framer-motion';

export function TeddyBear({ emotion = 'normal', className = '' }: { emotion?: 'normal'|'happy'|'sad'|'party'|'reading', className?: string }) {
  return (
    <div className={`relative ${className}`}>
      <motion.svg viewBox="0 0 100 120" className="w-full h-full drop-shadow-xl"
        animate={
          emotion === 'happy' ? { y: [-10, 0, -10], transition: { repeat: Infinity, duration: 0.5 } } :
          emotion === 'sad' ? { y: 5 } :
          { y: [-2, 2, -2], transition: { repeat: Infinity, duration: 2 } }
        }
      >
        {/* Body */}
        <circle cx="50" cy="85" r="28" fill="#A0522D" />
        
        {/* Arms */}
        <circle cx="20" cy="80" r="12" fill="#8B5A2B" />
        <circle cx="80" cy="80" r="12" fill="#8B5A2B" />

        {/* Legs */}
        <circle cx="35" cy="110" r="12" fill="#8B5A2B" />
        <circle cx="65" cy="110" r="12" fill="#8B5A2B" />
        
        {/* Ears */}
        <circle cx="25" cy="25" r="12" fill="#8B5A2B" />
        <circle cx="25" cy="25" r="7" fill="#FFB6C1" />
        <circle cx="75" cy="25" r="12" fill="#8B5A2B" />
        <circle cx="75" cy="25" r="7" fill="#FFB6C1" />
        
        {/* Head */}
        <circle cx="50" cy="45" r="30" fill="#A0522D" />
        
        {/* Snout */}
        <ellipse cx="50" cy="55" rx="15" ry="12" fill="#FFE4C4" />
        <circle cx="50" cy="50" r="4" fill="#333" />
        
        {/* Eyes */}
        <motion.circle cx="38" cy="40" r="3" fill="#333" 
           animate={emotion === 'sad' ? { r: 2 } : { r: 3 }} />
        <motion.circle cx="62" cy="40" r="3" fill="#333" 
           animate={emotion === 'sad' ? { r: 2 } : { r: 3 }} />
           
        {/* Smile/Frown */}
        {emotion === 'sad' ? (
          <path d="M45 60 Q50 55 55 60" stroke="#333" strokeWidth="2" fill="none" />
        ) : emotion === 'happy' ? (
          <path d="M43 55 Q50 65 57 55" stroke="#333" strokeWidth="2" fill="none" />
        ) : (
          <path d="M45 58 Q50 62 55 58" stroke="#333" strokeWidth="2" fill="none" />
        )}
        
        {/* Extras */}
        {emotion === 'party' && (
          <polygon points="35,15 65,15 50, -10" fill="#FFD700" />
        )}
        {emotion === 'reading' && (
          <path d="M30 80 L70 80 L65 95 L35 95 Z" fill="#FFF" stroke="#ccc" />
        )}
      </motion.svg>
    </div>
  )
}
