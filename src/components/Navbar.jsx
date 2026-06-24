import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMenu, FiX } from 'react-icons/fi';

const NAV_ITEMS = ['Home','About','Skills','Projects','Achievements','Education','Contact'];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState('Home');
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      const sections = NAV_ITEMS.map(n => document.getElementById(n.toLowerCase()));
      const current = sections.find(s => {
        if (!s) return false;
        const rect = s.getBoundingClientRect();
        return rect.top <= 100 && rect.bottom >= 100;
      });
      if (current) setActive(current.id.charAt(0).toUpperCase() + current.id.slice(1));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id) => {
    setOpen(false);
    const el = document.getElementById(id.toLowerCase());
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? 'rgba(248,250,252,0.92)' : 'rgba(248,250,252,0.6)',
        backdropFilter: 'blur(12px)',
        borderBottom: scrolled ? '1px solid rgba(212,175,55,0.2)' : '1px solid transparent',
        boxShadow: scrolled ? '0 4px 24px rgba(0,0,0,0.06)' : 'none'
      }}
    >
      <div style={{ maxWidth: '72rem', margin: '0 auto', padding: '0 1rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '4rem', width: '100%' }}>
        {/* Logo */}
        <motion.button
          onClick={() => scrollTo('home')}
          whileHover={{ scale: 1.03 }}
          className="flex items-center gap-2 font-bold text-lg"
          style={{ color: '#0F172A' }}
        >
          <span className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-black text-white"
            style={{ background: 'linear-gradient(135deg, #D4AF37, #B8962E)' }}>
            JG
          </span>
          <span className="hidden sm:block">Jai Ganesh</span>
        </motion.button>

        {/* Desktop Nav */}
        <ul className="hidden md:flex items-center gap-1">
          {NAV_ITEMS.map(item => (
            <li key={item}>
              <button
                onClick={() => scrollTo(item)}
                className="relative px-3 py-1.5 text-sm font-medium rounded-lg transition-colors duration-200"
                style={{ color: active === item ? '#D4AF37' : '#475569' }}
              >
                {item}
                {active === item && (
                  <motion.div
                    layoutId="nav-indicator"
                    className="absolute inset-0 rounded-lg -z-10"
                    style={{ background: 'rgba(212,175,55,0.1)' }}
                    transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                  />
                )}
              </button>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => scrollTo('contact')}
          className="hidden md:flex btn-primary text-sm py-2 px-4"
        >
          Hire Me
        </motion.button>

        {/* Mobile hamburger */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden p-2 rounded-lg"
          style={{ color: '#0F172A' }}
          aria-label="Toggle menu"
        >
          {open ? <FiX size={22} /> : <FiMenu size={22} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden overflow-hidden"
            style={{ background: 'rgba(248,250,252,0.97)', borderTop: '1px solid #E2E8F0' }}
          >
            <ul className="px-4 py-3 flex flex-col gap-1">
              {NAV_ITEMS.map(item => (
                <li key={item}>
                  <button
                    onClick={() => scrollTo(item)}
                    className="w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium transition-colors"
                    style={{ color: active === item ? '#D4AF37' : '#475569', background: active === item ? 'rgba(212,175,55,0.08)' : 'transparent' }}
                  >
                    {item}
                  </button>
                </li>
              ))}
              <li className="pt-2">
                <button onClick={() => scrollTo('contact')} className="btn-primary w-full justify-center text-sm">
                  Hire Me
                </button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
