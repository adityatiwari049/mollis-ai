import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import HeroSpline from './components/HeroSpline';
import SiteNav from './components/SiteNav';
import SiteFooter from './components/SiteFooter';
import LogoMarquee from './components/LogoMarquee';
import ServicesShowcase from './components/ServicesShowcase';

export default function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [formStatus, setFormStatus] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: ''
  });

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'services', 'products', 'about', 'contact'];
      let current = 'home';

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el) {
          const top = el.offsetTop - 150;
          if (window.scrollY >= top) {
            current = sectionId;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setFormStatus('Sending...');

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        body: JSON.stringify(formData),
        headers: { 
          'Accept': 'application/json',
          'Content-Type': 'application/json'
        }
      });
      if (res.ok) {
        setFormStatus("Thanks — we'll be in touch shortly.");
        setFormData({ name: '', email: '', company: '', message: '' });
      } else {
        throw new Error('bad status');
      }
    } catch {
      setFormStatus('Could not send right now — email us directly at hello@mollis.ai');
    }
  };

  const toggleMobileMenu = (force) => {
    setIsMobileMenuOpen((prev) => (typeof force === 'boolean' ? force : !prev));
  };

  const handleLinkClick = (e, id) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const target = document.getElementById(id);
    if (target) {
      const offsetTop = target.offsetTop - 80;
      window.scrollTo({ top: offsetTop, behavior: 'smooth' });
    }
  };

  const services = [
    {
      title: 'Data Engineering',
      desc: 'Reliable pipelines and data lakes that keep your models fed with clean, structured input.',
    },
    {
      title: 'Custom LLM Development',
      desc: 'Models shaped around your domain — your terminology, your rules, your evaluation criteria.',
    },
    {
      title: 'LLM Training From Scratch',
      desc: 'From architecture choices to distributed training runs, built for your hardware and timeline.',
    },
    {
      title: 'Enterprise RAG',
      desc: 'Search and retrieval over your documents so answers stay grounded in what your org actually knows.',
    },
    {
      title: 'AI Agents',
      desc: 'Workflows that handle multi-step tasks inside your existing tools, with clear audit trails.',
    },
    {
      title: 'Private AI Deployment',
      desc: 'On-prem and VPC setups where your data never leaves your perimeter.',
    },
  ];

  const products = [
    {
      title: 'Custom Large & Small Language Models',
      desc: 'Full-scale and lightweight models trained on proprietary data — tuned for accuracy, speed, or both.',
    },
    {
      title: 'Multimodal RAG System',
      desc: 'Search across PDFs, images, and internal wikis in one retrieval layer your team can trust.',
    },
    {
      title: 'Agentic AI',
      desc: 'Agents that plan, call APIs, and complete tasks end-to-end with human oversight built in.',
    },
  ];

  const processSteps = [
    {
      step: '01',
      title: 'Understand the problem',
      desc: 'We start with your constraints — data, latency, compliance — before writing a single line of code.'
    },
    {
      step: '02',
      title: 'Build and iterate',
      desc: 'Small, focused sprints with working prototypes each week. No six-month black boxes.'
    },
    {
      step: '03',
      title: 'Ship and support',
      desc: 'Production deployment with monitoring, documentation, and a team that stays reachable.'
    }
  ];

  return (
    <div className="min-h-screen flex flex-col relative" style={{ backgroundColor: 'var(--bg)' }}>
      <Helmet>
        <title>MOLLIS AI | Enterprise AI & Custom LLMs</title>
        <meta name="description" content="MOLLIS AI helps enterprises ship production AI—from custom language models and agents to the infrastructure that runs them." />
        <link rel="canonical" href="https://mollisai.ai/" />
        <meta property="og:title" content="MOLLIS AI | Enterprise AI & Custom LLMs" />
        <meta property="og:description" content="MOLLIS AI helps enterprises ship production AI—from custom language models and agents to the infrastructure that runs them." />
        <meta name="twitter:title" content="MOLLIS AI | Enterprise AI & Custom LLMs" />
        <meta name="twitter:description" content="MOLLIS AI helps enterprises ship production AI—from custom language models and agents to the infrastructure that runs them." />
      </Helmet>
      {/* Global Animated Background */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] rounded-full blur-[160px] animate-pulse" style={{ background: 'var(--accent)', opacity: 0.15 }}></div>
        <div className="absolute bottom-[-20%] right-[-10%] w-[70%] h-[70%] rounded-full blur-[160px] animate-pulse" style={{ background: 'var(--accent-dim)', opacity: 0.1, animationDelay: '2s' }}></div>
      </div>

      <div className="relative z-10 flex flex-col flex-1">
        <SiteNav
        activeSection={activeSection}
        isMobileMenuOpen={isMobileMenuOpen}
        onToggleMenu={toggleMobileMenu}
        onSectionClick={handleLinkClick}
      />

      <section className="hero" id="home">
        <div className="hero-inner">
          <div className="hero-copy text-left">
            <h1>Building <span className="accent">AI</span><br />that matters.</h1>
            <p className="hero-desc">
              We help enterprises ship production AI — from custom models to the infrastructure that runs them.
            </p>
            <div className="hero-actions">
              <a href="#contact" onClick={(e) => handleLinkClick(e, 'contact')} className="btn-solid">
                Let's Talk <span className="arrow">→</span>
              </a>
              <a href="#services" onClick={(e) => handleLinkClick(e, 'services')} className="link-dot">
                See what we do
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <HeroSpline />
          </div>
        </div>

        <LogoMarquee />
      </section>

      <section className="process" id="process">
        <div className="section-inner">
          <div className="process-header text-left">
            <span className="eyebrow">How we work</span>
            <h2>A straightforward path from idea to production.</h2>
            <p className="section-desc">
              No buzzword decks. We partner closely with a small number of teams and stay involved through launch.
            </p>
          </div>

          <div className="process-steps">
            {processSteps.map((item) => (
              <div key={item.step} className="process-step text-left" data-step={item.step}>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="services" id="services">
        <div className="section-inner">
          <div className="section-head text-left">
            <span className="eyebrow">What we do</span>
            <h2>From data pipelines to deployed models.</h2>
            <p className="section-desc">
              Hover or click to explore — each area is something we build and run in production every day.
            </p>
          </div>

          <ServicesShowcase services={services} />
        </div>
      </section>

      <section className="products" id="products">
        <div className="section-inner">
          <div className="section-head text-left">
            <span className="eyebrow">Platforms</span>
            <h2>Systems we've shipped.</h2>
            <p className="section-desc">
              Three core platforms we build and run for clients — each designed to live inside your environment.
            </p>
          </div>

          <div className="product-showcase text-left">
            {products.map((p, i) => (
              <article key={p.title} className="product-block">
                <span className="product-index">{String(i + 1).padStart(2, '0')}</span>
                <div>
                  <h3>{p.title}</h3>
                  <p>{p.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="about" id="about">
        <div className="section-inner about-grid text-left">
          <div>
            <span className="eyebrow">About</span>
            <h2>Small team, hard problems.</h2>
            <p className="section-desc">
              MOLLIS AI was started by engineers who left large labs to build AI infrastructure without the overhead.
              We take on a handful of enterprise partners at a time — by choice, not capacity.
            </p>
          </div>
          <div className="stats">
            <div className="stat">
              <span className="stat-num">40+</span>
              <span className="stat-label">Enterprise deployments</span>
            </div>
            <div className="stat">
              <span className="stat-num">99.98%</span>
              <span className="stat-label">Platform uptime</span>
            </div>
            <div className="stat">
              <span className="stat-num">12</span>
              <span className="stat-label">Countries served</span>
            </div>
          </div>
        </div>
      </section>

      <section className="contact" id="contact">
        <div className="section-inner contact-grid text-left">
          <div>
            <span className="eyebrow">Contact</span>
            <h2>Let's talk about your project.</h2>
            <p className="section-desc">We reply within one business day. No sales pitch on the first call.</p>
          </div>

          <form className="contact-form" id="contactForm" onSubmit={handleFormSubmit}>
            <div className="form-row">
              <input
                type="text"
                name="name"
                placeholder="Full name"
                value={formData.name}
                onChange={handleInputChange}
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Work email"
                value={formData.email}
                onChange={handleInputChange}
                required
              />
            </div>
            <input
              type="text"
              name="company"
              placeholder="Company"
              value={formData.company}
              onChange={handleInputChange}
            />
            <textarea
              name="message"
              rows={4}
              placeholder="Tell us about your project"
              value={formData.message}
              onChange={handleInputChange}
              required
            ></textarea>
            <button type="submit" className="btn-solid">Send message <span className="arrow">→</span></button>
            <p className="form-status" id="formStatus">{formStatus}</p>
          </form>
        </div>
      </section>

      <SiteFooter onSectionClick={handleLinkClick} />

      </div>
    </div>
  );
}
