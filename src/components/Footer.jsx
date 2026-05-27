import React, { useState } from 'react';
import { Sparkles, ArrowUp, Send } from 'lucide-react';

const TwitterIcon = (props) => (
  <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
);

const GithubIcon = (props) => (
  <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const DribbbleIcon = (props) => (
  <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <circle cx="12" cy="12" r="10" />
    <path d="M8.56 2.75c4.37 6.03 6.02 9.42 8.03 17.72m2.54-15.38c-3.72 4.35-8.94 5.66-16.88 5.85m19.5 1.9c-3.5-.49-11.05 1-11.6 8.56" />
  </svg>
);

const Footer = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState(null); // 'success', 'error', 'loading'

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim() || !/\S+@\S+\.\S+/.test(email)) {
      setStatus('error');
      return;
    }
    setStatus('loading');
    setTimeout(() => {
      setStatus('success');
      setEmail('');
      setTimeout(() => setStatus(null), 3000);
    }, 1200);
  };

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-900 text-slate-400 dark:bg-slate-950 transition-colors duration-300 relative border-t border-slate-800">
      
      {/* Upper Footer: Branding & Columns */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 sm:py-24 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 sm:gap-16">
        
        {/* Brand details col */}
        <div className="lg:col-span-5 flex flex-col justify-between">
          <div>
            <a href="#hero" className="flex items-center gap-2 group font-heading font-extrabold text-2xl tracking-tight text-white mb-6">
              <div className="bg-gradient-to-tr from-indigo-600 to-purple-600 p-2 rounded-xl text-white shadow-lg">
                <Sparkles className="w-5 h-5" />
              </div>
              <span>Creative <span className="text-indigo-400">Studio</span></span>
            </a>
            <p className="font-sans leading-relaxed text-sm sm:text-base text-slate-400 max-w-sm">
              We design and engineer high-end digital experiences that convert, grow brands, and leave a lasting impression.
            </p>
          </div>
          
          {/* Social Links */}
          <div className="flex gap-4 mt-8">
            {[
              { icon: TwitterIcon, href: 'https://twitter.com', label: 'Twitter' },
              { icon: GithubIcon, href: 'https://github.com', label: 'GitHub' },
              { icon: DribbbleIcon, href: 'https://dribbble.com', label: 'Dribbble' }
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <a
                  key={i}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={item.label}
                  className="w-10 h-10 rounded-full border border-slate-800 hover:border-indigo-500 hover:bg-indigo-600 hover:text-white flex items-center justify-center transition-all duration-300 text-slate-400"
                >
                  <Icon className="w-4.5 h-4.5" />
                </a>
              );
            })}
          </div>
        </div>


        {/* Navigation links col */}
        <div className="lg:col-span-3 grid grid-cols-2 gap-8">
          <div>
            <h4 className="text-sm font-bold tracking-wider text-slate-200 uppercase mb-6 font-heading">Explore</h4>
            <ul className="space-y-4 text-sm">
              {['Home', 'Services', 'Portfolio', 'Contact'].map((item) => (
                <li key={item}>
                  <a href={`#${item.toLowerCase()}`} className="hover:text-indigo-400 transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-bold tracking-wider text-slate-200 uppercase mb-6 font-heading">Services</h4>
            <ul className="space-y-4 text-sm">
              {['UI/UX Design', 'Development', 'Branding', 'Marketing'].map((item) => (
                <li key={item}>
                  <a href="#services" className="hover:text-indigo-400 transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Newsletter subscribe col */}
        <div className="lg:col-span-4">
          <h4 className="text-sm font-bold tracking-wider text-slate-200 uppercase mb-6 font-heading">Subscribe to Insights</h4>
          <p className="text-sm text-slate-400 leading-relaxed mb-6 font-sans">
            Get our latest thoughts on design, engineering, and digital growth directly in your inbox. No spam, ever.
          </p>
          <form onSubmit={handleSubscribe} className="relative">
            <div className="relative">
              <input
                type="email"
                placeholder="email@example.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status === 'error') setStatus(null);
                }}
                className={`w-full py-4 pl-5 pr-14 rounded-xl bg-slate-800/60 border border-slate-800 text-white font-sans text-sm placeholder-slate-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition-all ${
                  status === 'error' ? 'border-rose-500 focus:ring-rose-500' : ''
                }`}
              />
              <button
                type="submit"
                disabled={status === 'loading'}
                className="absolute right-2 top-2 p-2 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white transition-colors cursor-pointer"
                aria-label="Subscribe"
              >
                {status === 'loading' ? (
                  <div className="w-5 h-5 border-2 border-slate-300 border-t-white rounded-full animate-spin" />
                ) : (
                  <Send className="w-5 h-5" />
                )}
              </button>
            </div>
            
            {/* Feedbacks */}
            {status === 'error' && (
              <p className="text-rose-500 text-xs font-semibold mt-2">Please provide a valid email.</p>
            )}
            {status === 'success' && (
              <p className="text-emerald-500 text-xs font-semibold mt-2">Successfully subscribed! Welcome aboard.</p>
            )}
          </form>
        </div>

      </div>

      {/* Bottom Footer: Copyrights & scroll to top */}
      <div className="border-t border-slate-800/80 py-8 px-6 md:px-12 bg-slate-950/40">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-6">
          <p className="text-xs sm:text-sm text-slate-500 font-sans text-center sm:text-left">
            &copy; {new Date().getFullYear()} Creative Studio. All rights reserved. Crafting beautiful digital realities.
          </p>
          
          <button
            onClick={handleScrollTop}
            className="flex items-center gap-2 group text-xs sm:text-sm font-bold uppercase tracking-wider text-slate-400 hover:text-indigo-400 transition-colors"
          >
            <span>Back to top</span>
            <div className="w-8 h-8 rounded-full border border-slate-800 group-hover:border-indigo-500 flex items-center justify-center group-hover:-translate-y-1 transition-all">
              <ArrowUp className="w-4 h-4" />
            </div>
          </button>
        </div>
      </div>
      
    </footer>
  );
};

export default Footer;
