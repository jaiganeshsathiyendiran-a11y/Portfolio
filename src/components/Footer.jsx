import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiMail, FiHeart } from 'react-icons/fi';

const NAV_ITEMS = ['Home','About','Skills','Projects','Achievements','Education','Contact'];

export default function Footer() {
  const scrollTo = (id) => {
    const el = document.getElementById(id.toLowerCase());
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #0A0E1A, #0F172A)' }}>

      {/* Subtle grid */}
      <div className="absolute inset-0 opacity-[0.03]"
        style={{ backgroundImage: 'linear-gradient(#D4AF37 1px, transparent 1px), linear-gradient(90deg, #D4AF37 1px, transparent 1px)', backgroundSize: '80px 80px' }} />

      {/* Golden divider */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: 'easeInOut' }}
        className="h-px w-full origin-left"
        style={{ background: 'linear-gradient(90deg, transparent, #D4AF37 30%, #D4AF37 70%, transparent)' }}
      />

      <div className="container" style={{ paddingTop: '3rem', paddingBottom: '3rem' }}>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 sm:gap-6">

          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-black"
                style={{ background: 'linear-gradient(135deg, #D4AF37, #B8962E)', color: '#0F172A' }}>
                JG
              </span>
              <span className="text-base font-bold text-white">Jai Ganesh S</span>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed mb-4">
              Machine Learning Developer & AI Enthusiast building intelligent solutions for real-world challenges.
            </p>
            <div className="flex gap-3">
              {[
                { icon: FiGithub, href: ' https://share.google/c4S9zFcYefDRdjnsd', label: 'GitHub' },
                { icon: FiLinkedin, href: 'https://www.linkedin.com/in/jai-ganesh0310', label: 'LinkedIn' },
                { icon: FiMail, href: 'mailto:jaiganeshsathiyendiran@gmail.com', label: 'Email' },
              ].map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.15, y: -2 }}
                  className="w-8 h-8 rounded-lg flex items-center justify-center transition-colors"
                  style={{ background: 'rgba(255,255,255,0.08)', color: '#94A3B8' }}
                  aria-label={label}
                >
                  <Icon size={15} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-bold text-white mb-4 uppercase tracking-widest">Quick Links</h4>
            <ul className="space-y-2">
              {NAV_ITEMS.map(item => (
                <li key={item}>
                  <button
                    onClick={() => scrollTo(item)}
                    className="text-xs text-slate-400 hover:text-yellow-400 transition-colors"
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-xs font-bold text-white mb-4 uppercase tracking-widest">Contact</h4>
            <div className="space-y-2 text-xs text-slate-400">
              <p>jaiganeshsathiyendiran@gmail.com</p>
              <p>Tamil Nadu, India</p>
              <p className="mt-4 text-slate-500">Open to internships & full-time roles in ML/AI</p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>© {year} Jai Ganesh S. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Crafted with <FiHeart size={11} className="text-red-400" /> using React & Framer Motion
          </p>
        </div>
      </div>
    </footer>
  );
}
