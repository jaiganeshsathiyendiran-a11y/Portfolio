import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FiAward, FiCpu, FiStar } from 'react-icons/fi';

const ACHIEVEMENTS = [
  {
    icon: FiStar,
    color: '#D4AF37',
    title: 'Academic Excellence',
    subtitle: '8.7 CGPA in B.Tech AI & Data Science',
    desc: 'Maintained a strong academic record of 8.7 CGPA throughout the B.Tech program in Artificial Intelligence and Data Science at Sri Venkateswara College Of Engineering.',
    tag: 'Academic',
  },
  {
    icon: FiCpu,
    color: '#2563EB',
    title: 'AI Solutions Builder',
    subtitle: 'Developed AI-Powered Solutions for Real-World Challenges',
    desc: 'Successfully designed and deployed multiple AI-driven applications including an E-Seva Government Assistant, Food Redistribution Platform, and Advertisement Generation System.',
    tag: 'Innovation',
  },
  {
    icon: FiAward,
    color: '#B22222',
    title: 'Hackathon Finalist',
    subtitle: 'Finalist – HackWithMagnus Hackathon',
    desc: 'Reached the finals of HackWithMagnus Hackathon, competing against talented teams across the region to build and present an innovative AI-powered solution under time pressure.',
    tag: 'Competition',
  },
];

export default function Achievements() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="achievements" className="py-20 sm:py-28"
      style={{ background: 'linear-gradient(180deg, #FFFFFF, #F8FAFC)' }}>
      <div className="container" ref={ref}>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <p className="section-eyebrow justify-center mb-3">Milestones</p>
          <h2 className="section-title">Key <span style={{ color: '#D4AF37' }}>Achievements</span></h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {ACHIEVEMENTS.map((a, i) => {
            const AIcon = a.icon;
            return (
              <motion.div
                key={a.title}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                whileHover={{ y: -6 }}
                className="relative p-6 rounded-2xl bg-white border border-slate-100 hover:border-yellow-300 transition-all duration-300 overflow-hidden"
                style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }}
              >
                {/* Background accent */}
                <div className="absolute top-0 right-0 w-24 h-24 rounded-full opacity-[0.06]"
                  style={{ background: a.color, transform: 'translate(30%, -30%)' }} />

                {/* Tag */}
                <div className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-1 rounded-full mb-4"
                  style={{ background: `${a.color}15`, color: a.color }}>
                  <AIcon size={11} />
                  {a.tag}
                </div>

                {/* Icon */}
                <div className="w-12 h-12 rounded-2xl flex items-center justify-center mb-4"
                  style={{ background: `${a.color}12`, border: `2px solid ${a.color}25` }}>
                  <AIcon size={22} style={{ color: a.color }} />
                </div>

                <h3 className="text-base font-bold mb-1" style={{ color: '#0F172A' }}>{a.title}</h3>
                <p className="text-xs font-semibold mb-3" style={{ color: a.color }}>{a.subtitle}</p>
                <p className="text-xs leading-relaxed" style={{ color: '#475569' }}>{a.desc}</p>

                {/* Bottom accent line */}
                <div className="absolute bottom-0 left-0 h-1 w-0 group-hover:w-full transition-all duration-500"
                  style={{ background: `linear-gradient(90deg, ${a.color}, transparent)`, width: '40%', borderRadius: '0 0 0 16px' }} />
              </motion.div>
            );
          })}
        </div>

        {/* Trophy row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6 }}
          className="mt-10 p-6 rounded-2xl text-center"
          style={{ background: 'linear-gradient(135deg, #FFF8E1, #FFFDE7)', border: '2px solid rgba(212,175,55,0.3)' }}
        >
          <div className="text-3xl mb-2">🏆</div>
          <h3 className="text-base font-bold mb-1" style={{ color: '#0F172A' }}>Always Striving Higher</h3>
          <p className="text-sm" style={{ color: '#475569' }}>
            Every achievement is a stepping stone toward becoming a world-class Machine Learning Engineer.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
