import { useState, useEffect, useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { FiArrowRight, FiDownload, FiMail, FiGithub, FiLinkedin } from 'react-icons/fi';

const TYPEWRITER_TEXTS = [
  'Aspiring Machine Learning Engineer',
  'Machine Learning Developer',
  'AI & Data Science Enthusiast',
  'Problem Solver',
  'AI Solutions Builder',
  'Tech Enthusiast',
];

const FLOATING_KEYWORDS = [
  'React','JavaScript','Scikit-learn','Machine Learning','MongoDB',
  'SQL','Data Science','NLP','Git','GitHub','DSA','Python','Node.js',
];

function useTypewriter(texts) {
  const [idx, setIdx] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = texts[idx];
    let timeout;
    if (!deleting) {
      if (displayed.length < current.length) {
        timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 55);
      } else {
        timeout = setTimeout(() => setDeleting(true), 2000);
      }
    } else {
      if (displayed.length > 0) {
        timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 30);
      } else {
        setDeleting(false);
        setIdx((idx + 1) % texts.length);
      }
    }
    return () => clearTimeout(timeout);
  }, [displayed, deleting, idx, texts]);

  return displayed;
}

export default function Hero() {
  const typed = useTypewriter(TYPEWRITER_TEXTS);
  const imgRef = useRef(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 80, damping: 20 });
  const sy = useSpring(my, { stiffness: 80, damping: 20 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    mx.set((e.clientX - cx) / 25);
    my.set((e.clientY - cy) / 25);
  };

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-16 overflow-hidden">
      {/* Floating keywords */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {FLOATING_KEYWORDS.map((kw, i) => {
          const left = (i * 41 + 5) % 88;
          const top = (i * 67 + 13) % 85;
          const delay = i * 0.6;
          const dur = 8 + (i % 4) * 2;
          return (
            <div key={kw}
              className="absolute font-mono font-semibold text-xs select-none"
              style={{ left: `${left}%`, top: `${top}%`, color: i%2===0?'#D4AF37':'#2563EB', opacity: 0.07, animation: `float ${dur}s ease-in-out ${delay}s infinite` }}
            >
              {kw}
            </div>
          );
        })}
      </div>

      <div className="container" style={{ paddingTop: '4rem', paddingBottom: '5rem' }}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* LEFT: Content */}
          <div className="order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mb-4"
            >
              <span className="section-eyebrow">Hello, I'm</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-5xl sm:text-6xl font-black mb-4 leading-tight"
              style={{ color: '#0F172A' }}
            >
              Jai Ganesh{' '}
              <span style={{ color: '#D4AF37' }}>S</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mb-3"
            >
              <p className="text-base font-medium mb-3" style={{ color: '#475569' }}>
                Third-Year Artificial Intelligence & Data Science Student
              </p>

              {/* Typewriter */}
              <div className="flex items-center gap-2 h-8">
                <span className="text-lg font-semibold" style={{ color: '#2563EB' }}>{typed}</span>
                <span className="cursor-blink text-lg font-bold" style={{ color: '#D4AF37' }}>|</span>
              </div>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-base leading-relaxed mb-8 max-w-lg"
              style={{ color: '#475569' }}
            >
              Passionate about building intelligent AI solutions, developing machine learning applications,
              and leveraging Artificial Intelligence and Data Science to solve real-world problems.
            </motion.p>

            {/* Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-nowrap items-center gap-3 mb-10 overflow-x-auto pb-2"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
                onClick={() => scrollTo('projects')} className="btn-primary">
                View Projects <FiArrowRight size={16} />
              </motion.button>
              <motion.a 
                href="/resume.pdf" 
                download="Jai_Ganesh_Resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.04 }} 
                whileTap={{ scale: 0.97 }}
                className="btn-secondary"
                style={{ textDecoration: 'none' }}
              >
                <FiDownload size={16} /> Download Resume
              </motion.a>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="flex items-center gap-4"
            >
              <span className="text-sm" style={{ color: '#94A3B8' }}>Find me on</span>
              <div className="flex gap-3">
                {[
                  { icon: FiGithub, href: ' https://share.google/c4S9zFcYefDRdjnsd', label: 'GitHub' },
                  { icon: FiLinkedin, href: 'https://www.linkedin.com/in/jai-ganesh0310', label: 'LinkedIn' },
                ].map(({ icon: Icon, href, label }) => (
                  <motion.a key={label} href={href} target="_blank" rel="noopener noreferrer"
                    whileHover={{ scale: 1.15, y: -2 }}
                    className="w-9 h-9 rounded-lg flex items-center justify-center transition-colors"
                    style={{ background: '#F1F5F9', color: '#475569' }}
                    aria-label={label}
                  >
                    <Icon size={18} />
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </div>

          {/* RIGHT: Image */}
          <motion.div
            className="order-1 lg:order-2 flex justify-center lg:justify-end relative"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            onMouseMove={handleMouseMove}
            onMouseLeave={() => { mx.set(0); my.set(0); }}
          >
            {/* Ambient lighting effects */}
            <div className="relative w-72 h-72 sm:w-80 sm:h-80 lg:w-96 lg:h-96">
              {/* Golden glow */}
              <div className="absolute inset-0 rounded-full opacity-30"
                style={{ background: 'radial-gradient(circle at 60% 40%, #D4AF37, transparent 65%)', filter: 'blur(30px)' }} />
              {/* Blue ambient */}
              <div className="absolute inset-0 rounded-full opacity-20"
                style={{ background: 'radial-gradient(circle at 30% 70%, #2563EB, transparent 60%)', filter: 'blur(25px)', transform: 'translate(-10%, 10%)' }} />
              {/* Red particles */}
              {[...Array(6)].map((_,i) => (
                <div key={i}
                  className="absolute w-2 h-2 rounded-full"
                  style={{
                    background: '#B22222',
                    opacity: 0.4,
                    top: `${15 + i * 13}%`,
                    left: `${(i % 2 === 0 ? 5 : 85) + (i * 2)}%`,
                    animation: `float ${3 + i}s ease-in-out ${i * 0.5}s infinite`
                  }}
                />
              ))}

              {/* Image */}
              <motion.div
                style={{ x: sx, y: sy, rotateX: sy, rotateY: sx }}
                className="relative z-10 w-full h-full animate-float"
              >
                <div
                  className="w-full h-full relative overflow-hidden"
                  style={{
                    borderRadius: '60% 40% 50% 50% / 50% 50% 40% 60%',
                    background: 'linear-gradient(135deg, rgba(212,175,55,0.15), rgba(37,99,235,0.1))',
                  }}
                >
                  <img
                    src="/profile.jpeg"
                    alt="Jai Ganesh S"
                    className="w-full h-full object-cover object-center"
                    style={{
                      mixBlendMode: 'multiply',
                      filter: 'contrast(1.05) brightness(1.02)',
                    }}
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'flex';
                    }}
                  />
                  {/* Fallback avatar */}
                  <div className="w-full h-full hidden items-center justify-center"
                    style={{ background: 'linear-gradient(135deg, #E8E4D9, #D4C5A9)' }}>
                    <div className="text-center">
                      <div className="text-6xl font-black mb-2" style={{ color: '#D4AF37' }}>JG</div>
                      <div className="text-sm font-medium" style={{ color: '#475569' }}>Jai Ganesh S</div>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Floating badges */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -right-4 top-8 bg-white shadow-lg rounded-xl px-3 py-2 text-xs font-semibold z-20"
                style={{ border: '1px solid #E2E8F0', color: '#0F172A', whiteSpace: 'nowrap' }}
              >
                🤖 ML Developer
              </motion.div>
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                className="absolute -left-4 bottom-12 bg-white shadow-lg rounded-xl px-3 py-2 text-xs font-semibold z-20"
                style={{ border: '1px solid #E2E8F0', color: '#0F172A', whiteSpace: 'nowrap' }}
              >
                🎓 8.7 CGPA
              </motion.div>
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                className="absolute -bottom-2 right-8 bg-white shadow-lg rounded-xl px-3 py-2 text-xs font-semibold z-20"
                style={{ border: '1px solid #E2E8F0', color: '#0F172A', whiteSpace: 'nowrap' }}
              >
                🏆 Hackathon Finalist
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="flex justify-center mt-12"
        >
          <motion.button
            onClick={() => scrollTo('about')}
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="flex flex-col items-center gap-2 text-xs font-medium"
            style={{ color: '#94A3B8' }}
            aria-label="Scroll to about"
          >
            <span>Scroll Down</span>
            <div className="w-5 h-8 rounded-full border-2 border-current flex items-start justify-center pt-1">
              <div className="w-1 h-2 rounded-full bg-current" />
            </div>
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
