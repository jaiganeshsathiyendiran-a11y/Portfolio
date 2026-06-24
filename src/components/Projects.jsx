import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FiGithub, FiExternalLink, FiCpu, FiUsers, FiZap } from 'react-icons/fi';

const PROJECTS = [
  {
    title: 'AI-Powered Government E-Seva Assistant',
    icon: FiZap,
    color: '#2563EB',
    bgGradient: 'linear-gradient(135deg, #EFF6FF, #DBEAFE)',
    description: 'AI-powered conversational assistant enabling voice-enabled citizen interaction, government service guidance and navigation, certificate application tracking, and digital document workflows.',
    features: [
      'Voice-enabled citizen interaction',
      'Government service guidance & navigation',
      'Certificate application & status tracking',
      'Digital document workflows & integration',
    ],
    tech: ['Python', 'Machine Learning', 'NLP', 'Speech Processing', 'APIs'],
    github: '#',
    demo: '#',
  },
  {
    title: 'AI-Based Surplus Food Redistribution Platform',
    icon: FiUsers,
    color: '#16A34A',
    bgGradient: 'linear-gradient(135deg, #F0FDF4, #DCFCE7)',
    description: 'Connects food donors with NGOs and people in need using AI-based food matching and distribution optimization, real-time donation tracking to reduce food wastage and promote sustainability.',
    features: [
      'Connects donors with NGOs & needy individuals',
      'AI-based food matching & optimization',
      'Real-time donation tracking dashboard',
      'Sustainability-focused impact metrics',
    ],
    tech: ['Python', 'Machine Learning', 'Node.js', 'MongoDB', 'React'],
    github: '#',
    demo: '#',
  },
  {
    title: 'AI-Powered Advertisement Generation System',
    icon: FiCpu,
    color: '#D4AF37',
    bgGradient: 'linear-gradient(135deg, #FFFDF0, #FEF9C3)',
    description: 'Automatically generates creative advertisement content with personalized ad creation based on user requirements, AI-driven text generation, and content optimization for faster marketing workflows.',
    features: [
      'Automatic creative ad content generation',
      'Personalized ads based on user requirements',
      'AI-driven text generation & optimization',
      'Faster & smarter marketing workflows',
    ],
    tech: ['Python', 'NLP', 'Generative AI', 'React', 'APIs'],
    github: '#',
    demo: '#',
  },
];

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="projects" className="py-20 sm:py-28" style={{ background: '#FFFFFF' }}>
      <div className="container" ref={ref}>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <p className="section-eyebrow justify-center mb-3">What I've Built</p>
          <h2 className="section-title">Featured <span style={{ color: '#D4AF37' }}>Projects</span></h2>
          <p className="mt-3 text-sm max-w-lg mx-auto" style={{ color: '#475569' }}>
            End-to-end AI solutions built to solve real-world problems with measurable impact.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {PROJECTS.map((project, i) => {
            const PIcon = project.icon;
            return (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.15 }}
                whileHover={{ y: -6 }}
                className="group bg-white rounded-2xl overflow-hidden border border-slate-100 hover:border-yellow-300 transition-all duration-300 flex flex-col"
                style={{ boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }}
              >
                {/* Card header visual */}
                <div className="h-40 relative overflow-hidden flex items-center justify-center"
                  style={{ background: project.bgGradient }}>
                  <div className="absolute inset-0 opacity-[0.04]"
                    style={{ backgroundImage: 'radial-gradient(circle, #0F172A 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ type: 'spring', stiffness: 300 }}
                    className="w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg relative z-10"
                    style={{ background: 'white', border: `2px solid ${project.color}20` }}
                  >
                    <PIcon size={28} style={{ color: project.color }} />
                  </motion.div>
                  {/* Decorative circles */}
                  <div className="absolute -right-6 -top-6 w-24 h-24 rounded-full opacity-10"
                    style={{ background: project.color }} />
                  <div className="absolute -left-4 -bottom-4 w-16 h-16 rounded-full opacity-10"
                    style={{ background: project.color }} />
                </div>

                {/* Content */}
                <div className="p-5 flex flex-col flex-1">
                  <h3 className="text-base font-bold mb-2 leading-snug" style={{ color: '#0F172A' }}>
                    {project.title}
                  </h3>
                  <p className="text-xs leading-relaxed mb-4" style={{ color: '#475569' }}>
                    {project.description}
                  </p>

                  {/* Features */}
                  <ul className="space-y-1.5 mb-4">
                    {project.features.map(feat => (
                      <li key={feat} className="flex items-start gap-1.5 text-xs" style={{ color: '#475569' }}>
                        <span className="mt-1 w-1.5 h-1.5 rounded-full shrink-0" style={{ background: project.color }} />
                        {feat}
                      </li>
                    ))}
                  </ul>

                  {/* Tech Stack */}
                  <div className="flex flex-wrap gap-1.5 mb-5 mt-auto">
                    {project.tech.map(tech => (
                      <span key={tech}
                        className="text-xs font-semibold px-2.5 py-0.5 rounded-full"
                        style={{ background: `${project.color}12`, color: project.color, border: `1px solid ${project.color}25` }}>
                        {tech}
                      </span>
                    ))}
                  </div>


                </div>
              </motion.div>
            );
          })}
        </div>


      </div>
    </section>
  );
}
