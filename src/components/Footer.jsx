import React from 'react';

export default function Footer({ setCurrentPage }) {
  const handleNavClick = (pageId) => {
    setCurrentPage(pageId);
    window.location.hash = pageId;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-white/5 bg-cardNavy overflow-hidden py-10">
      <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row items-center justify-between gap-4">
        
        {/* Left: Signature */}
        <div className="text-[12px] font-medium text-darkText/80">
          © {new Date().getFullYear()} MOLLIS AI. All rights reserved.
        </div>

        {/* Center: Minimal Navigation */}
        <div className="flex space-x-6 text-[12px] text-bodyText/70">
          <button onClick={() => handleNavClick('home')} className="hover:text-darkText transition-colors">Home</button>
          <button onClick={() => handleNavClick('services')} className="hover:text-darkText transition-colors">Services</button>
          <button onClick={() => handleNavClick('products')} className="hover:text-darkText transition-colors">Products</button>
          <button onClick={() => handleNavClick('contact')} className="hover:text-darkText transition-colors">Contact</button>
        </div>

        {/* Right: Subtitle */}
        <div className="text-[11px] font-mono text-bodyText/50 tracking-wider">
          ENGINEERING INTELLIGENCE.
        </div>

      </div>
    </footer>
  );
}
