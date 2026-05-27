import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { Sparkles, ArrowUp } from 'lucide-react';

// Components
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    // Check local storage or system preference
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('theme');
      if (saved) return saved === 'dark';
      return window.matchMedia('(prefers-color-scheme: dark)').matches;
    }
    return false;
  });

  const [isLoading, setIsLoading] = useState(true);
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Monitor scroll for Scroll Progress & Showing Floating Back to Top Button
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Apply dark mode class to document element
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  // Handle loading animation
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1800);
    return () => clearTimeout(timer);
  }, []);

  // Monitor scrolling to toggle floating arrow visibility
  useEffect(() => {
    const handleScrollButtonVisibility = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener('scroll', handleScrollButtonVisibility);
    return () => window.removeEventListener('scroll', handleScrollButtonVisibility);
  }, []);

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Premium Loading Screen Overlay */}
      <AnimatePresence>
        {isLoading && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{
              opacity: 0,
              transition: { duration: 0.6, ease: 'easeInOut' }
            }}
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-slate-950 text-white"
          >
            <div className="relative flex flex-col items-center">
              {/* Spinning Ring */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                className="w-24 h-24 rounded-full border-4 border-slate-800 border-t-indigo-500 shadow-lg"
              />

              {/* Glowing Logo */}
              <div className="absolute inset-0 flex items-center justify-center text-indigo-400">
                <Sparkles className="w-8 h-8 animate-pulse" />
              </div>

              {/* Animated Text */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="mt-8 font-heading font-extrabold text-xl tracking-widest text-center uppercase"
              >
                Creative <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">Studio</span>
              </motion.div>
              <p className="mt-2 text-slate-500 font-sans text-xs uppercase tracking-widest">
                Initializing immersive experience...
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main App Container */}
      {!isLoading && (
        <div className="bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 min-h-screen font-sans antialiased overflow-x-hidden selection:bg-indigo-500 selection:text-white">
          
          {/* Top Page Scroll Progress Bar */}
          <motion.div
            className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 z-[60] origin-[0%]"
            style={{ scaleX }}
          />

          {/* Sticky Header Navbar */}
          <Navbar darkMode={darkMode} setDarkMode={setDarkMode} />

          {/* Page Sections */}
          <main>
            <Hero />
            <Services />
            <Portfolio />
            <Contact />
          </main>

          {/* Elegant Footer */}
          <Footer />

          {/* Floating Back to Top Button */}
          <AnimatePresence>
            {showScrollTop && (
              <motion.button
                initial={{ opacity: 0, scale: 0.5, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.5, y: 20 }}
                onClick={handleScrollTop}
                className="fixed bottom-6 right-6 z-40 p-4.5 rounded-full bg-gradient-to-tr from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white shadow-xl hover:shadow-indigo-500/20 hover:scale-105 transition-all duration-300 cursor-pointer"
                aria-label="Back to Top"
              >
                <ArrowUp className="w-5 h-5" />
              </motion.button>
            )}
          </AnimatePresence>

        </div>
      )}
    </>
  );
}

export default App;
