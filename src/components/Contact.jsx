import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, MapPin, Send, CheckCircle2, ArrowRight } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const validateForm = () => {
    let tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      tempErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = 'Please enter a valid email address';
    }
    if (!formData.message.trim()) tempErrors.message = 'Message is required';
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);

    // Simulate API request
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormData({ name: '', email: '', message: '' });
      
      // Auto close success modal after 4 seconds
      setTimeout(() => {
        setIsSuccess(false);
      }, 5000);
    }, 1800);
  };

  return (
    <section id="contact" className="py-24 sm:py-32 bg-slate-50 dark:bg-slate-950 transition-colors duration-300 relative overflow-hidden">
      {/* Decorative Orbs */}
      <div className="absolute right-[-10%] bottom-0 w-[400px] h-[400px] rounded-full bg-gradient-to-tr from-indigo-500/10 to-purple-500/10 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Column: Agency Contact Information */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-2 text-indigo-600 dark:text-purple-400 font-semibold uppercase tracking-wider text-sm"
            >
              <span className="w-8 h-0.5 bg-indigo-600 dark:bg-purple-400 rounded-full" />
              <span>Get in Touch</span>
            </motion.div>
            
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mt-6 font-heading font-extrabold text-3xl sm:text-5xl tracking-tight leading-tight text-slate-900 dark:text-white"
            >
              Let's create something extraordinary.
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="mt-6 text-slate-500 dark:text-slate-400 font-sans text-base sm:text-lg leading-relaxed"
            >
              Have a visionary project in mind or want to grow your digital footprint? We're ready to partner with you. Reach out and our team will get back to you within 24 hours.
            </motion.p>

            {/* Quick Contact info cards */}
            <div className="mt-12 space-y-6">
              {[
                { icon: Mail, label: 'Email us directly', val: 'hari@creativestudio.com', href: 'mailto:hari@creativestudio.com' },
                { icon: Phone, label: 'Call our experts', val: '+1 (555) 019-2834', href: 'tel:+15550192834' },
                { icon: MapPin, label: 'Visit our design lab', val: 'Hydrabad ,Banglore , Chennai' }
              ].map((item, i) => {
                const IconComp = item.icon;
                return (
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.15 * i + 0.2 }}
                    key={item.label} 
                    className="flex gap-4 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800/80 shadow-sm"
                  >
                    <div className="w-12 h-12 rounded-xl bg-indigo-50 dark:bg-purple-950/40 border border-indigo-100 dark:border-purple-900/30 text-indigo-600 dark:text-purple-400 flex items-center justify-center shrink-0">
                      <IconComp className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wider">{item.label}</p>
                      {item.href ? (
                        <a href={item.href} className="text-slate-800 dark:text-white font-bold hover:text-indigo-600 dark:hover:text-purple-400 transition-colors inline-block mt-1 font-sans text-sm sm:text-base">
                          {item.val}
                        </a>
                      ) : (
                        <p className="text-slate-800 dark:text-white font-bold mt-1 font-sans text-sm sm:text-base leading-relaxed">
                          {item.val}
                        </p>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Right Column: Dynamic Form Container */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="bg-white dark:bg-slate-900 p-8 sm:p-10 rounded-3xl border border-slate-100 dark:border-slate-800/80 shadow-md relative overflow-hidden"
            >
              {/* Submission loader overlay */}
              {isSubmitting && (
                <div className="absolute inset-0 bg-white/70 dark:bg-slate-900/70 backdrop-blur-sm z-20 flex flex-col items-center justify-center">
                  <div className="w-12 h-12 border-4 border-indigo-200 dark:border-purple-950 border-t-indigo-600 dark:border-t-purple-400 rounded-full animate-spin" />
                  <p className="mt-4 font-semibold text-slate-700 dark:text-slate-200">Transmission in progress...</p>
                </div>
              )}

              {/* Form Input fields */}
              <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                {/* Name */}
                <div>
                  <label htmlFor="name" className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Hari"
                    className={`w-full px-5 py-4 rounded-xl border font-sans text-slate-900 dark:text-white bg-slate-50 dark:bg-slate-950 focus:outline-none transition-all duration-300 ${
                      errors.name
                        ? 'border-rose-500 focus:ring-1 focus:ring-rose-500'
                        : 'border-slate-200 dark:border-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500'
                    }`}
                  />
                  {errors.name && <p className="text-rose-500 text-xs font-semibold mt-1.5">{errors.name}</p>}
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="hari@gmail.com"
                    className={`w-full px-5 py-4 rounded-xl border font-sans text-slate-900 dark:text-white bg-slate-50 dark:bg-slate-950 focus:outline-none transition-all duration-300 ${
                      errors.email
                        ? 'border-rose-500 focus:ring-1 focus:ring-rose-500'
                        : 'border-slate-200 dark:border-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500'
                    }`}
                  />
                  {errors.email && <p className="text-rose-500 text-xs font-semibold mt-1.5">{errors.email}</p>}
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="message" className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Tell us about your brand, goals, and timeline..."
                    className={`w-full px-5 py-4 rounded-xl border font-sans text-slate-900 dark:text-white bg-slate-50 dark:bg-slate-950 focus:outline-none transition-all duration-300 resize-none ${
                      errors.message
                        ? 'border-rose-500 focus:ring-1 focus:ring-rose-500'
                        : 'border-slate-200 dark:border-slate-800 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500'
                    }`}
                  />
                  {errors.message && <p className="text-rose-500 text-xs font-semibold mt-1.5">{errors.message}</p>}
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  className="w-full group py-4 px-6 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-semibold flex items-center justify-center gap-2 hover:shadow-lg shadow-indigo-500/25 transition-all duration-300 cursor-pointer"
                >
                  <span>Send Message</span>
                  <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Success Notification Modal */}
      <AnimatePresence>
        {isSuccess && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-slate-950/40 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-8 sm:p-10 rounded-3xl max-w-md w-full shadow-2xl text-center flex flex-col items-center"
            >
              <div className="w-16 h-16 rounded-full bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-100 dark:border-emerald-900/30 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-6">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="font-heading font-extrabold text-2xl text-slate-900 dark:text-white">Message Transmitted!</h3>
              <p className="mt-4 font-sans text-slate-500 dark:text-slate-400 leading-relaxed text-sm sm:text-base">
                Thank you for reaching out to **Creative Studio**. We've successfully received your transmission and will review it immediately. Expect to hear from a designer soon!
              </p>
              <button
                onClick={() => setIsSuccess(false)}
                className="mt-8 px-6 py-2.5 rounded-full border border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-950 text-slate-600 dark:text-slate-300 font-semibold text-sm transition-colors duration-300 w-full"
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Contact;
