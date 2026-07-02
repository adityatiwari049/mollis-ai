import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar({ currentPage, setCurrentPage }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Home', id: 'home' },
    { label: 'Services', id: 'services' },
    { label: 'Products', id: 'products' },
    { label: 'About', id: 'about' },
    { label: 'Contact', id: 'contact' },
  ];

  const handleNavClick = (pageId) => {
    if (pageId === 'about') {
      setCurrentPage('home');
      window.location.hash = 'home';
      setTimeout(() => {
        const capabilitiesSec = document.getElementById('capabilities-section');
        if (capabilitiesSec) capabilitiesSec.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      setCurrentPage(pageId);
      window.location.hash = pageId;
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled 
          ? 'bg-black/60 backdrop-blur-2xl border-b border-white/10 py-3 shadow-lg' 
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-8 flex items-center justify-between">
        
        {/* Left: Logo Box */}
        <div 
          onClick={() => handleNavClick('home')} 
          className="flex items-center cursor-pointer group"
        >
          <div className="bg-white rounded-full px-6 py-2.5 flex items-center justify-center shadow-sm group-hover:shadow-md transition-all">
            <img src="/logo.png" alt="MOLLIS AI" className="h-8 md:h-10 w-auto object-contain" />
          </div>
        </div>
 
        {/* Center: Navigation Links */}
        <div className="hidden md:flex items-center space-x-8">
          {navItems.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <div key={item.id} className="relative py-1">
                <button
                  onClick={() => handleNavClick(item.id)}
                  className={`text-[12.5px] font-medium tracking-wide transition-colors duration-300 ${
                    isActive 
                      ? 'text-white' 
                      : 'text-bodyText/70 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
                {isActive && (
                  <span className="absolute bottom-[-4px] left-0 right-0 h-[2px] bg-accentBlue rounded-full" />
                )}
              </div>
            );
          })}
        </div>
 
        {/* Right: Circular Let's Talk CTA */}
        <div className="hidden md:block">
          <button
            onClick={() => handleNavClick('contact')}
            className="group flex items-center space-x-2 text-[12.5px] font-semibold text-white hover:text-accentBlue transition-colors duration-300"
          >
            <span>Let's Talk</span>
            <div className="w-6 h-6 rounded-full border border-white/25 flex items-center justify-center group-hover:border-accentBlue transition-colors duration-300">
              <svg className="w-2.5 h-2.5 text-white group-hover:text-accentBlue transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </div>
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden text-white hover:opacity-85 p-2"
        >
          {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden border-t border-white/5 absolute top-full left-0 right-0 overflow-hidden bg-bgDeep"
          >
            <div className="px-8 py-6 flex flex-col space-y-4">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`text-left py-2 text-sm font-medium tracking-tight transition-colors duration-300 ${
                    currentPage === item.id
                      ? 'text-white'
                      : 'text-bodyText/70 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <div className="pt-4 border-t border-white/5">
                <button
                  onClick={() => handleNavClick('contact')}
                  className="w-full text-left py-2 text-sm font-semibold text-white flex items-center justify-between"
                >
                  <span>Let's Talk</span>
                  <span>→</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
