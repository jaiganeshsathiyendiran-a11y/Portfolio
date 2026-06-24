import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { FiMapPin, FiBook, FiAward, FiCode } from 'react-icons/fi';

function Counter({ target, suffix = '', decimals = 0 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    const duration = 1800;
    const steps = 60;
    const step = target / steps;
    let current = 0;
    let i = 0;
    const timer = setInterval(() => {
      i++;
      current = Math.min(target, current + step);
      setCount(decimals > 0 ? parseFloat(current.toFixed(decimals)) : Math.floor(current));
      if (i >= steps) clearInterval(timer);
    }, duration / steps);
    return () => clearInterval(timer);
  }, [inView, target, decimals]);

  return (
    <span ref={ref}>
      {decimals > 0 ? count.toFixed(decimals) : count}{suffix}
    </span>
  );
}

const STATS = [
  { icon: FiCode, label: 'Major Projects', value: 3, suffix: '+', decimals: 0, color: '#2563EB' },
  { icon: FiAward, label: 'Achievements', value: 3, suffix: '+', decimals: 0, color: '#D4AF37' },
  { icon: FiBook, label: 'CGPA', value: 8.7, suffix: '', decimals: 1, color: '#B22222' },
];

const INFO = [
  { label: 'Name', value: 'Jai Ganesh S' },
  { label: 'Role', value: 'ML Developer & AI Enthusiast' },
  { label: 'College', value: 'Sri Venkateswara College Of Engineering' },
  { label: 'Year', value: 'Third Year B.Tech' },
  { label: 'Branch', value: 'Artificial Intelligence & Data Science' },
  { label: 'CGPA', value: '8.7' },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" className="py-20 sm:py-28 relative">
      <div className="container" ref={ref}>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="section-eyebrow justify-center mb-3">Get To Know Me</p>
          <h2 className="section-title">About <span style={{ color: '#D4AF37' }}>Me</span></h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">

          {/* Left: Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="mb-6">
              <h3 className="text-2xl font-bold mb-4" style={{ color: '#0F172A' }}>
                Aspiring Machine Learning Engineer
              </h3>
              <p className="text-base leading-relaxed mb-4" style={{ color: '#475569' }}>
                Aspiring Machine Learning Engineer with a strong foundation in Artificial Intelligence,
                Machine Learning, Data Science, and problem-solving. Skilled in developing AI-driven
                applications and leveraging modern technologies to create impactful and scalable
                real-world solutions.
              </p>
              <p className="text-base leading-relaxed" style={{ color: '#475569' }}>
                Currently pursuing B.Tech in AI & Data Science at Sri Venkateswara College Of Engineering,
                where I maintain a CGPA of 8.7 while actively building intelligent systems and
                participating in hackathons to sharpen my skills.
              </p>
            </div>

            {/* Info Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {INFO.map(({ label, value }, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.08 }}
                  className="flex gap-2 p-3 rounded-xl"
                  style={{ background: '#F8FAFC', border: '1px solid #E2E8F0' }}
                >
                  <span className="text-xs font-semibold mt-0.5 shrink-0" style={{ color: '#D4AF37' }}>{label}:</span>
                  <span className="text-xs font-medium leading-snug" style={{ color: '#0F172A' }}>{value}</span>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.8 }}
              className="flex items-center gap-2 mt-5 text-sm"
              style={{ color: '#475569' }}
            >
              <FiMapPin size={14} style={{ color: '#D4AF37' }} />
              <span>Tamil Nadu, India</span>
            </motion.div>
          </motion.div>

          {/* Right: Stats */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="space-y-6"
          >
            {/* Stat cards */}
            <div className="grid grid-cols-3 gap-4">
              {STATS.map(({ icon: Icon, label, value, suffix, decimals, color }, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.4 + i * 0.1, type: 'spring', stiffness: 200 }}
                  className="text-center p-4 rounded-2xl"
                  style={{ background: 'white', border: '1px solid #E2E8F0', boxShadow: '0 4px 16px rgba(0,0,0,0.04)' }}
                >
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center mx-auto mb-3"
                    style={{ background: `${color}15` }}>
                    <Icon size={18} style={{ color }} />
                  </div>
                  <div className="text-2xl font-black mb-1" style={{ color }}>
                    <Counter target={value} suffix={suffix} decimals={decimals} />
                  </div>
                  <div className="text-xs font-medium leading-tight" style={{ color: '#475569' }}>{label}</div>
                </motion.div>
              ))}
            </div>

            {/* Highlight card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.7 }}
              className="p-6 rounded-2xl relative overflow-hidden"
              style={{ background: 'linear-gradient(135deg, #0F172A, #1E293B)', color: 'white' }}
            >
              <div className="absolute top-0 right-0 w-32 h-32 opacity-10"
                style={{ background: 'radial-gradient(circle, #D4AF37, transparent 70%)' }} />
              <p className="text-sm leading-relaxed text-slate-300 mb-4">
                "I believe in building AI that doesn't just compute — it <strong className="text-white">understands</strong> and <strong className="text-white">creates impact</strong>."
              </p>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold"
                  style={{ background: '#D4AF37', color: '#0F172A' }}>JG</div>
                <div>
                  <div className="text-xs font-semibold">Jai Ganesh S</div>
                  <div className="text-xs text-slate-400">ML Developer</div>
                </div>
              </div>
            </motion.div>

            {/* What I do */}
            <div className="space-y-3">
              {[
                { title: 'Machine Learning & AI', desc: 'Building intelligent models that learn and adapt', color: '#2563EB' },
                { title: 'Data Science & Analysis', desc: 'Extracting insights from complex datasets', color: '#B22222' },
              ].map(({ title, desc, color }, i) => (
                <motion.div
                  key={title}
                  initial={{ opacity: 0, x: 20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.8 + i * 0.1 }}
                  className="flex gap-3 items-start p-3 rounded-xl"
                  style={{ background: '#F8FAFC', border: '1px solid #E2E8F0' }}
                >
                  <div className="w-2 h-2 rounded-full mt-1.5 shrink-0" style={{ background: color }} />
                  <div>
                    <div className="text-sm font-semibold" style={{ color: '#0F172A' }}>{title}</div>
                    <div className="text-xs mt-0.5" style={{ color: '#475569' }}>{desc}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
