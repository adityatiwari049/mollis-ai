import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { GraduationCap, Briefcase, Users } from 'lucide-react';
import SiteNav from '../components/SiteNav';
import SiteFooter from '../components/SiteFooter';
import { CAREERS_FORM_ENDPOINT } from '../config/careers';

const openings = [
  {
    icon: GraduationCap,
    title: 'Internships',
    desc: '6-month programs for students and recent grads working on real ML systems alongside senior engineers.',
  },
  {
    icon: Briefcase,
    title: 'Full-time roles',
    desc: 'Engineering, research, and product positions for people who want to ship production AI at scale.',
  },
  {
    icon: Users,
    title: 'Open applications',
    desc: "Don't see your role listed? Tell us what you'd bring to the team — we hire for talent, not just titles.",
  },
];

const POSITIONS = [
  'Internship',
  'Full-time — Software Engineer',
  'Full-time — ML / Research Engineer',
  'Full-time — Data Engineer',
  'Open application',
];

const initialForm = {
  name: '',
  email: '',
  phone: '',
  position: '',
  linkedin: '',
  portfolio: '',
  message: '',
};

export default function Careers() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [formData, setFormData] = useState(initialForm);
  const [formStatus, setFormStatus] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const toggleMobileMenu = (force) => {
    setIsMobileMenuOpen((prev) => (typeof force === 'boolean' ? force : !prev));
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setFormStatus('Sending application...');

    try {
      const res = await fetch(CAREERS_FORM_ENDPOINT, {
        method: 'POST',
        body: JSON.stringify(formData),
        headers: { 
          'Accept': 'application/json',
          'Content-Type': 'application/json'
        },
      });
      const data = await res.json().catch(() => ({}));

      if (res.ok && data.ok) {
        setFormStatus("Application sent! We'll review it and get back to you soon.");
        setFormData(initialForm);
      } else {
        throw new Error(data.error || 'Send failed');
      }
    } catch {
      setFormStatus('Could not send right now. Please email us directly with your resume.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Helmet>
        <title>Careers at MOLLIS AI | Build AI that matters</title>
        <meta name="description" content="Join MOLLIS AI. We're looking for curious engineers, researchers, and builders for internships and full-time roles in machine learning and data engineering." />
        <link rel="canonical" href="https://mollisai.ai/careers" />
        <meta property="og:title" content="Careers at MOLLIS AI | Build AI that matters" />
        <meta property="og:description" content="Join MOLLIS AI. We're looking for curious engineers, researchers, and builders for internships and full-time roles in machine learning and data engineering." />
        <meta name="twitter:title" content="Careers at MOLLIS AI | Build AI that matters" />
        <meta name="twitter:description" content="Join MOLLIS AI. We're looking for curious engineers, researchers, and builders for internships and full-time roles in machine learning and data engineering." />
      </Helmet>
      <SiteNav
        isMobileMenuOpen={isMobileMenuOpen}
        onToggleMenu={toggleMobileMenu}
      />

      <main className="careers-page">
        <section className="careers-hero">
          <div className="section-inner text-left">
            <span className="eyebrow">Careers</span>
            <h1>Build AI that ships to production.</h1>
            <p className="section-desc">
              We're looking for curious engineers, researchers, and builders — internships and full-time roles welcome.
            </p>
          </div>
        </section>

        <section className="careers-openings">
          <div className="section-inner">
            <div className="glass-cards text-left">
              {openings.map((item) => {
                const Icon = item.icon;
                return (
                  <article key={item.title} className="glass-card">
                    <div className="glass-card-shine" aria-hidden="true" />
                    <div className="glass-card-icon">
                      <Icon size={22} strokeWidth={1.75} />
                    </div>
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="careers-form-section">
          <div className="section-inner text-left">
            <span className="eyebrow">Apply now</span>
            <h2>Submit your application</h2>
            <p className="section-desc">
              Fill out the form below — your application will be sent directly to our team by email.
            </p>

            <div className="careers-form-wrap">
              <form className="careers-form" onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="careers-field">
                    <label htmlFor="name">Full name *</label>
                    <input
                      id="name"
                      type="text"
                      name="name"
                      placeholder="Jane Doe"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="careers-field">
                    <label htmlFor="email">Email *</label>
                    <input
                      id="email"
                      type="email"
                      name="email"
                      placeholder="jane@university.edu"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="careers-field">
                    <label htmlFor="phone">Phone</label>
                    <input
                      id="phone"
                      type="tel"
                      name="phone"
                      placeholder="+1 555 000 0000"
                      value={formData.phone}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="careers-field">
                    <label htmlFor="position">Position *</label>
                    <select
                      id="position"
                      name="position"
                      value={formData.position}
                      onChange={handleChange}
                      required
                    >
                      <option value="" disabled>Select a role</option>
                      {POSITIONS.map((role) => (
                        <option key={role} value={role}>{role}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="form-row">
                  <div className="careers-field">
                    <label htmlFor="linkedin">LinkedIn</label>
                    <input
                      id="linkedin"
                      type="url"
                      name="linkedin"
                      placeholder="https://linkedin.com/in/..."
                      value={formData.linkedin}
                      onChange={handleChange}
                    />
                  </div>
                  <div className="careers-field">
                    <label htmlFor="portfolio">Portfolio / GitHub</label>
                    <input
                      id="portfolio"
                      type="url"
                      name="portfolio"
                      placeholder="https://github.com/..."
                      value={formData.portfolio}
                      onChange={handleChange}
                    />
                  </div>
                </div>

                <div className="careers-field">
                  <label htmlFor="message">Cover letter / message *</label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    placeholder="Tell us about yourself, your experience, and why you'd like to join..."
                    value={formData.message}
                    onChange={handleChange}
                    required
                  />
                </div>

                <button type="submit" className="btn-solid" disabled={isSubmitting}>
                  {isSubmitting ? 'Sending...' : 'Submit application'} <span className="arrow">→</span>
                </button>
                <p className={`form-status${formStatus.includes('sent') ? ' form-status-success' : ''}`}>
                  {formStatus}
                </p>
              </form>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
