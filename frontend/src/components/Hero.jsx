import React from 'react';
import { motion } from 'framer-motion';
import { SparklesIcon, ExternalLinkIcon, MailIcon, FileTextIcon, GithubIcon } from './Icons';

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
      {/* Background Cyber Ambient Red Flare */}
      <div
        style={{
          position: 'absolute',
          top: '35%',
          left: '15%',
          transform: 'translate(-50%, -50%)',
          width: '600px',
          height: '600px',
          background: 'radial-gradient(circle, rgba(255, 26, 26, 0.12) 0%, transparent 70%)',
          pointerEvents: 'none',
          zIndex: 0,
        }}
        aria-hidden="true"
      />

      <div className="container" style={{ position: 'relative', zIndex: 2 }}>
        <div className="hero-grid">
          {/* Left Column: Information & Actions */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* 1. Small Pill Badge */}
            <div className="hero-badge">
              <span className="section-tag-dot" />
              <span>{badge || "FULL-STACK WEB DEVELOPMENT & SOFTWARE ENGINEERING"}</span>
            </div>

            {/* 2. Large Bold Two-Line Headline */}
            <h1 className="hero-headline">
              <span className="hero-name">{name || "SOMINENI VENKATA RAJESH"}</span>
              <span className="hero-role">{title || "FULL-STACK WEB DEVELOPER & SOFTWARE ENGINEER"}</span>
            </h1>

            {/* 3. Tagline */}
            <p className="hero-tagline">
              {tagline || "Architecting high-throughput full-stack web applications, scalable backend systems, and modern software solutions with clean code."}
            </p>

            {/* 4. Two Primary Action Buttons */}
            <div className="hero-actions">
              <a href={projectsUrl || "#projects"} className="btn-primary">
                View Projects
                <ExternalLinkIcon size={16} />
              </a>

              <a href={contactUrl || "#contact"} className="btn-outline">
                <MailIcon size={16} />
                Contact Me
              </a>

              <a
                href={resumeUrl || "/resume.pdf"}
                target="_blank"
                rel="noopener noreferrer"
                download="Somineni_Venkata_Rajesh_Resume.pdf"
                className="btn-outline"
                style={{ padding: '13px 20px', borderColor: 'var(--border)' }}
                title="Download Resume PDF"
              >
                <FileTextIcon size={16} />
                CV
              </a>
            </div>
          </motion.div>

          {/* Right Column: Cyber Photo Frame with Rim-Light & Clean Bottom Tag */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="hero-visual"
          >
            <div className="hero-photo-wrapper">
              {/* HUD Corner Accents */}
              <div className="hud-corner tl" />
              <div className="hud-corner tr" />
              <div className="hud-corner bl" />
              <div className="hud-corner br" />

              <div className="hero-photo-card">
                <img
                  src={profileImage || "/profile.jpg"}
                  alt={name || "Somineni Venkata Rajesh"}
                  className="hero-photo-img"
                  onError={(e) => {
                    e.target.src = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='400' height='500' viewBox='0 0 400 500' fill='%23111'><rect width='400' height='500' fill='%23111'/><circle cx='200' cy='180' r='80' fill='%23222' stroke='%23ff1a1a' stroke-width='3'/><path d='M80 440 C80 320 320 320 320 440' fill='%23222' stroke='%23ff1a1a' stroke-width='3'/><text x='200' y='475' fill='%23ff1a1a' font-family='monospace' font-size='14' text-anchor='middle'>SVR // ARCHITECT</text></svg>";
                  }}
                />
              </div>

              {/* Clean Cyber Tag placed inside bottom of photo frame */}
              <a
                href={contactUrl || "#contact"}
                className="hero-photo-bottom-tag"
                title="Click to get in touch"
              >
                <span className="section-tag-dot" />
                <span>FULL-STACK DEV // READY FOR HIRE</span>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
