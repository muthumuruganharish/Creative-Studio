import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Sparkles } from 'lucide-react';

// Import images
import port1 from '../assets/portfolio1.png';
import port2 from '../assets/portfolio2.png';
import port3 from '../assets/portfolio3.png';
import port4 from '../assets/portfolio4.png';
import port5 from '../assets/portfolio5.png';
import port6 from '../assets/portfolio6.png';

const categories = ['All', 'Web', 'Branding', 'Mobile'];

const projects = [
  {
    id: 1,
    title: 'Nova Dashboard',
    category: 'Web',
    tag: 'UI/UX Design & Dev',
    image: port1,
  },
  {
    id: 2,
    title: 'Sol Cosmetics',
    category: 'Branding',
    tag: 'Brand Identity',
    image: port2,
  },
  {
    id: 3,
    title: 'Hestia Smart Home',
    category: 'Mobile',
    tag: 'App UX/UI Design',
    image: port3,
  },
  {
    id: 4,
    title: 'Apex Sneakers',
    category: 'Web',
    tag: 'Creative E-commerce',
    image: port4,
  },
  {
    id: 5,
    title: 'Aether Cryptotrade',
    category: 'Web',
    tag: 'Fintech Platform',
    image: port5,
  },
  {
    id: 6,
    title: 'Prism Branding',
    category: 'Branding',
    tag: '3D Marketing Identity',
    image: port6,
  },
];

const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredProjects = activeFilter === 'All' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  return (
    <section id="portfolio" className="py-24 sm:py-32 bg-white dark:bg-slate-900 transition-colors duration-300 relative overflow-hidden">
      {/* Light mesh details */}
      <div className="absolute left-0 bottom-0 w-[500px] h-[500px] rounded-full bg-purple-500/5 dark:bg-indigo-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 sm:mb-20 gap-8">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-2 text-indigo-600 dark:text-purple-400 font-semibold uppercase tracking-wider text-sm"
            >
              <span className="w-8 h-0.5 bg-indigo-600 dark:bg-purple-400 rounded-full" />
              <span>Selected Portfolio</span>
            </motion.div>
            
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mt-6 font-heading font-extrabold text-3xl sm:text-5xl tracking-tight leading-tight text-slate-900 dark:text-white"
            >
              Showcasing award-winning design solutions.
            </motion.h2>
          </div>

          {/* Filtering Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-wrap gap-2.5 p-1.5 bg-slate-50 dark:bg-slate-950 border border-slate-100 dark:border-slate-800/80 rounded-2xl self-start md:self-end"
          >
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-5 py-2.5 rounded-xl text-sm font-semibold tracking-wide transition-all duration-300 relative ${
                  activeFilter === cat
                    ? 'text-white shadow-md'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <span className="relative z-10">{cat}</span>
                {activeFilter === cat && (
                  <motion.div
                    layoutId="activeFilterTab"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl"
                  />
                )}
              </button>
            ))}
          </motion.div>
        </div>

        {/* Portfolio Cards Grid with Layout Animations */}
        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                key={project.id}
                className="group relative rounded-3xl overflow-hidden aspect-[4/3] bg-slate-100 dark:bg-slate-800 shadow-sm border border-slate-100 dark:border-slate-800/60 flex flex-col justify-end"
              >
                {/* Project Image with Zoom Transition */}
                <div className="absolute inset-0 w-full h-full overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    loading="lazy"
                  />
                </div>

                {/* Dark Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/40 to-transparent opacity-70 group-hover:opacity-85 transition-opacity duration-300 pointer-events-none" />

                {/* Interactive Details Container */}
                <div className="relative z-10 p-6 md:p-8 flex items-end justify-between w-full">
                  <div>
                    {/* Category Tag */}
                    <span className="px-3 py-1 rounded-full text-xs font-bold tracking-widest uppercase bg-indigo-500/20 text-indigo-300 border border-indigo-500/20 backdrop-blur-md mb-3 inline-block">
                      {project.tag}
                    </span>

                    {/* Title */}
                    <h3 className="font-heading font-extrabold text-xl sm:text-2xl text-white tracking-tight mt-1">
                      {project.title}
                    </h3>
                  </div>

                  {/* Circular Launch Link Icon */}
                  <div className="bg-white/10 border border-white/20 text-white p-3 rounded-full hover:bg-white hover:text-slate-900 transition-all duration-300 transform translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 shadow-lg backdrop-blur-sm">
                    <ExternalLink className="w-5 h-5" />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default Portfolio;
