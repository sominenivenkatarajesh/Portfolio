import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { PageHeader, PageContainer } from '../components/Shared';
import { GithubIcon, LinkedinIcon, MailIcon, WhatsAppIcon, MapPinIcon } from '../components/Icons';

const Contact = ({ data, standalone = true }) => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('Sending...');
    try {
      const apiUrl = import.meta.env.VITE_API_URL || '';
      const res = await fetch(`${apiUrl}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (res.ok) {
        const senderName = formData.name && formData.name.trim() ? formData.name.trim() : '';
        setStatus(`✓ Thank you for reaching out${senderName ? ', ' + senderName : ''}! I will connect with you soon.`);
        setFormData({ name: '', email: '', message: '' });
      } else {
        const errJson = await res.json().catch(() => ({}));
        setStatus(errJson.message || 'Failed to send. Please try again.');
      }
    } catch {
      setStatus('An error occurred. Please email directly to sominenivenkatarajesh@gmail.com.');
    }
  };

  const inputStyle = {
    width: '100%',
    background: '#0d0d0d',
    border: '1px solid var(--border)',
    borderRadius: '4px',
    padding: '12px 14px',
    color: 'var(--text-main)',
    fontSize: '0.9rem',
    fontFamily: "'Inter', sans-serif",
    outline: 'none',
    transition: 'border-color 0.3s ease',
  };

  const contact = data?.contact;

  const form = (
    <div className="grid-responsive" style={{ marginTop: '1rem' }}>
      {/* Left — info & icon-only channels */}
      <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
        <p style={{ color: 'var(--text-secondary)', lineHeight: '1.7', marginBottom: '1.5rem', fontSize: '0.95rem' }}>
          I am actively seeking entry-level software engineer roles, graduate trainee positions, and full-stack internships. Reach out via the channels below or send a direct message.
        </p>

        {/* Icon-Only Social Links */}
        <div className="contact-social-icons" style={{ marginBottom: '1.5rem' }}>
          {contact?.linkedin && (
            <a
              href={contact.linkedin}
              target="_blank"
              rel="noreferrer"
              className="contact-icon-btn linkedin"
              title="LinkedIn Profile"
              aria-label="LinkedIn"
            >
              <LinkedinIcon size={22} />
            </a>
          )}
          {contact?.github && (
            <a
              href={contact.github}
              target="_blank"
              rel="noreferrer"
              className="contact-icon-btn"
              title="GitHub Profile"
              aria-label="GitHub"
            >
              <GithubIcon size={22} />
            </a>
          )}
          {contact?.whatsapp && (
            <a
              href={contact.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="contact-icon-btn whatsapp"
              title="WhatsApp Chat"
              aria-label="WhatsApp"
            >
              <WhatsAppIcon size={22} />
            </a>
          )}
          {contact?.email && (
            <a
              href={`mailto:${contact.email}`}
              className="contact-icon-btn"
              title="Email Direct"
              aria-label="Email"
            >
              <MailIcon size={22} />
            </a>
          )}
        </div>

        {contact?.location && (
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', color: 'var(--text-secondary)', background: 'var(--bg-surface)', border: '1px solid var(--border)', padding: '6px 12px', borderRadius: 'var(--radius-sm)', fontSize: '0.8rem', fontFamily: 'var(--font-mono)' }}>
            <MapPinIcon size={16} color="var(--accent)" />
            <span>{contact.location} (Open to Relocation)</span>
          </div>
        )}
      </motion.div>

      {/* Right — form */}
      <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.1 }}>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          <div>
            <label style={{ display: 'block', fontFamily: 'monospace', fontSize: '0.78rem', color: 'var(--text-dim)', marginBottom: '0.5rem', letterSpacing: '0.06em' }}>
              Name
            </label>
            <input
              type="text" required style={inputStyle}
              value={formData.name}
              placeholder="Your name"
              onFocus={e => e.target.style.borderColor = 'var(--primary)'}
              onBlur={e => e.target.style.borderColor = 'rgba(100, 255, 218, 0.15)'}
              onChange={e => setFormData({ ...formData, name: e.target.value })}
            />
          </div>
          <div>
            <label style={{ display: 'block', fontFamily: 'monospace', fontSize: '0.78rem', color: 'var(--text-dim)', marginBottom: '0.5rem', letterSpacing: '0.06em' }}>
              Email
            </label>
            <input
              type="email" required style={inputStyle}
              value={formData.email}
              placeholder="your@email.com"
              onFocus={e => e.target.style.borderColor = 'var(--primary)'}
              onBlur={e => e.target.style.borderColor = 'rgba(100, 255, 218, 0.15)'}
              onChange={e => setFormData({ ...formData, email: e.target.value })}
            />
          </div>
          <div>
            <label style={{ display: 'block', fontFamily: 'monospace', fontSize: '0.78rem', color: 'var(--text-dim)', marginBottom: '0.5rem', letterSpacing: '0.06em' }}>
              Message
            </label>
            <textarea
              rows="5" required style={{ ...inputStyle, resize: 'vertical' }}
              value={formData.message}
              placeholder="Your message..."
              onFocus={e => e.target.style.borderColor = 'var(--primary)'}
              onBlur={e => e.target.style.borderColor = 'rgba(100, 255, 218, 0.15)'}
              onChange={e => setFormData({ ...formData, message: e.target.value })}
            />
          </div>
          <button type="submit" className="btn-primary" style={{ alignSelf: 'flex-start', marginTop: '0.25rem' }}>
            Send Message →
          </button>
          {status && (
            <p style={{
              fontFamily: 'monospace',
              fontSize: '0.82rem',
              color: status.startsWith('✓') ? 'var(--primary)' : '#ff6b6b',
              marginTop: '0.25rem'
            }}>
              {status}
            </p>
          )}
        </form>
      </motion.div>
    </div>
  );

  if (!standalone) return form;

  return (
    <PageContainer>
      <PageHeader title="Get In Touch" subtitle="Feel free to reach out — I'm always open to new opportunities." />
      {form}
    </PageContainer>
  );
};

export default Contact;
