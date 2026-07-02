import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Contact({ selectedProduct, setSelectedProduct }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: selectedProduct 
      ? `Hi, I am interested in scheduling a customized demo for "${selectedProduct}".`
      : ''
  });

  const [formErrors, setFormErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const validate = () => {
    const errors = {};
    if (!formData.name.trim()) errors.name = 'Name is required';
    if (!formData.email.trim()) {
      errors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = 'Please enter a valid email address';
    }
    if (!formData.message.trim()) errors.message = 'Message is required';
    return errors;
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errors = validate();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setFormData({ name: '', email: '', message: '' });
      if (setSelectedProduct) setSelectedProduct('');
    }, 1200);
  };

  return (
    <div className="relative pt-32 pb-24 overflow-hidden dotted-grid">
      <section className="max-w-2xl mx-auto px-8 py-12 relative z-10 space-y-16">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-left space-y-4"
        >
          <span className="text-[11px] font-mono tracking-widest text-bodyText/50 uppercase">Connect</span>
          <h1 className="text-4xl md:text-6xl font-display font-bold text-darkText tracking-tight">
            Let's talk.
          </h1>
          <p className="text-bodyText text-base md:text-lg font-light leading-relaxed">
            Reach out via <a href="mailto:hello@company.ai" className="text-darkText font-medium underline">hello@company.ai</a> or complete the clean submission below.
          </p>
        </motion.div>

        {/* Minimal Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="glass-row p-8 rounded-3xl"
        >
          <AnimatePresence mode="wait">
            {!isSuccess ? (
              <form onSubmit={handleSubmit} className="space-y-6 text-left">
                
                {/* Name */}
                <div className="flex flex-col space-y-2">
                  <label className="text-[11px] font-mono uppercase tracking-wider text-bodyText/60">Your Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full px-0 py-2.5 bg-transparent border-b border-black/10 focus:border-darkText text-darkText text-sm outline-none transition-all duration-300"
                    placeholder="Jane Doe"
                  />
                  {formErrors.name && <span className="text-[10px] text-red-500 font-mono">{formErrors.name}</span>}
                </div>

                {/* Email */}
                <div className="flex flex-col space-y-2">
                  <label className="text-[11px] font-mono uppercase tracking-wider text-bodyText/60">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-0 py-2.5 bg-transparent border-b border-black/10 focus:border-darkText text-darkText text-sm outline-none transition-all duration-300"
                    placeholder="jane@company.com"
                  />
                  {formErrors.email && <span className="text-[10px] text-red-500 font-mono">{formErrors.email}</span>}
                </div>

                {/* Message */}
                <div className="flex flex-col space-y-2">
                  <label className="text-[11px] font-mono uppercase tracking-wider text-bodyText/60">Message</label>
                  <textarea
                    name="message"
                    rows="4"
                    value={formData.message}
                    onChange={handleInputChange}
                    className="w-full px-0 py-2.5 bg-transparent border-b border-black/10 focus:border-darkText text-darkText text-sm outline-none transition-all duration-300 resize-none"
                    placeholder="Describe your initiative..."
                  />
                  {formErrors.message && <span className="text-[10px] text-red-500 font-mono">{formErrors.message}</span>}
                </div>

                {/* Submit */}
                <div className="pt-4">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="text-[13px] font-semibold text-darkText hover:opacity-80 transition-opacity duration-300 flex items-center space-x-1 disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <span>Sending Transmission...</span>
                    ) : (
                      <>
                        <span>Send Message</span>
                        <span>→</span>
                      </>
                    )}
                  </button>
                </div>

              </form>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-left py-8 space-y-4"
              >
                <h3 className="text-xl font-bold text-darkText">Message Sent.</h3>
                <p className="text-bodyText text-sm font-light leading-relaxed max-w-sm">
                  We have received your transmission securely. An engineer will respond directly within 12 business hours.
                </p>
                <button
                  onClick={() => setIsSuccess(false)}
                  className="text-[12px] font-semibold text-darkText underline mt-2"
                >
                  Send another message
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

      </section>
    </div>
  );
}
