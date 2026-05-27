import React, { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon, Sparkles } from 'lucide-react';

const Navbar = ({ darkMode, setDarkMode }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  // Track scrolling to add background color/shadow & update active section
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }

      // Track active section
      const sections = ['hero', 'services', 'portfolio', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#hero', id: 'hero' },
    { name: 'Services', href: '#services', id: 'services' },
    { name: 'Portfolio', href: '#portfolio', id: 'portfolio' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? 'glassmorphism shadow-lg py-4'
          : 'bg-transparent py-6 border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        {/* Logo */}
        <a href="#hero" className="flex items-center gap-2 group font-heading font-extrabold text-2xl tracking-tight text-slate-900 dark:text-white">
          <div className="bg-gradient-to-tr from-indigo-600 to-purple-600 p-2 rounded-xl text-white shadow-indigo-500/30 shadow-md group-hover:scale-105 transition-transform">
            <Sparkles className="w-5 h-5 animate-pulse-slow" />
          </div>
          <span>Creative <span className="text-indigo-600 dark:text-purple-400">Studio</span></span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center gap-8">
          <ul className="flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={link.href}
                  className={`font-sans font-medium text-sm transition-colors duration-300 relative py-1 hover:text-indigo-600 dark:hover:text-purple-400 ${
                    activeSection === link.id
                      ? 'text-indigo-600 dark:text-purple-400'
                      : 'text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {link.name}
                  {activeSection === link.id && (
                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-full" />
                  )}
                </a>
              </li>
            ))}
          </ul>

          <div className="h-6 w-px bg-slate-200 dark:bg-slate-800" />

          {/* Theme Toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-2.5 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition-colors"
            aria-label="Toggle dark mode"
          >
            {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Controls (Menu Trigger & Theme Toggle) */}
        <div className="flex md:hidden items-center gap-3">
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition-colors"
            aria-label="Toggle dark mode"
          >
            {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 transition-colors"
            aria-label="Toggle menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Overlay & Menu */}
      {isOpen && (
        <div className="md:hidden fixed inset-0 top-[72px] z-40 bg-slate-900/40 dark:bg-slate-950/60 backdrop-blur-sm" onClick={() => setIsOpen(false)}>
          <div
            className="absolute top-0 right-0 w-4/5 max-w-sm h-screen bg-white dark:bg-slate-900 p-8 shadow-2xl flex flex-col justify-between border-l border-slate-100 dark:border-slate-800"
            onClick={(e) => e.stopPropagation()}
          >
            <ul className="flex flex-col gap-6">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className={`font-sans font-medium text-lg block py-2 transition-colors ${
                      activeSection === link.id
                        ? 'text-indigo-600 dark:text-purple-400 font-semibold'
                        : 'text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>

            <div className="border-t border-slate-100 dark:border-slate-800 pt-6">
              <p className="text-slate-400 dark:text-slate-500 text-sm mb-4">Let's build something remarkable.</p>
              <div className="flex gap-4">
                <a
                  href="#contact"
                  onClick={() => setIsOpen(false)}
                  className="w-full text-center px-5 py-3 rounded-xl bg-indigo-600 text-white font-semibold shadow-indigo-500/20 shadow-md hover:bg-indigo-700 transition-colors"
                >
                  Contact Us
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
