import React from 'react';
import { motion } from 'framer-motion';

export default function Products({ setCurrentPage, setSelectedProduct }) {
  const products = [
    {
      title: "FinLLM Suite",
      desc: "Specialized language model suite optimized for financial calculations, compliance audits, and semantic research filings."
    },
    {
      title: "Enterprise RAG Platform",
      desc: "Context-aware document platform featuring hybrid vector index structures and private data storage guardrails."
    }
  ];

  const handleRequestDemo = (productName) => {
    if (setSelectedProduct) {
      setSelectedProduct(productName);
    }
    setCurrentPage('contact');
    window.location.hash = 'contact';
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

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
          <span className="text-[11px] font-mono tracking-widest text-bodyText/50 uppercase">Products</span>
          <h1 className="text-4xl md:text-6xl font-display font-bold text-darkText tracking-tight">
            Proprietary Systems.
          </h1>
          <p className="text-bodyText text-base md:text-lg font-light max-w-lg leading-relaxed">
            Off-the-shelf software foundations packaged to run on private, secure cloud containers.
          </p>
        </motion.div>

        {/* Products List (Lots of whitespace) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 text-left">
          {products.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col justify-between space-y-6"
            >
              <div className="space-y-3">
                <h3 className="text-2xl font-bold tracking-tight text-darkText">{item.title}</h3>
                <p className="text-bodyText text-sm leading-relaxed font-light">{item.desc}</p>
              </div>
              <div>
                <button
                  onClick={() => handleRequestDemo(item.title)}
                  className="text-[13px] font-semibold text-darkText hover:opacity-80 transition-opacity duration-300 flex items-center space-x-1"
                >
                  <span>Request Demo</span>
                  <span>→</span>
                </button>
              </div>
            </motion.div>
          ))}
        </div>

      </section>
    </div>
  );
}
