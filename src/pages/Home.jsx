import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Server, Database, Layers, Bot, Cpu, ArrowRight, Play, RefreshCw } from 'lucide-react';
import HeroSpline from '../components/HeroSpline';

export default function Home({ setCurrentPage }) {
  const [sandboxTab, setSandboxTab] = useState('token');
  const [tokenText, setTokenText] = useState("MOLLIS AI engineers private intelligence models.");
  const [quantizeBits, setQuantizeBits] = useState(4);
  const [ragQuery, setRagQuery] = useState("Q3 compliance report details");
  const [ragResults, setRagResults] = useState([]);
  const [isSearchingRAG, setIsSearchingRAG] = useState(false);

  const handleNavClick = (pageId) => {
    setCurrentPage(pageId);
    window.location.hash = pageId;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleScrollToCapabilities = () => {
    const section = document.getElementById('capabilities-section');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // RAG mock DB
  const mockNodes = [
    { title: "Compliance_Q3_Securities.pdf", score: 0.94, vector: [0.12, 0.85, 0.44] },
    { title: "Corporate_Tax_Ingestion_Ledger.xls", score: 0.88, vector: [0.34, 0.72, 0.51] },
    { title: "Employee_Operations_Manual_v4.pdf", score: 0.41, vector: [0.89, 0.15, 0.22] },
    { title: "Archived_Press_Release_2023.txt", score: 0.23, vector: [0.95, 0.08, 0.11] }
  ];

  const triggerRAGSearch = () => {
    setIsSearchingRAG(true);
    setRagResults([]);
    setTimeout(() => {
      setRagResults(mockNodes);
      setIsSearchingRAG(false);
    }, 800);
  };

  // Helper to split text into pseudo-tokens
  const getTokens = (text) => {
    return text.split(/(\s+)/).map((word, idx) => {
      if (word.trim() === '') return { text: word, id: idx, weight: 0 };
      // Assign deterministic hash weight for color mapping
      const hash = word.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
      const weight = (hash % 5) + 1; // 1 to 5 scale
      return { text: word, id: idx, weight };
    });
  };

  // Services
  const services = [
    {
      title: "Data Engineering",
      desc: "Architecting high-throughput data lakes and ETL engines optimized for neural workloads.",
      icon: <Database className="w-5 h-5 text-accentBlue" />
    },
    {
      title: "Custom LLMs",
      desc: "Domain-specific model architectures tailored to proprietary enterprise operations.",
      icon: <Cpu className="w-5 h-5 text-accentBlue" />
    },
    {
      title: "AI Agents",
      desc: "Autonomous workflow pipelines executing multi-step business logic securely.",
      icon: <Bot className="w-5 h-5 text-accentBlue" />
    },
    {
      title: "Enterprise RAG",
      desc: "Sub-100ms vector index structures ensuring factually grounded responses.",
      icon: <Layers className="w-5 h-5 text-accentBlue" />
    },
    {
      title: "Private AI Infrastructure",
      desc: "Air-gapped GPU local servers designed for absolute hardware sovereignty.",
      icon: <Server className="w-5 h-5 text-accentBlue" />
    }
  ];

  // Products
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

  return (
    <div className="relative w-full overflow-hidden dotted-grid">
      
      {/* HERO SECTION */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-accentBlue/20 rounded-full blur-[150px] animate-pulse" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-accentCyan/10 rounded-full blur-[150px] animate-pulse" style={{ animationDelay: '2s' }} />
      </div>
      <section className="min-h-screen w-full max-w-7xl mx-auto px-8 flex flex-col justify-between pt-32 lg:pt-16 pb-12 relative z-10">
        <div className="flex-grow flex flex-col lg:flex-row items-center justify-between gap-12 w-full">
          <div className="flex-1 flex flex-col justify-center text-left space-y-6 z-10">
            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="text-5xl md:text-7xl lg:text-[76px] font-display font-extrabold tracking-tight leading-[1.08] text-transparent bg-clip-text bg-gradient-to-br from-white via-white to-accentBlue/70 pb-2"
            >
              Building <span className="text-transparent bg-clip-text bg-gradient-to-r from-accentBlue to-accentCyan">AI</span><br />That Matters.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="text-textLight font-sans text-base md:text-lg max-w-lg leading-relaxed font-light"
            >
              We engineer premium distributed intelligence solutions for world-class enterprises.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center space-x-6 pt-3"
            >
              <button
                onClick={() => handleNavClick('contact')}
                className="relative group px-6 py-2.5 rounded-full text-xs font-semibold tracking-wide text-white transition-all duration-300 flex items-center space-x-1.5 overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-accentBlue/40 to-accentCyan/40 rounded-full blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute inset-0 rounded-full border border-accentBlue/40 group-hover:border-transparent transition-colors duration-300" />
                <div className="absolute inset-[1px] rounded-full bg-black/80 group-hover:bg-accentBlue/20 transition-colors duration-300" />
                <span className="relative z-10">Let's Talk</span>
                <span className="relative z-10 font-sans transform group-hover:translate-x-1 transition-transform">→</span>
              </button>

              <button
                onClick={handleScrollToCapabilities}
                className="text-[12.5px] font-medium text-textLight hover:text-white transition-colors flex items-center space-x-1.5"
              >
                <span className="text-accentBlue text-sm leading-none">•</span>
                <span>Explore Services</span>
              </button>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="flex-1 w-full lg:w-1/2 flex items-center justify-center"
          >
            <HeroSpline />
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="w-full border-t border-white/5 pt-10 mt-12 flex flex-col md:flex-row items-center justify-between gap-6"
        >
          <span className="text-[10px] font-mono tracking-[0.25em] text-textLight/40 uppercase font-bold select-none shrink-0">
            Trusted by innovators
          </span>
          <div className="flex flex-wrap items-center justify-center md:justify-end gap-x-8 gap-y-4 text-textLight/40 text-xs tracking-wider select-none font-semibold">
            <span>OpenAI</span>
            <span>NVIDIA</span>
            <span>Google</span>
            <span>Microsoft</span>
            <span>AWS</span>
            <span>MongoDB</span>
          </div>
        </motion.div>
      </section>

      {/* SERVICES SECTION */}
      <section id="capabilities-section" className="py-32 w-full border-t border-white/5 bg-cardNavy/20">
        <div className="max-w-4xl mx-auto px-8 space-y-16">
          <div className="text-left space-y-4">
            <h2 className="text-3xl md:text-5xl font-display font-bold tracking-tight text-white">
              Capabilities
            </h2>
            <p className="text-textLight text-base font-light max-w-md">
              Full-stack deep learning architecture and secure systems deployment.
            </p>
          </div>

          <div className="divide-y divide-white/5">
            {services.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className="group flex items-center justify-between py-7 px-6 rounded-2xl hover:bg-white/[0.02] hover:backdrop-blur-sm border border-transparent hover:border-white/5 hover:-translate-y-1 hover:shadow-[0_8px_30px_rgba(124,58,237,0.08)] transition-all duration-500 cursor-pointer"
              >
                <div className="flex items-center space-x-6">
                  <div className="w-12 h-12 rounded-xl bg-white/[0.03] border border-white/10 flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:bg-accentBlue/10 group-hover:border-accentBlue/30 transition-all duration-500">
                    {item.icon}
                  </div>
                  <div className="text-left">
                    <h4 className="text-lg font-bold text-white tracking-tight group-hover:text-accentCyan transition-colors">{item.title}</h4>
                    <p className="text-textLight text-sm font-light mt-1 leading-relaxed group-hover:text-white/80 transition-colors">{item.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* INTERACTIVE DEVELOPER SANDBOX (New Interactive Component) */}
      <section className="py-32 w-full border-t border-white/5 bg-black/30">
        <div className="max-w-4xl mx-auto px-8 space-y-12">
          
          <div className="text-left space-y-4">
            <span className="text-[10px] uppercase font-mono tracking-[0.25em] text-accentBlue font-bold">Interactive Sandbox</span>
            <h2 className="text-3xl md:text-5xl font-display font-bold tracking-tight text-white">
              Model Diagnostics
            </h2>
            <p className="text-textLight text-base font-light max-w-md">
              Interact directly with simulated core vector routing and tokenizer layers.
            </p>
          </div>

          {/* Sandbox Controls (Tabs) */}
          <div className="flex space-x-2 border-b border-white/5 pb-4">
            <button
              onClick={() => setSandboxTab('token')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold tracking-wide transition-all ${
                sandboxTab === 'token' 
                  ? 'bg-white/[0.06] text-white border border-white/10' 
                  : 'text-textLight/70 hover:text-white'
              }`}
            >
              Tokenization
            </button>
            <button
              onClick={() => setSandboxTab('quantize')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold tracking-wide transition-all ${
                sandboxTab === 'quantize' 
                  ? 'bg-white/[0.06] text-white border border-white/10' 
                  : 'text-textLight/70 hover:text-white'
              }`}
            >
              Quantization Precision
            </button>
            <button
              onClick={() => setSandboxTab('rag')}
              className={`px-4 py-2 rounded-xl text-xs font-semibold tracking-wide transition-all ${
                sandboxTab === 'rag' 
                  ? 'bg-white/[0.06] text-white border border-white/10' 
                  : 'text-textLight/70 hover:text-white'
              }`}
            >
              Vector Retrieval
            </button>
          </div>

          {/* Tab Content Display */}
          <div className="relative p-[1px] rounded-[1.5rem] overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-accentBlue/20 to-transparent opacity-50 group-hover:opacity-100 transition-opacity duration-700" />
            <div className="relative bg-black/60 backdrop-blur-xl p-8 rounded-[1.5rem] min-h-[250px] flex flex-col justify-between">
              <AnimatePresence mode="wait">
              
              {/* Tab 1: Tokenizer */}
              {sandboxTab === 'token' && (
                <motion.div
                  key="token-tab"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-6 text-left"
                >
                  <div className="flex flex-col space-y-2">
                    <label className="text-[10px] font-mono text-textLight/50 uppercase tracking-widest">Input Text Prompt</label>
                    <input
                      type="text"
                      value={tokenText}
                      onChange={(e) => setTokenText(e.target.value)}
                      className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-sm text-white outline-none focus:border-accentBlue/50"
                      placeholder="Type a sentence to see token weights..."
                    />
                  </div>

                  <div className="space-y-2">
                    <span className="text-[10px] font-mono text-textLight/50 uppercase tracking-widest block">Model Tokens & Weights</span>
                    <div className="flex flex-wrap gap-2.5 py-2">
                      {getTokens(tokenText).map((t, idx) => {
                        if (t.text.trim() === '') return <span key={idx} className="w-2" />;
                        // Draw varying opacity purple chips based on weight
                        const opacities = ["bg-accentBlue/10 border-accentBlue/20", "bg-accentBlue/20 border-accentBlue/30", "bg-accentBlue/30 border-accentBlue/40", "bg-accentBlue/40 border-accentBlue/50", "bg-accentBlue/60 border-accentBlue/70"];
                        return (
                          <motion.span
                            layout
                            key={idx}
                            className={`px-3 py-1.5 rounded-lg border text-xs font-mono text-white ${opacities[t.weight - 1]}`}
                          >
                            {t.text}
                            <span className="text-[8px] text-accentPurple/80 block mt-0.5 leading-none">id: {t.id}</span>
                          </motion.span>
                        );
                      })}
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Tab 2: Quantization Precision */}
              {sandboxTab === 'quantize' && (
                <motion.div
                  key="quantize-tab"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-8 text-left"
                >
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] font-mono text-textLight/50 uppercase tracking-widest">Weight Bit Depth</span>
                      <span className="text-sm font-bold text-accentBlue">{quantizeBits}-bit Precision</span>
                    </div>
                    
                    <input
                      type="range"
                      min="2"
                      max="16"
                      step="2"
                      value={quantizeBits}
                      onChange={(e) => setQuantizeBits(Number(e.target.value))}
                      className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-accentBlue"
                    />
                    <div className="flex justify-between text-[10px] font-mono text-textLight/40">
                      <span>2-bit (Aggressive)</span>
                      <span>4-bit</span>
                      <span>8-bit</span>
                      <span>16-bit (Full FP)</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-6 pt-4 border-t border-white/5">
                    <div>
                      <span className="text-[10px] font-mono text-textLight/50 block mb-1">RAM Capacity</span>
                      <span className="text-xl font-bold text-white">
                        {quantizeBits === 16 ? "64.2 GB" : quantizeBits === 8 ? "32.1 GB" : quantizeBits === 4 ? "16.1 GB" : "8.5 GB"}
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] font-mono text-textLight/50 block mb-1">Generation Speed</span>
                      <span className="text-xl font-bold text-white">
                        {quantizeBits === 16 ? "18 tok/s" : quantizeBits === 8 ? "42 tok/s" : quantizeBits === 4 ? "78 tok/s" : "125 tok/s"}
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] font-mono text-textLight/50 block mb-1">Model Accuracy</span>
                      <span className="text-xl font-bold text-white">
                        {quantizeBits === 16 ? "100%" : quantizeBits === 8 ? "99.2%" : quantizeBits === 4 ? "98.4%" : "91.2%"}
                      </span>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Tab 3: RAG Vector Mapper */}
              {sandboxTab === 'rag' && (
                <motion.div
                  key="rag-tab"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-6 text-left"
                >
                  <div className="flex items-center space-x-3">
                    <input
                      type="text"
                      value={ragQuery}
                      onChange={(e) => setRagQuery(e.target.value)}
                      className="flex-grow bg-black/40 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-white outline-none focus:border-accentBlue/50"
                      placeholder="Query query..."
                    />
                    <button
                      onClick={triggerRAGSearch}
                      disabled={isSearchingRAG}
                      className="px-4 py-2.5 rounded-xl bg-accentBlue hover:opacity-90 text-bgDeep font-bold text-xs uppercase tracking-wider flex items-center space-x-1.5 transition-all"
                    >
                      {isSearchingRAG ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Play className="w-3.5 h-3.5" />}
                      <span>Retrieve</span>
                    </button>
                  </div>

                  <div className="space-y-3 pt-2">
                    <span className="text-[10px] font-mono text-textLight/50 uppercase tracking-widest block">Nearest Neighbor Matches</span>
                    <div className="space-y-2">
                      {ragResults.length === 0 ? (
                        <div className="text-xs text-textLight/50 italic py-4">Click retrieve to calculate vector dot-product similarity...</div>
                      ) : (
                        ragResults.map((node, idx) => (
                          <motion.div
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            key={idx}
                            className="flex justify-between items-center p-3 rounded-xl bg-white/[0.02] border border-white/5 text-xs"
                          >
                            <span className="text-white font-mono">{node.title}</span>
                            <div className="flex items-center space-x-4">
                              <span className="text-textLight/50 font-mono">[{node.vector.join(", ")}]</span>
                              <span className="text-accentBlue font-bold font-mono">{(node.score * 100).toFixed(0)}% Similarity</span>
                            </div>
                          </motion.div>
                        ))
                      )}
                    </div>
                  </div>
                </motion.div>
              )}

              </AnimatePresence>
            </div>
          </div>

        </div>
      </section>

      {/* PRODUCTS SECTION */}
      <section className="py-32 w-full border-t border-white/5">
        <div className="max-w-5xl mx-auto px-8 space-y-20">
          <div className="text-left space-y-4">
            <h2 className="text-3xl md:text-5xl font-display font-bold tracking-tight text-white">
              Proprietary Systems
            </h2>
            <p className="text-textLight text-base font-light max-w-md">
              Production-ready foundations packaged for VPC sovereignty.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 text-left">
            {products.map((p, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="group flex flex-col justify-between space-y-6 p-8 rounded-3xl bg-white/[0.02] border border-white/5 backdrop-blur-md hover:-translate-y-2 hover:bg-white/[0.04] hover:border-white/10 hover:shadow-[0_10px_40px_rgba(124,58,237,0.12)] transition-all duration-500 relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-accentBlue/10 rounded-full blur-[50px] translate-x-10 -translate-y-10 group-hover:bg-accentBlue/20 transition-colors duration-700 pointer-events-none" />
                <div className="space-y-4 relative z-10">
                  <h3 className="text-2xl font-bold tracking-tight text-white group-hover:text-accentCyan transition-colors duration-300">{p.title}</h3>
                  <p className="text-textLight text-sm leading-relaxed font-light group-hover:text-white/80 transition-colors duration-300">{p.desc}</p>
                </div>
                <div className="relative z-10 pt-4">
                  <button
                    onClick={() => handleNavClick('products')}
                    className="text-[13px] font-semibold text-accentBlue hover:text-white transition-colors duration-300 flex items-center space-x-2 group/btn"
                  >
                    <span>Request Demo</span>
                    <span className="transform group-hover/btn:translate-x-1 transition-transform">→</span>
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="py-40 w-full border-t border-white/5 bg-cardNavy/30 text-center">
        <div className="max-w-3xl mx-auto px-8 space-y-8">
          <h2 className="text-4xl md:text-6xl font-display font-extrabold tracking-tight text-white leading-none">
            Let's build.
          </h2>
          <p className="text-textLight text-base font-light max-w-md mx-auto leading-relaxed">
            Partner with us to create enterprise grade deep learning systems that matter.
          </p>
          <div className="pt-4">
            <button
              onClick={() => handleNavClick('contact')}
              className="group mx-auto px-8 py-4 rounded-full bg-accentBlue hover:bg-accentCyan text-bgDeep text-sm font-bold uppercase tracking-wider transition-all duration-500 flex items-center space-x-2 shadow-[0_0_30px_rgba(124,58,237,0.4)] hover:shadow-[0_0_50px_rgba(139,92,246,0.6)] hover:-translate-y-1"
            >
              <span>Book Consultation</span>
              <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
