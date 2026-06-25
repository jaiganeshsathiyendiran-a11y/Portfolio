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
    image: '/project1.jpg',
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
    image: '/project2.jpg',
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
    image: '/project3.jpg',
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
                <div className="h-48 relative overflow-hidden bg-slate-100 flex items-center justify-center" style={{ background: project.bgGradient }}>
                  <motion.img 
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.4 }}
                    src={project.image} 
                    alt={project.title}
                    className="absolute inset-0 w-full h-full object-cover z-10"
                    onError={(e) => {
                      e.target.style.display = 'none';
                    }}
                  />
                  {/* Fallback visual if image fails */}
                  <PIcon size={48} style={{ color: project.color, opacity: 0.3 }} />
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
