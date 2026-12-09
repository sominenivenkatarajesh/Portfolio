import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLinkIcon, MailIcon, FileTextIcon } from './Icons';

const Hero = ({
  name,
  badge,
  title,
  tagline,
  profileImage,
  resumeUrl,
  contactUrl,
  projectsUrl
}) => {
  return (
    <section id="hero" className="hero-section">
      {/* Ambient Cyan & Indigo Glows */}
      <div
        style={{
          position: 'absolute',
          top: '30%',
          left: '18%',
          transform: 'translate(-50%, -50%)',
          width: '620px',
          height: '620px',
          background: 'radial-gradient(circle, rgba(34, 211, 238, 0.1) 0%, transparent 70%)',
          pointerEvents: 'none',
          zIndex: 0,
        }}
        aria-hidden="true"
      />
      <div
        style={{
          position: 'absolute',
          top: '45%',
          right: '8%',
          transform: 'translate(20%, -50%)',
          width: '540px',
          height: '540px',
          background: 'radial-gradient(circle, rgba(139, 92, 246, 0.12) 0%, transparent 70%)',
          pointerEvents: 'none',
          zIndex: 0,
        }}
        aria-hidden="true"
      />

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div className="hero-bento-grid">
          {/* Left/Center Column: Hero Content Bento Card */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="hero-bento-card"
          >
            {/* 1. Pill Tag */}
            <div className="hero-badge">
              <span className="section-tag-dot" />
              <span>{badge || '4TH YEAR B.TECH CSE • FULL-STACK & SOFTWARE DEVELOPER'}</span>
            </div>

            {/* 2. Ultra-Bold Name & Gradient Title */}
            <h1 className="hero-headline">
              <span className="hero-name">{name || 'SOMINENI VENKATA RAJESH'}</span>
              <span className="hero-role">{title || 'FULL-STACK DEVELOPER & SOFTWARE ENGINEER'}</span>
            </h1>

            {/* 3. Description */}
            <p className="hero-tagline">
              {tagline || 'I engineer high-performance web applications and resilient systems with MERN Stack, Django, PHP, and Python. Final-year CSE student at LPU focused on building scalable, secure, and production-ready software.'}
            </p>

            {/* 4. CTA Buttons */}
            <div className="hero-actions">
              <a href={projectsUrl || '#projects'} className="btn-primary">
                View Projects
                <ExternalLinkIcon size={16} />
              </a>

              <a href={contactUrl || '#contact'} className="btn-outline">
                <MailIcon size={16} />
                Contact Me
              </a>

              <a
                href={resumeUrl || '/resume.pdf'}
                target="_blank"
                rel="noopener noreferrer"
                download="Somineni_Venkata_Rajesh_Resume.pdf"
                className="btn-outline"
                style={{ padding: '11px 18px' }}
                title="Download Resume PDF"
              >
                <FileTextIcon size={16} />
                CV
              </a>
            </div>

            {/* 5. Subtle Bento Telemetry Strip */}
            <div className="hero-bento-meta-strip">
              <span className="hero-bento-chip">
                <span className="section-tag-dot" />
                STACK: MERN • DJANGO • PHP • PYTHON
              </span>
              <span className="hero-bento-chip">
                LPU // B.TECH CSE
              </span>
              <span className="hero-bento-chip">
                SCALABLE &amp; SECURE SYSTEMS
              </span>
            </div>
          </motion.div>

          {/* Right Column: Bento Portrait Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="hero-portrait-bento"
          >
            <div className="hero-portrait-glow-ring">
              <div className="hero-photo-card">
                <img
                  src={profileImage || '/profile.jpg'}
                  alt={name || 'Somineni Venkata Rajesh'}
                  className="hero-photo-img"
                  onError={(e) => {
                    e.target.src = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='400' height='500' viewBox='0 0 400 500' fill='%23090a0f'><rect width='400' height='500' fill='%23090a0f'/><circle cx='200' cy='180' r='80' fill='%23161b2e' stroke='%2322d3ee' stroke-width='3'/><path d='M80 440 C80 320 320 320 320 440' fill='%23161b2e' stroke='%236366f1' stroke-width='3'/><text x='200' y='475' fill='%2322d3ee' font-family='monospace' font-size='14' text-anchor='middle'>SVR // ENGINEER</text></svg>";
                  }}
                />
              </div>
            </div>

            <a
              href={contactUrl || '#contact'}
              className="hero-photo-bottom-tag"
              title="Click to get in touch"
            >
              <span className="ready-dot-glow" />
              <span>FULL-STACK DEV // READY FOR HIRE</span>
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
