import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { Compass, Code2, Layers, TrendingUp } from 'lucide-react';

const services = [
  {
    title: 'UI/UX Design',
    description: 'We craft beautiful, modern, user-centric interfaces. From detailed user journeys to high-fidelity interactive prototypes that convert visitors into advocates.',
    icon: Compass,
    color: 'from-violet-500 to-indigo-500',
    glowColor: 'rgba(124, 58, 237, 0.15)',
    textColor: 'text-violet-600 dark:text-violet-400',
    bgColor: 'bg-violet-50 dark:bg-violet-950/30 border-violet-100 dark:border-violet-900/30'
  },
  {
    title: 'Web Development',
    description: 'Engineering blazing-fast, robust, and accessible web solutions. Using modern frameworks to build future-proof, responsive digital platforms.',
    icon: Code2,
    color: 'from-blue-500 to-indigo-600',
    glowColor: 'rgba(37, 99, 235, 0.15)',
    textColor: 'text-blue-600 dark:text-blue-400',
    bgColor: 'bg-blue-50 dark:bg-blue-950/30 border-blue-100 dark:border-blue-900/30'
  },
  {
    title: 'Branding',
    description: 'Developing cohesive brand architectures, strategic messaging, and rich visual identities that stand out in crowded markets and convey authority.',
    icon: Layers,
    color: 'from-pink-500 to-purple-600',
    glowColor: 'rgba(219, 39, 119, 0.15)',
    textColor: 'text-pink-600 dark:text-pink-400',
    bgColor: 'bg-pink-50 dark:bg-pink-950/30 border-pink-100 dark:border-pink-900/30'
  },
  {
    title: 'Digital Marketing',
    description: 'Data-driven campaigns, technical SEO, and conversion optimization strategies designed to amplify your message, reach target demographics, and fuel growth.',
    icon: TrendingUp,
    color: 'from-amber-500 to-rose-600',
    glowColor: 'rgba(217, 119, 6, 0.15)',
    textColor: 'text-amber-600 dark:text-amber-400',
    bgColor: 'bg-amber-50 dark:bg-amber-950/30 border-amber-100 dark:border-amber-900/30'
  }
];

const ServiceCard = ({ service, index }) => {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    cardRef.current.style.setProperty('--mouse-x', `${x}px`);
    cardRef.current.style.setProperty('--mouse-y', `${y}px`);
  };

  const Icon = service.icon;

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      whileHover={{ y: -8 }}
      className="glow-card group relative p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 shadow-sm hover:shadow-xl dark:shadow-slate-950/50 transition-all duration-300 overflow-hidden flex flex-col justify-between"
      style={{
        '--mouse-glow-color': service.glowColor
      }}
    >
      {/* Dynamic Background Glow Overlay */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: `radial-gradient(circle 250px at var(--mouse-x, 0px) var(--mouse-y, 0px), ${service.glowColor}, transparent 80%)`
        }}
      />

      <div>
        {/* Animated Icon Circle */}
        <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-8 border transition-all duration-300 group-hover:scale-110 shadow-sm ${service.bgColor}`}>
          <Icon className={`w-8 h-8 ${service.textColor}`} />
        </div>

        {/* Title */}
        <h3 className="font-heading font-bold text-xl sm:text-2xl text-slate-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-purple-400 transition-colors">
          {service.title}
        </h3>

        {/* Description */}
        <p className="mt-4 font-sans text-slate-500 dark:text-slate-400 leading-relaxed text-sm sm:text-base">
          {service.description}
        </p>
      </div>

      {/* Modern Link Button */}
      <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800/60 flex items-center text-indigo-600 dark:text-purple-400 font-semibold text-sm group-hover:gap-2 transition-all">
        <span>Learn More</span>
        <span className="transform translate-x-1 group-hover:translate-x-2 transition-transform">&rarr;</span>
      </div>
    </motion.div>
  );
};

const Services = () => {
  return (
    <section id="services" className="py-24 sm:py-32 bg-slate-50 dark:bg-slate-950 relative overflow-hidden">
      {/* Soft Glow */}
      <div className="absolute right-0 top-0 w-[400px] h-[400px] rounded-full bg-indigo-500/5 dark:bg-purple-500/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Section Heading */}
        <div className="max-w-3xl mb-16 sm:mb-24">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-2 text-indigo-600 dark:text-purple-400 font-semibold uppercase tracking-wider text-sm"
          >
            <span className="w-8 h-0.5 bg-indigo-600 dark:bg-purple-400 rounded-full" />
            <span>Our Services</span>
          </motion.div>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-6 font-heading font-extrabold text-3xl sm:text-5xl tracking-tight leading-tight text-slate-900 dark:text-white"
          >
            Digital capabilities designed <br className="hidden md:inline" /> to elevate your brand.
          </motion.h2>
        </div>

        {/* Services Responsive Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <ServiceCard key={service.title} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
