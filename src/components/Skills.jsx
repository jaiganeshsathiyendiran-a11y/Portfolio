import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FiCode, FiLayout, FiServer, FiDatabase, FiTool, FiCpu } from 'react-icons/fi';
import {
  SiPython, SiJavascript, SiCplusplus,
  SiReact, SiHtml5, SiTailwindcss,
  SiNodedotjs, SiMongodb, SiMysql,
  SiGit, SiGithub,
} from 'react-icons/si';

const CATEGORIES = [
  {
    label: 'Languages',
    icon: FiCode,
    color: '#2563EB',
    skills: [
      { name: 'Java', icon: FiCode, color: '#f89820' },
      { name: 'Python', icon: SiPython, color: '#3776AB' },
      { name: 'C++', icon: SiCplusplus, color: '#00599C' },
      { name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E' },
    ]
  },
  {
    label: 'Frontend',
    icon: FiLayout,
    color: '#D4AF37',
    skills: [
      { name: 'React.js', icon: SiReact, color: '#61DAFB' },
      { name: 'HTML5', icon: SiHtml5, color: '#E34F26' },
      { name: 'CSS3', icon: FiCode, color: '#1572B6' },
      { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#06B6D4' },
    ]
  },
  {
    label: 'Backend',
    icon: FiServer,
    color: '#B22222',
    skills: [
      { name: 'Node.js', icon: SiNodedotjs, color: '#339933' },
    ]
  },
  {
    label: 'Database',
    icon: FiDatabase,
    color: '#2563EB',
    skills: [
      { name: 'MongoDB', icon: SiMongodb, color: '#47A248' },
      { name: 'MySQL', icon: SiMysql, color: '#4479A1' },
    ]
  },
  {
    label: 'Tools',
    icon: FiTool,
    color: '#D4AF37',
    skills: [
      { name: 'Git', icon: SiGit, color: '#F05032' },
      { name: 'GitHub', icon: SiGithub, color: '#181717' },
      { name: 'VS Code', icon: FiTool, color: '#007ACC' },
    ]
  },
  {
    label: 'Core Concepts',
    icon: FiCpu,
    color: '#B22222',
    skills: [
      { name: 'DSA', icon: FiCode, color: '#D4AF37' },
      { name: 'OOPS', icon: FiCpu, color: '#2563EB' },
      { name: 'DBMS', icon: FiDatabase, color: '#B22222' },
    ]
  },
];

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="skills" className="py-20 sm:py-28 relative" style={{ background: 'linear-gradient(180deg, #F8FAFC, #FFFFFF)' }}>
      <div className="container" ref={ref}>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <p className="section-eyebrow justify-center mb-3">What I Work With</p>
          <h2 className="section-title">Technical <span style={{ color: '#D4AF37' }}>Skills</span></h2>
          <p className="mt-3 text-sm max-w-lg mx-auto" style={{ color: '#475569' }}>
            A curated toolkit built through hands-on projects, coursework, and continuous learning.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CATEGORIES.map((cat, ci) => {
            const CatIcon = cat.icon;
            return (
              <motion.div
                key={cat.label}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: ci * 0.1 }}
                className="bg-white rounded-2xl p-5 border border-slate-100 hover:border-yellow-300 transition-all duration-300"
                style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.04)' }}
              >
                {/* Category header */}
                <div className="flex items-center gap-2.5 mb-4">
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                    style={{ background: `${cat.color}15` }}>
                    <CatIcon size={17} style={{ color: cat.color }} />
                  </div>
                  <h3 className="text-sm font-bold" style={{ color: '#0F172A' }}>{cat.label}</h3>
                </div>

                {/* Skills */}
                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((skill, si) => {
                    const SkillIcon = skill.icon;
                    return (
                      <motion.div
                        key={skill.name}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={inView ? { opacity: 1, scale: 1 } : {}}
                        transition={{ delay: ci * 0.1 + si * 0.06, type: 'spring', stiffness: 200 }}
                        whileHover={{ scale: 1.06, y: -2 }}
                        className="skill-card text-xs font-semibold"
                        style={{ padding: '0.5rem 0.75rem', gap: '0.4rem' }}
                      >
                        <SkillIcon size={15} style={{ color: skill.color, flexShrink: 0 }} />
                        <span style={{ color: '#0F172A' }}>{skill.name}</span>
                      </motion.div>
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* AI/ML specialization banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8 }}
          className="mt-10 p-6 rounded-2xl text-center relative overflow-hidden"
          style={{ background: 'linear-gradient(135deg, #0F172A, #1E293B)', border: '1px solid rgba(212,175,55,0.3)' }}
        >
          <div className="absolute inset-0 opacity-5"
            style={{ backgroundImage: 'radial-gradient(circle, #D4AF37 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
          <div className="relative">
            <h3 className="text-lg font-bold text-white mb-2">AI & ML Specialization</h3>
            <p className="text-sm text-slate-300 mb-4 max-w-lg mx-auto">
              Core expertise includes Scikit-learn, NLP, Speech Processing, Model Training, Data Analysis, and building end-to-end ML pipelines.
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              {['Scikit-learn','NLP','Speech AI','Pandas','NumPy','ML Pipelines','Data Analysis','Model Evaluation'].map(tag => (
                <span key={tag} className="text-xs font-semibold px-3 py-1 rounded-full"
                  style={{ background: 'rgba(212,175,55,0.15)', color: '#D4AF37', border: '1px solid rgba(212,175,55,0.3)' }}>
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
