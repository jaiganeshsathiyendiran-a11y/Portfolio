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
      style={{ background: '#000000' }}>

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

      <div className="container" style={{ paddingTop: '1.5rem', paddingBottom: '1.5rem' }}>
        <div className="flex items-center justify-center text-xs text-slate-500">
          <p>© {year} Jai Ganesh S. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
