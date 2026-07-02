import React from 'react';
import { motion } from 'framer-motion';
import { Database, Cpu, Bot, Layers, Server, ArrowRight } from 'lucide-react';

export default function Services({ setCurrentPage }) {
  const handleNavClick = (pageId) => {
    setCurrentPage(pageId);
    window.location.hash = pageId;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const services = [
    {
      title: "Data Engineering",
      desc: "Architecting high-throughput data lakes and ETL engines optimized for neural workloads.",
      icon: <Database className="w-5 h-5 text-darkText" />
    },
    {
      title: "Custom LLMs",
      desc: "Domain-specific model architectures tailored to proprietary enterprise operations.",
      icon: <Cpu className="w-5 h-5 text-darkText" />
    },
    {
      title: "AI Agents",
      desc: "Autonomous workflow pipelines executing multi-step business logic securely.",
      icon: <Bot className="w-5 h-5 text-darkText" />
    },
    {
      title: "Enterprise RAG",
      desc: "Sub-100ms vector index structures ensuring factually grounded responses.",
      icon: <Layers className="w-5 h-5 text-darkText" />
    },
    {
      title: "Private AI Infrastructure",
      desc: "Air-gapped GPU local servers designed for absolute hardware sovereignty.",
      icon: <Server className="w-5 h-5 text-darkText" />
    }
  ];

  return (
    <div className="relative pt-32 pb-24 overflow-hidden dotted-grid">
      <section className="max-w-4xl mx-auto px-8 py-12 relative z-10 space-y-24">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-left space-y-4"
        >
          <span className="text-[11px] font-mono tracking-widest text-bodyText/50 uppercase">Services</span>
          <h1 className="text-4xl md:text-6xl font-display font-bold text-darkText tracking-tight">
            Capabilities.
          </h1>
          <p className="text-bodyText text-base md:text-lg font-light max-w-lg leading-relaxed">
            Full-stack engineering systems built to transform raw enterprise inputs into private intelligent assets.
          </p>
        </motion.div>

        {/* Services Rows List */}
        <div className="divide-y divide-black/5">
          {services.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col md:flex-row md:items-center justify-between py-8 gap-4"
            >
              <div className="flex items-center space-x-6">
                <div className="w-10 h-10 rounded-full bg-white/35 flex items-center justify-center shrink-0">
                  {item.icon}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-darkText tracking-tight">{item.title}</h3>
                  <p className="text-bodyText text-sm font-light mt-0.5 leading-relaxed max-w-lg">{item.desc}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Clean Footer Link */}
        <div className="border-t border-black/5 pt-16 flex justify-between items-center">
          <p className="text-bodyText text-xs font-light max-w-xs">
            Have a custom workflow initiative? Partner with our engineers directly.
          </p>
          <button
            onClick={() => handleNavClick('contact')}
            className="text-[13px] font-semibold text-darkText hover:opacity-85 transition-opacity duration-300 flex items-center space-x-1"
          >
            <span>Let's Talk</span>
            <span>→</span>
          </button>
        </div>

      </section>
    </div>
  );
}
