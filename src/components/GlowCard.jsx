import React from 'react';
import { motion } from 'framer-motion';

export default function GlowCard({ children, className = '', delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.7, delay, ease: [0.21, 1.02, 0.43, 1.01] }}
      whileHover={{ y: -8, transition: { duration: 0.25 } }}
      className={`glass-card p-8 rounded-2xl relative overflow-hidden group transition-all duration-300 hover:border-accentBlue/30 hover:shadow-[0_12px_40px_-12px_rgba(37,99,235,0.25)] ${className}`}
    >
      {/* Outer border glow glow */}
      <div className="absolute -inset-[1px] bg-gradient-to-r from-accentBlue via-accentPurple to-accentCyan rounded-2xl opacity-0 group-hover:opacity-10 transition-opacity duration-500 -z-10" />
      
      {/* Inner radial gradient background highlight */}
      <div className="absolute inset-0 bg-gradient-to-br from-accentBlue/5 via-transparent to-accentCyan/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
      
      <div className="relative z-10 h-full flex flex-col">
        {children}
      </div>
    </motion.div>
  );
}
