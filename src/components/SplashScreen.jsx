import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function SplashScreen({ onComplete }) {
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 400);
    const t2 = setTimeout(() => setPhase(2), 900);
    const t3 = setTimeout(() => setPhase(3), 1400);
    const t4 = setTimeout(() => setPhase(4), 1900);
    const t5 = setTimeout(() => onComplete(), 3000);
    return () => [t1,t2,t3,t4,t5].forEach(clearTimeout);
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-[9999] flex items-center justify-center flex-col overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #0A0E1A 0%, #0F172A 50%, #0A0E1A 100%)' }}
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.8, ease: 'easeInOut' }}
    >
      {/* Background subtle grid */}
      <div className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: 'linear-gradient(#D4AF37 1px, transparent 1px), linear-gradient(90deg, #D4AF37 1px, transparent 1px)',
          backgroundSize: '60px 60px'
        }}
      />

      {/* Ambient glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-96 h-96 rounded-full opacity-10" style={{ background: 'radial-gradient(circle, #D4AF37, transparent 70%)' }} />
      </div>

      <div className="relative flex flex-col items-center gap-5 px-4 text-center">

        {/* Golden line */}
        <AnimatePresence>
          {phase >= 1 && (
            <motion.div
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 120, opacity: 1 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="h-[2px] mb-2"
              style={{ background: 'linear-gradient(90deg, transparent, #D4AF37, transparent)' }}
            />
          )}
        </AnimatePresence>

        {/* Initials */}
        <AnimatePresence>
          {phase >= 1 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: 'backOut' }}
              className="flex gap-3 mb-1"
            >
              {['J', 'G'].map((letter, i) => (
                <motion.span
                  key={letter}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.15, duration: 0.4 }}
                  className="text-4xl font-black"
                  style={{ color: '#D4AF37', fontFamily: 'Georgia, serif', textShadow: '0 0 30px rgba(212,175,55,0.5)' }}
                >
                  {letter}
                </motion.span>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Name */}
        <AnimatePresence>
          {phase >= 2 && (
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-4xl sm:text-5xl font-bold text-white tracking-wide"
              style={{ fontFamily: 'Georgia, serif' }}
            >
              Jai Ganesh S
            </motion.h1>
          )}
        </AnimatePresence>

        {/* Role */}
        <AnimatePresence>
          {phase >= 3 && (
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-lg font-medium"
              style={{ color: '#D4AF37', letterSpacing: '0.1em' }}
            >
              Machine Learning Developer
            </motion.p>
          )}
        </AnimatePresence>

        {/* Tagline */}
        <AnimatePresence>
          {phase >= 4 && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="text-sm text-slate-400 tracking-widest uppercase"
            >
              Building Intelligent Digital Solutions
            </motion.p>
          )}
        </AnimatePresence>

        {/* Bottom line */}
        <AnimatePresence>
          {phase >= 1 && (
            <motion.div
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 80, opacity: 0.6 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="h-[1px] mt-2"
              style={{ background: 'linear-gradient(90deg, transparent, #D4AF37, transparent)' }}
            />
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
