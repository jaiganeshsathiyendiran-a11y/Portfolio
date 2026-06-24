import { useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import SplashScreen from './components/SplashScreen';
import Background from './components/Background';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Achievements from './components/Achievements';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [showSplash, setShowSplash] = useState(true);

  return (
    <>
      <AnimatePresence>
        {showSplash && (
          <SplashScreen onComplete={() => setShowSplash(false)} />
        )}
      </AnimatePresence>

      {!showSplash && (
        <div
          style={{
            position: 'relative',
            minHeight: '100vh',
            width: '100%',
            background: '#F8FAFC',
            overflowX: 'hidden',
          }}
        >
          <Background />
          {/* z-10 wrapper: needs explicit width:100% so it doesn't collapse */}
          <div style={{ position: 'relative', zIndex: 10, width: '100%' }}>
            <Navbar />
            <main style={{ width: '100%' }}>
              <Hero />
              <About />
              <Skills />
              <Projects />
              <Achievements />
              <Education />
              <Contact />
            </main>
            <Footer />
          </div>
        </div>
      )}
    </>
  );
}
