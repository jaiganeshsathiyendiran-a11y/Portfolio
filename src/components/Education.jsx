import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FiBook, FiAward } from 'react-icons/fi';

const EDUCATION = [
  {
    level: 'B.Tech',
    institution: 'Sri Venkateswara College Of Engineering',
    field: 'Artificial Intelligence & Data Science',
    score: '8.7 CGPA',
    period: '2024 – 2028',
    status: 'Ongoing',
    icon: FiBook,
    color: '#2563EB',
    highlight: true,
  },
  {
    level: 'Class XII',
    institution: 'M.S.P Solai Nadar Memorial Higher Secondary School',
    field: 'Higher Secondary Education',
    score: '90.16%',
    period: '2023 – 2024',
    status: 'Completed',
    icon: FiAward,
    color: '#D4AF37',
    highlight: false,
  },
  {
    level: 'Class X',
    institution: 'M.S.P Solai Nadar Memorial Higher Secondary School',
    field: 'Secondary Education',
    score: '86.4%',
    period: '2021 – 2022',
    status: 'Completed',
    icon: FiAward,
    color: '#B22222',
    highlight: false,
  },
];

export default function Education() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="education" className="py-20 sm:py-28" style={{ background: '#FFFFFF' }}>
      <div className="container" style={{ maxWidth: '56rem' }} ref={ref}>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <p className="section-eyebrow justify-center mb-3">Academic Journey</p>
          <h2 className="section-title">My <span style={{ color: '#D4AF37' }}>Education</span></h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <motion.div
            initial={{ height: 0 }}
            animate={inView ? { height: '100%' } : {}}
            transition={{ duration: 1.2, delay: 0.3, ease: 'easeInOut' }}
            className="absolute left-6 sm:left-8 top-0 w-0.5"
            style={{ background: 'linear-gradient(180deg, #2563EB, #D4AF37, #B22222)' }}
          />

          <div className="space-y-8">
            {EDUCATION.map((edu, i) => {
              const EIcon = edu.icon;
              return (
                <motion.div
                  key={edu.level}
                  initial={{ opacity: 0, x: -30 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.2 }}
                  className="flex gap-6 sm:gap-8"
                >
                  {/* Node */}
                  <div className="flex-shrink-0 relative">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={inView ? { scale: 1 } : {}}
                      transition={{ delay: 0.5 + i * 0.2, type: 'spring', stiffness: 300 }}
                      className="w-12 h-12 sm:w-16 sm:h-16 rounded-xl flex items-center justify-center z-10 relative shadow-lg"
                      style={{
                        background: edu.highlight
                          ? `linear-gradient(135deg, ${edu.color}, ${edu.color}CC)`
                          : 'white',
                        border: `2px solid ${edu.color}`,
                      }}
                    >
                      <EIcon size={18} style={{ color: edu.highlight ? 'white' : edu.color }} />
                    </motion.div>
                  </div>

                  {/* Card */}
                  <motion.div
                    whileHover={{ x: 4, boxShadow: '0 16px 40px rgba(0,0,0,0.08)' }}
                    className="flex-1 p-5 sm:p-6 rounded-2xl border transition-all duration-300 mb-2"
                    style={{
                      background: edu.highlight ? 'linear-gradient(135deg, #EFF6FF, #DBEAFE)' : 'white',
                      border: `1px solid ${edu.color}25`,
                      boxShadow: '0 4px 16px rgba(0,0,0,0.04)'
                    }}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-xs font-bold px-2.5 py-0.5 rounded-full"
                            style={{ background: `${edu.color}15`, color: edu.color }}>
                            {edu.level}
                          </span>
                          <span className="text-xs font-medium px-2 py-0.5 rounded-full"
                            style={{ background: edu.status === 'Ongoing' ? '#DCFCE7' : '#F1F5F9', color: edu.status === 'Ongoing' ? '#16A34A' : '#475569' }}>
                            {edu.status}
                          </span>
                        </div>
                      </div>
                      <span className="text-xs font-medium" style={{ color: '#94A3B8' }}>{edu.period}</span>
                    </div>

                    <h3 className="text-base font-bold mb-1" style={{ color: '#0F172A' }}>{edu.institution}</h3>
                    <p className="text-sm mb-3" style={{ color: '#475569' }}>{edu.field}</p>

                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full" style={{ background: edu.color }} />
                      <span className="text-sm font-bold" style={{ color: edu.color }}>{edu.score}</span>
                    </div>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
