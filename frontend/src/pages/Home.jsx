import React, { useState, useEffect, Suspense, lazy } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Hero from '../components/Hero';
import { Skills3DScene } from '../components/Scene';
import TechIcon from '../components/TechIcons';
import {
  CodeIcon,
  ServerIcon,
  CloudIcon,
  DatabaseIcon,
  CpuIcon,
  TerminalIcon,
  AwardIcon,
  GraduationIcon,
  BriefcaseIcon,
  GithubIcon,
  LinkedinIcon,
  MailIcon,
  WhatsAppIcon,
  ExternalLinkIcon,
  FileTextIcon,
  SparklesIcon,
  TrophyIcon,
  MapPinIcon,
  CheckCircleIcon
} from '../components/Icons';

const skillCategoryIcons = {
  "Frontend": <CodeIcon size={22} color="var(--accent)" />,
  "Backend": <ServerIcon size={22} color="var(--accent)" />,
  "Database": <DatabaseIcon size={22} color="var(--accent)" />,
  "Languages": <TerminalIcon size={22} color="var(--accent)" />,
  "Tools": <CpuIcon size={22} color="var(--accent)" />
};

const sectionAnimation = {
  initial: { opacity: 0, y: 35 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
};

const cardAnimation = (index) => ({
  initial: { opacity: 0, y: 25 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-40px" },
  transition: { duration: 0.5, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }
});

const Home = ({ data }) => {
  if (!data) return null;

  const {
    name,
    badge,
    title,
    tagline,
    about,
    skills,
    projects,
    internships,
    certifications,
    achievements,
    education,
    contact
  } = data;

  // Rotating Projects Showcase State
  const [activeProjectIdx, setActiveProjectIdx] = useState(0);
  const [isRotatorPaused, setIsRotatorPaused] = useState(false);
  const [activeModalProject, setActiveModalProject] = useState(null);
  const [activeModalInternship, setActiveModalInternship] = useState(null);

  const totalProjects = projects ? projects.length : 0;

  // Auto-rotate effect (2 seconds)
  useEffect(() => {
    if (isRotatorPaused || activeModalProject || activeModalInternship || totalProjects <= 1) return;
    const interval = setInterval(() => {
      setActiveProjectIdx((prev) => (prev + 1) % totalProjects);
    }, 2000);
    return () => clearInterval(interval);
  }, [isRotatorPaused, activeModalProject, activeModalInternship, totalProjects]);

  const prevProject = () => {
    if (totalProjects <= 1) return;
    setActiveProjectIdx((prev) => (prev - 1 + totalProjects) % totalProjects);
  };

  const nextProject = () => {
    if (totalProjects <= 1) return;
    setActiveProjectIdx((prev) => (prev + 1) % totalProjects);
  };

  // Certifications Auto-Rotation State
  const [activeCertIdx, setActiveCertIdx] = useState(0);
  const [isCertPaused, setIsCertPaused] = useState(false);
  const [activeModalCert, setActiveModalCert] = useState(null);
  const totalCerts = certifications ? certifications.length : 0;

  useEffect(() => {
    if (isCertPaused || activeModalCert || totalCerts <= 1) return;
    const certTimer = setInterval(() => {
      setActiveCertIdx((prev) => (prev + 1) % totalCerts);
    }, 2800);
    return () => clearInterval(certTimer);
  }, [isCertPaused, activeModalCert, totalCerts]);

  const prevCert = () => {
    if (totalCerts <= 1) return;
    setActiveCertIdx((prev) => (prev - 1 + totalCerts) % totalCerts);
  };

  const nextCert = () => {
    if (totalCerts <= 1) return;
    setActiveCertIdx((prev) => (prev + 1) % totalCerts);
  };

  // Close modals on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setActiveModalProject(null);
        setActiveModalInternship(null);
        setActiveModalCert(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Contact Form State
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [formStatus, setFormStatus] = useState({ type: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setFormStatus({ type: '', message: '' });

    try {
      const apiUrl = import.meta.env.VITE_API_URL || '';
      const response = await fetch(`${apiUrl}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: `[Subject: ${formData.subject || 'Portfolio Inquiry'}]\n\n${formData.message}`
        })
      });

      if (response.ok) {
        const senderName = formData.name && formData.name.trim() ? formData.name.trim() : '';
        setFormStatus({
          type: 'success',
          message: `✓ Thank you for reaching out${senderName ? ', ' + senderName : ''}! I will connect with you soon.`
        });
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        const errJson = await response.json().catch(() => ({}));
        throw new Error(errJson.message || 'Server returned non-200 status');
      }
    } catch {
      setFormStatus({
        type: 'error',
        message: '⚠ Unable to send message right now. Please email directly at sominenivenkatarajesh@gmail.com'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      {/* ── 1. HERO SECTION ──────────────────────────────────────────────── */}
      <Hero
        name={name}
        badge={badge}
        title={title}
        tagline={tagline}
        profileImage={about?.profileImage || "/profile.jpg"}
        resumeUrl="/resume.pdf"
        contactUrl="#contact"
        projectsUrl="/projects"
      />

      <div className="section-divider" />

      {/* ── 2. ABOUT SECTION ─────────────────────────────────────────────── */}
      <section id="about" className="section">
        <div className="container">
          <motion.div className="section-header" {...sectionAnimation}>
            <h2>About Me</h2>
            <p className="section-desc">
              4th-year Computer Science & Engineering student specializing in full-stack web applications, Python, Java, and cloud platforms.
            </p>
          </motion.div>

          <div className="about-grid">
            {/* Left: Cyber HUD Visual & Quick Facts */}
            <motion.div className="about-hud-panel" {...cardAnimation(0)}>
              {/* Radar Scanner Visual HUD */}
              <div className="hud-radar-scanner">
                <div style={{ textAlign: 'center', zIndex: 1 }}>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: 'var(--accent)', letterSpacing: '0.12em', marginBottom: '4px' }}>
                    DEVELOPER_METRICS // STATUS
                  </div>
                  <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.4rem', fontWeight: 800, color: 'var(--text-pure)' }}>
                    FULL-STACK DEV
                  </div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    REACT • NODE • PYTHON • JAVA
                  </div>
                </div>
              </div>

              {/* Quick Facts Grid */}
              <div className="quick-facts-grid">
                {about?.quickFacts?.map((fact, i) => (
                  <div key={i} className="quick-fact-item">
                    <div className="quick-fact-label">{fact.label}</div>
                    <div className="quick-fact-value">{fact.value}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right: Personal Bio, What Drives Me & Resume Download */}
            <motion.div
              className="cyber-card"
              style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}
              {...cardAnimation(1)}
            >
              <div>
                <h3 style={{ marginBottom: '8px', color: 'var(--text-pure)', fontSize: '1.2rem' }}>
                  Building Responsive Web Applications & Scalable Software
                </h3>
                <p style={{ marginBottom: '10px', fontSize: '0.94rem', lineHeight: '1.6' }}>
                  {about?.bio || "I am a 4th-year Computer Science student and an aspiring Full-Stack Web Developer undergoing professional industry training."}
                </p>
                <p style={{ marginBottom: '14px', fontSize: '0.9rem', lineHeight: '1.6', color: 'var(--text-secondary)' }}>
                  {about?.focus || "Currently focused on full-stack web development with React, Node.js, Express, and MongoDB, alongside object-oriented programming in Java, Python scripting, and deploying applications on AWS EC2."}
                </p>

                {/* Core Pillars */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '16px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontFamily: 'var(--font-mono)', fontSize: '0.82rem', color: 'var(--text-primary)' }}>
                    <CheckCircleIcon size={15} color="var(--accent)" />
                    <span>MERN Stack Web Applications (React.js, Node.js, Express, MongoDB)</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontFamily: 'var(--font-mono)', fontSize: '0.82rem', color: 'var(--text-primary)' }}>
                    <CheckCircleIcon size={15} color="var(--accent)" />
                    <span>Object-Oriented Programming with Java & Python Scripting</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontFamily: 'var(--font-mono)', fontSize: '0.82rem', color: 'var(--text-primary)' }}>
                    <CheckCircleIcon size={15} color="var(--accent)" />
                    <span>Cloud Deployment with AWS EC2 & Salesforce Platform Workflows</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', alignItems: 'center', paddingTop: '12px', borderTop: '1px solid var(--border)' }}>
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  download="Somineni_Venkata_Rajesh_Resume.pdf"
                  className="btn-outline"
                  style={{ borderColor: 'var(--accent)', color: 'var(--accent)' }}
                >
                  <FileTextIcon size={16} />
                  Download Resume PDF
                </a>

                {contact?.github && (
                  <a href={contact.github} target="_blank" rel="noopener noreferrer" className="btn-outline">
                    <GithubIcon size={16} />
                    GitHub
                  </a>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* ── 3. SKILLS SECTION ────────────────────────────────────────────── */}
      <section id="skills" className="section">
        <div className="container">
          <motion.div className="section-header" {...sectionAnimation}>
            <h2>Technical Skills</h2>
            <p className="section-desc">
              Interactive 3D Technology Sphere & Architecture Constellation — Hover over any node to inspect skill details.
            </p>
          </motion.div>

          {/* Centered 3D Motion Skills Constellation */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <Suspense fallback={<div className="skills-3d-loading">Engaging 3D Systems...</div>}>
              <Skills3DScene />
            </Suspense>
          </motion.div>

          {/* View More Skills CTA Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            style={{ marginTop: '16px', display: 'flex', justifyContent: 'center' }}
          >
            <Link
              to="/skills"
              className="btn-primary"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '10px 24px',
                fontSize: '0.88rem',
                fontWeight: 600,
                letterSpacing: '0.04em'
              }}
            >
              <SparklesIcon size={15} />
              <span>Explore Complete Skills Matrix (Languages, Frameworks, Tools & Platforms, Soft Skills)</span>
              <ExternalLinkIcon size={14} />
            </Link>
          </motion.div>
        </div>
      </section>

      <div className="section-divider" />

      {/* ── 4. PROJECTS SECTION ──────────────────────────────────────────── */}
      <section id="projects" className="section">
        <div className="container">
          <motion.div className="section-header" {...sectionAnimation}>
            <h2>Featured Projects</h2>
            <p className="section-desc">
              Interactive rotating showcase of full-stack web applications, Python automation tools, and cloud deployments.
            </p>
          </motion.div>

          {/* Rotating Projects Showcase Stage */}
          <div
            className="projects-rotator-container"
            onMouseEnter={() => setIsRotatorPaused(true)}
            onMouseLeave={() => setIsRotatorPaused(false)}
          >
            <div className="projects-rotator-stage">
              {projects && projects.map((project, idx) => {
                const total = projects.length;
                let offset = (idx - activeProjectIdx + total) % total;
                let positionClass = 'hidden-card';
                if (offset === 0) positionClass = 'active';
                else if (offset === 1 || (total === 2 && offset === 1)) positionClass = 'next-peek';
                else if (offset === total - 1) positionClass = 'prev-peek';

                const isDeployed = project.live && project.live !== "#" && !project.live.includes("github.com");

                return (
                  <div
                    key={project.id || idx}
                    className={`rotating-card-item ${positionClass}`}
                    onClick={() => {
                      if (offset === 0) {
                        setActiveModalProject(project);
                      } else if (offset === 1) {
                        nextProject();
                      } else if (offset === total - 1) {
                        prevProject();
                      } else {
                        setActiveProjectIdx(idx);
                      }
                    }}
                  >
                    {/* Top Row: Date & Live Status Indicator */}
                    <div className="rotating-card-meta">
                      <span className="project-date-badge">🗓 {project.date || "2025"}</span>
                      {isDeployed && (
                        <span className="project-live-indicator">
                          <span className="live-pulse-dot" /> LIVE ONLINE
                        </span>
                      )}
                    </div>

                    {/* Project Title */}
                    <h3 className="rotating-card-title">{project.title}</h3>

                    {/* Technology Used (Name + Icon) visible on normal card */}
                    <div className="project-tech-tags" style={{ marginTop: '10px', marginBottom: '12px', gap: '6px' }}>
                      {project.tech?.map((t, i) => (
                        <span key={i} className="tech-tag" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                          <TechIcon name={t} size={14} />
                          <span>{t}</span>
                        </span>
                      ))}
                    </div>

                    {/* Hint to Click for Full Details */}
                    <div className="rotating-card-hint">
                      <span>⚡ Click card to open full details & architecture</span>
                    </div>

                    {/* Action Links: Icon-Only for GitHub Repo & Live Demo */}
                    <div className="rotating-card-actions" onClick={(e) => e.stopPropagation()}>
                      {project.github && project.github !== "#" && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-icon-btn"
                          title="View GitHub Repository"
                          aria-label="GitHub Repository"
                        >
                          <GithubIcon size={18} />
                        </a>
                      )}

                      {isDeployed && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-icon-btn primary"
                          title="Launch Live Demo"
                          aria-label="Live Demo"
                        >
                          <ExternalLinkIcon size={18} />
                        </a>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Rotator Navigation & Indicators */}
            <div className="rotator-controls-bar">
              <div className="rotator-nav-group">
                <button
                  type="button"
                  className="rotator-nav-btn"
                  onClick={prevProject}
                  aria-label="Previous project"
                >
                  ‹
                </button>

                <div className="rotator-dots-list">
                  {projects && projects.map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      className={`rotator-dot-pill ${i === activeProjectIdx ? 'active' : ''}`}
                      onClick={() => setActiveProjectIdx(i)}
                      aria-label={`Jump to project ${i + 1}`}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  className="rotator-nav-btn"
                  onClick={nextProject}
                  aria-label="Next project"
                >
                  ›
                </button>
              </div>
            </div>

            {/* "View More" CTA Redirect Button to /projects */}
            <div style={{ marginTop: '36px', display: 'flex', justifyContent: 'center' }}>
              <Link
                to="/projects"
                className="btn-primary"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '14px 32px',
                  fontSize: '0.94rem',
                  fontWeight: 600,
                  letterSpacing: '0.04em'
                }}
              >
                <SparklesIcon size={16} />
                <span>View More Projects & Repositories</span>
                <ExternalLinkIcon size={15} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Full Project Detail Modal */}
      <AnimatePresence>
        {activeModalProject && (
          <div className="project-modal-backdrop" onClick={() => setActiveModalProject(null)}>
            <motion.div
              className="project-modal-content"
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 20 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="project-modal-header">
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                    <span className="project-cat-badge" style={{ margin: 0 }}>
                      {activeModalProject.category || "FULL-STACK"}
                    </span>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: 'var(--accent)' }}>
                      🗓 {activeModalProject.date}
                    </span>
                  </div>
                  <h2 className="project-modal-title">{activeModalProject.title}</h2>
                  {activeModalProject.subtitle && (
                    <div className="project-card-sub" style={{ marginTop: '4px' }}>
                      {activeModalProject.subtitle}
                    </div>
                  )}
                </div>

                <button
                  className="project-modal-close"
                  onClick={() => setActiveModalProject(null)}
                  aria-label="Close modal"
                >
                  ✕
                </button>
              </div>

              {/* Modal Body */}
              <div className="project-modal-body">
                {activeModalProject.impact && (
                  <div className="project-modal-impact">
                    <span style={{ color: 'var(--accent-bright)', fontWeight: 700 }}>⚡ KEY IMPACT & HIGHLIGHTS:</span>
                    <p style={{ marginTop: '4px', color: 'var(--text-pure)' }}>{activeModalProject.impact}</p>
                  </div>
                )}

                {/* 2 to 3 Bullet Points */}
                {activeModalProject.highlights && activeModalProject.highlights.length > 0 && (
                  <div style={{ marginBottom: '16px' }}>
                    <h4 style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '10px' }}>
                      KEY FEATURES & HIGHLIGHTS
                    </h4>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      {activeModalProject.highlights.map((point, i) => (
                        <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: '1.55' }}>
                          <span style={{ color: 'var(--accent-bright)', marginTop: '2px', flexShrink: 0 }}>⚡</span>
                          <span>{point}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div style={{ marginBottom: '16px' }}>
                  <h4 style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '8px' }}>
                    PROJECT OVERVIEW & ARCHITECTURE
                  </h4>
                  <p style={{ color: 'var(--text-secondary)', lineHeight: '1.7', fontSize: '0.96rem' }}>
                    {activeModalProject.description}
                  </p>
                </div>

                <div style={{ marginBottom: '20px' }}>
                  <h4 style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '10px' }}>
                    TECHNOLOGY STACK
                  </h4>
                  <div className="project-tech-tags" style={{ gap: '8px' }}>
                    {activeModalProject.tech?.map((t, i) => (
                      <span key={i} className="tech-tag" style={{ display: 'inline-flex', alignItems: 'center', gap: '7px', padding: '6px 12px', fontSize: '0.82rem' }}>
                        <TechIcon name={t} size={16} />
                        <span>{t}</span>
                      </span>
                    ))}
                  </div>
                </div>

                {/* Modal Action Buttons: Icon-Only (Live Demo only if deployed) */}
                <div style={{ display: 'flex', gap: '14px', paddingTop: '16px', borderTop: '1px solid var(--border)' }}>
                  {activeModalProject.live && activeModalProject.live !== "#" && !activeModalProject.live.includes("github.com") && (
                    <a
                      href={activeModalProject.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-icon-btn primary"
                      style={{ height: '48px', fontSize: '1.25rem' }}
                      title="Launch Live Demo"
                      aria-label="Launch Live Demo"
                    >
                      <ExternalLinkIcon size={22} />
                    </a>
                  )}

                  {activeModalProject.github && activeModalProject.github !== "#" && (
                    <a
                      href={activeModalProject.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-icon-btn"
                      style={{ height: '48px', fontSize: '1.25rem' }}
                      title="View GitHub Repository"
                      aria-label="View GitHub Repository"
                    >
                      <GithubIcon size={22} />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <div className="section-divider" />

      {/* ── 5. INTERNSHIPS & TRAINING SECTION ───────────────────────────── */}
      <section id="internships" className="section">
        <div className="container">
          <motion.div className="section-header" {...sectionAnimation}>
            <h2>Training & Internships</h2>
            <p className="section-desc">
              Structured hands-on industry training in full-stack web development, AWS cloud basics, and software programming.
            </p>
          </motion.div>

          <div className="projects-grid">
            {internships && internships.map((entry, idx) => {
              const hasCert = entry.certificate || entry.live;
              const certUrl = entry.certificate || entry.live;

              return (
                <motion.div
                  key={entry.id || idx}
                  className="project-card"
                  {...cardAnimation(idx)}
                  style={{ cursor: 'pointer' }}
                  onClick={() => setActiveModalInternship(entry)}
                >
                  <div>
                    {/* Top Row: Date & Status Indicator */}
                    <div className="rotating-card-meta">
                      <span className="project-date-badge">🗓 {entry.period || entry.date}</span>
                      <span className="project-live-indicator">
                        <span className="live-pulse-dot" /> {entry.status || "COMPLETED"}
                      </span>
                    </div>

                    {/* Category Badge */}
                    {entry.category && (
                      <span className="project-cat-badge" style={{ marginBottom: '8px' }}>
                        {entry.category}
                      </span>
                    )}

                    {/* Title & Role */}
                    <h3 className="project-card-title">{entry.title || entry.role}</h3>

                    {/* Subtitle: Company & Location */}
                    <div className="project-card-sub" style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '3px' }}>
                      <BriefcaseIcon size={13} color="var(--accent)" />
                      <span>{entry.company}</span>
                      {entry.location && <span>• {entry.location}</span>}
                    </div>

                    {/* Technology Used (Name + Icon) */}
                    <div className="project-tech-tags" style={{ marginTop: '10px', marginBottom: '12px', gap: '6px' }}>
                      {entry.tech?.map((t, i) => (
                        <span key={i} className="tech-tag" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                          <TechIcon name={t} size={14} />
                          <span>{t}</span>
                        </span>
                      ))}
                    </div>

                    {/* Hint to Click for Full Details */}
                    <div className="rotating-card-hint">
                      <span>⚡ Click card to open full details & key learnings</span>
                    </div>
                  </div>

                  {/* Action Link: Certificate Only */}
                  {hasCert && certUrl !== "#" && (
                    <div className="project-card-actions" onClick={(e) => e.stopPropagation()}>
                      <a
                        href={certUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="project-icon-btn primary"
                        style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', width: 'auto', padding: '0 14px', fontSize: '0.78rem', fontFamily: 'var(--font-mono)' }}
                        title="View Certificate / Credential"
                        aria-label="View Certificate"
                      >
                        <AwardIcon size={16} />
                        <span>View Certificate</span>
                      </a>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>

          {/* "View More" CTA Redirect Button to /internships */}
          <div style={{ marginTop: '36px', display: 'flex', justifyContent: 'center' }}>
            <Link
              to="/internships"
              className="btn-primary"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '10px',
                padding: '14px 32px',
                fontSize: '0.94rem',
                fontWeight: 600,
                letterSpacing: '0.04em'
              }}
            >
              <SparklesIcon size={16} />
              <span>Explore All Training & Internships</span>
              <ExternalLinkIcon size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* Full Training & Internship Detail Modal */}
      <AnimatePresence>
        {activeModalInternship && (
          <div className="project-modal-backdrop" onClick={() => setActiveModalInternship(null)}>
            <motion.div
              className="project-modal-content"
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 20 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="project-modal-header">
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                    <span className="project-cat-badge" style={{ margin: 0 }}>
                      {activeModalInternship.category || "TRAINING"}
                    </span>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: 'var(--accent)' }}>
                      🗓 {activeModalInternship.period || activeModalInternship.date}
                    </span>
                  </div>
                  <h2 className="project-modal-title">{activeModalInternship.title || activeModalInternship.role}</h2>
                  <div className="project-card-sub" style={{ marginTop: '4px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <BriefcaseIcon size={14} color="var(--accent)" />
                    <span>{activeModalInternship.company}</span>
                    {activeModalInternship.location && <span>• {activeModalInternship.location}</span>}
                  </div>
                </div>

                <button
                  className="project-modal-close"
                  onClick={() => setActiveModalInternship(null)}
                  aria-label="Close modal"
                >
                  ✕
                </button>
              </div>

              {/* Modal Body */}
              <div className="project-modal-body">
                {activeModalInternship.impact && (
                  <div className="project-modal-impact">
                    <span style={{ color: 'var(--accent-bright)', fontWeight: 700 }}>⚡ KEY IMPACT & HIGHLIGHTS:</span>
                    <p style={{ marginTop: '4px', color: 'var(--text-pure)' }}>{activeModalInternship.impact}</p>
                  </div>
                )}

                {/* Key Bullet Points */}
                {activeModalInternship.highlights && activeModalInternship.highlights.length > 0 && (
                  <div style={{ marginBottom: '16px' }}>
                    <h4 style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '10px' }}>
                      KEY LEARNINGS & RESPONSIBILITIES
                    </h4>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      {activeModalInternship.highlights.map((point, i) => (
                        <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: '1.55' }}>
                          <span style={{ color: 'var(--accent-bright)', marginTop: '2px', flexShrink: 0 }}>⚡</span>
                          <span>{point}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                <div style={{ marginBottom: '16px' }}>
                  <h4 style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '8px' }}>
                    TRAINING & INTERNSHIP OVERVIEW
                  </h4>
                  <p style={{ color: 'var(--text-secondary)', lineHeight: '1.7', fontSize: '0.96rem' }}>
                    {activeModalInternship.description}
                  </p>
                </div>

                <div style={{ marginBottom: '20px' }}>
                  <h4 style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '10px' }}>
                    TECHNOLOGY & TOOLS STACK
                  </h4>
                  <div className="project-tech-tags" style={{ gap: '8px' }}>
                    {activeModalInternship.tech?.map((t, i) => (
                      <span key={i} className="tech-tag" style={{ display: 'inline-flex', alignItems: 'center', gap: '7px', padding: '6px 12px', fontSize: '0.82rem' }}>
                        <TechIcon name={t} size={16} />
                        <span>{t}</span>
                      </span>
                    ))}
                  </div>
                </div>

                {/* Modal Action Button: Certificate Only */}
                {(activeModalInternship.certificate || activeModalInternship.live) && (
                  <div style={{ display: 'flex', gap: '14px', paddingTop: '16px', borderTop: '1px solid var(--border)' }}>
                    <a
                      href={activeModalInternship.certificate || activeModalInternship.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '8px',
                        padding: '11px 22px',
                        fontSize: '0.9rem',
                        fontWeight: 600,
                        textDecoration: 'none'
                      }}
                      title="View Certificate / Credential"
                      aria-label="View Certificate"
                    >
                      <AwardIcon size={18} />
                      <span>View Verified Certificate / Credential</span>
                      <ExternalLinkIcon size={14} />
                    </a>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <div className="section-divider" />

      {/* ── 6. CERTIFICATIONS SECTION ────────────────────────────────────── */}
      <section id="certifications" className="section">
        <div className="container">
          <motion.div className="section-header" {...sectionAnimation}>
            <h2>Certifications</h2>
            <p className="section-desc">
              Verified certifications and training completions in Full-Stack Development, Generative AI, and Salesforce.
            </p>
          </motion.div>

          {/* Auto-Rotating Rectangle Card Container (Pauses on Hover & Scales Up) */}
          <div
            className="cert-rect-container"
            style={{ overflow: 'hidden' }}
          >
            {certifications && certifications.length > 0 && (() => {
              const currentCert = certifications[activeCertIdx] || certifications[0];
              const certUrl = currentCert.credentialUrl || currentCert.link;

              return (
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeCertIdx}
                    initial={{ opacity: 0, x: 75 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -75 }}
                    transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
                    whileHover={{ scale: 1.035, y: -2 }}
                    className="cert-rect-card"
                    style={{ cursor: 'pointer' }}
                    onMouseEnter={() => setIsCertPaused(true)}
                    onMouseLeave={() => setIsCertPaused(false)}
                    onClick={() => setActiveModalCert(currentCert)}
                    title="Click to view enlarged certificate details"
                  >
                    {/* Content Row: Left (Platform), Middle (Certificate Name), Right (Date) */}
                    <div className="cert-rect-content-row">
                      {/* Left Side: Platform I Earned */}
                      <div className="cert-rect-left">
                        <span>🏢</span>
                        <span>{currentCert.issuer}</span>
                      </div>

                      {/* Middle: Certificate Name (Clean, No Description) */}
                      <div className="cert-rect-middle">
                        <h3 className="cert-rect-title">
                          {currentCert.title || currentCert.name}
                        </h3>
                      </div>

                      {/* Right Side: Date of Completed */}
                      <div className="cert-rect-right">
                        <span className="project-date-badge">🗓 {currentCert.date}</span>
                      </div>
                    </div>

                    {/* Bottom: View Certificate Button */}
                    <div className="cert-rect-bottom" onClick={(e) => e.stopPropagation()}>
                      {certUrl && certUrl !== "#" ? (
                        <a
                          href={certUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="cert-rect-btn"
                          title="View Certificate"
                          aria-label="View Certificate"
                        >
                          <AwardIcon size={14} />
                          <span>View Certificate</span>
                          <ExternalLinkIcon size={12} />
                        </a>
                      ) : (
                        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.74rem', color: 'var(--text-muted)' }}>
                          VERIFIED // VALID CREDENTIAL
                        </span>
                      )}
                    </div>
                  </motion.div>
                </AnimatePresence>
              );
            })()}

            {/* Subtle Minimal Dot Indicators */}
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '8px', marginTop: '16px' }}>
              <button
                type="button"
                onClick={prevCert}
                aria-label="Previous certificate"
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: 'var(--text-muted)',
                  cursor: 'pointer',
                  fontSize: '1rem',
                  padding: '2px 8px',
                  transition: 'color 0.2s'
                }}
                onMouseOver={e => e.currentTarget.style.color = 'var(--accent)'}
                onMouseOut={e => e.currentTarget.style.color = 'var(--text-muted)'}
              >
                ‹
              </button>

              {certifications && certifications.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setActiveCertIdx(i)}
                  style={{
                    width: i === activeCertIdx ? '18px' : '6px',
                    height: '5px',
                    borderRadius: '3px',
                    background: i === activeCertIdx ? 'var(--accent)' : '#333333',
                    border: 'none',
                    padding: 0,
                    cursor: 'pointer',
                    transition: 'all 0.3s ease'
                  }}
                  aria-label={`Jump to certificate ${i + 1}`}
                />
              ))}

              <button
                type="button"
                onClick={nextCert}
                aria-label="Next certificate"
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: 'var(--text-muted)',
                  cursor: 'pointer',
                  fontSize: '1rem',
                  padding: '2px 8px',
                  transition: 'color 0.2s'
                }}
                onMouseOver={e => e.currentTarget.style.color = 'var(--accent)'}
                onMouseOut={e => e.currentTarget.style.color = 'var(--text-muted)'}
              >
                ›
              </button>
            </div>

            {/* "View More" CTA Button linking to /certifications */}
            <div style={{ marginTop: '24px', display: 'flex', justifyContent: 'center' }}>
              <Link
                to="/certifications"
                className="btn-primary"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '14px 32px',
                  fontSize: '0.94rem',
                  fontWeight: 600,
                  letterSpacing: '0.04em'
                }}
              >
                <SparklesIcon size={16} />
                <span>View More Certifications</span>
                <ExternalLinkIcon size={15} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Enlarged Certificate Detail Modal */}
      <AnimatePresence>
        {activeModalCert && (
          <div className="project-modal-backdrop" onClick={() => setActiveModalCert(null)}>
            <motion.div
              className="project-modal-content"
              style={{ maxWidth: '580px' }}
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="project-modal-header">
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                    <span className="project-cat-badge" style={{ margin: 0 }}>
                      VERIFIED CERTIFICATE
                    </span>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: 'var(--accent)' }}>
                      🗓 {activeModalCert.date}
                    </span>
                  </div>
                  <h2 className="project-modal-title" style={{ fontSize: '1.35rem' }}>
                    {activeModalCert.title || activeModalCert.name}
                  </h2>
                  <div className="project-card-sub" style={{ marginTop: '6px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <span>🏢 Platform / Issuer:</span>
                    <strong style={{ color: 'var(--text-pure)' }}>{activeModalCert.issuer}</strong>
                  </div>
                </div>

                <button
                  className="project-modal-close"
                  onClick={() => setActiveModalCert(null)}
                  aria-label="Close modal"
                >
                  ✕
                </button>
              </div>

              {/* Modal Body */}
              <div className="project-modal-body">
                {activeModalCert.description && (
                  <div style={{ marginBottom: '18px' }}>
                    <h4 style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '8px' }}>
                      CREDENTIAL OVERVIEW
                    </h4>
                    <p style={{ color: 'var(--text-secondary)', lineHeight: '1.65', fontSize: '0.94rem' }}>
                      {activeModalCert.description}
                    </p>
                  </div>
                )}

                {/* Modal Action Button */}
                <div style={{ display: 'flex', gap: '14px', paddingTop: '16px', borderTop: '1px solid var(--border)' }}>
                  {(activeModalCert.credentialUrl || activeModalCert.link) && (
                    <a
                      href={activeModalCert.credentialUrl || activeModalCert.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '8px',
                        padding: '11px 24px',
                        fontSize: '0.9rem',
                        fontWeight: 600,
                        textDecoration: 'none'
                      }}
                      title="View Official Certificate"
                      aria-label="View Official Certificate"
                    >
                      <AwardIcon size={18} />
                      <span>View Official Credential / Certificate</span>
                      <ExternalLinkIcon size={14} />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <div className="section-divider" />

      {/* ── 7. ACHIEVEMENTS SECTION ──────────────────────────────────────── */}
      <section id="achievements" className="section">
        <div className="container">
          <motion.div className="section-header" {...sectionAnimation}>
            <h2>Key Achievements</h2>
            <p className="section-desc">
              Hackathon participations, problem-solving challenge milestones, and academic distinction.
            </p>
          </motion.div>

          <div className="achievements-grid">
            {achievements && achievements.map((ach, idx) => (
              <motion.div
                key={ach.id || idx}
                className="achievement-card"
                {...cardAnimation(idx)}
              >
                {/* Highlight Stat */}
                {ach.statHighlight && (
                  <div className="achievement-stat">
                    {ach.statHighlight}
                  </div>
                )}

                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                  <TrophyIcon size={18} color="var(--accent)" />
                  <h3 className="achievement-title">{ach.title}</h3>
                </div>

                <div className="achievement-context">
                  {ach.context} • 🗓 {ach.date}
                </div>

                <p className="achievement-desc">
                  {ach.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* ── 8. EDUCATION SECTION ─────────────────────────────────────────── */}
      <section id="education" className="section">
        <div className="container">
          <motion.div className="section-header text-center" {...sectionAnimation}>
            <h2>Education</h2>
            <p className="section-desc">
              Chronological academic history and computer science engineering qualifications.
            </p>
          </motion.div>

          <div className="education-timeline">
            {education && education.map((edu, idx) => (
              <motion.div
                key={edu.id || idx}
                className="timeline-item"
                {...cardAnimation(idx)}
              >
                {/* Red Glowing Node Dot */}
                <div className="timeline-dot" />

                <div className="timeline-card">
                  <div className="timeline-header">
                    <div>
                      <h3 className="timeline-degree">{edu.degree}</h3>
                      <div className="timeline-institution">🏛 {edu.institution}</div>
                    </div>
                    {edu.grade && (
                      <span className="timeline-grade">{edu.grade}</span>
                    )}
                  </div>

                  <div className="timeline-meta">
                    <span>🗓 {edu.period}</span>
                    {edu.location && <span> • 📍 {edu.location}</span>}
                  </div>

                  {edu.details && (
                    <p className="timeline-details">{edu.details}</p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <div className="section-divider" />

      {/* ── 9. CONTACT SECTION ───────────────────────────────────────────── */}
      <section id="contact" className="section">
        <div className="container">
          <motion.div className="section-header" {...sectionAnimation}>
            <h2>Connect With Me</h2>
            <p className="section-desc">
              Actively seeking entry-level software engineer roles, graduate trainee positions, and full-stack internships. Let's connect.
            </p>
          </motion.div>

          <div className="contact-grid">
            {/* Left Column: Direct Info & Social Hub - Icons Only */}
            <motion.div className="contact-info-panel" {...cardAnimation(0)}>
              <h3 style={{ marginBottom: '8px' }}>Direct Communication</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '14px' }}>
                Feel free to reach out directly for job openings, internship opportunities, or technical discussions.
              </p>

              {/* Icon-Only Channels: LinkedIn, GitHub, WhatsApp, Email */}
              <div className="contact-social-icons">
                {contact?.linkedin && (
                  <a
                    href={contact.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="contact-icon-btn linkedin"
                    title="LinkedIn Network"
                    aria-label="LinkedIn"
                  >
                    <LinkedinIcon size={22} />
                  </a>
                )}

                {contact?.github && (
                  <a
                    href={contact.github}
                    target="_blank"
                    rel="noopener noreferrer"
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
                    rel="noopener noreferrer"
                    className="contact-icon-btn whatsapp"
                    title="WhatsApp Direct"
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
                <div style={{ marginTop: '16px', display: 'inline-flex', alignItems: 'center', gap: '8px', fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: 'var(--text-secondary)', background: 'var(--bg-surface)', border: '1px solid var(--border)', padding: '6px 12px', borderRadius: 'var(--radius-sm)' }}>
                  <MapPinIcon size={16} color="var(--accent)" />
                  <span>{contact.location} (Open to Relocation)</span>
                </div>
              )}
            </motion.div>

            {/* Right Column: Interactive Cyberpunk Contact Form */}
            <motion.div className="contact-form-panel" {...cardAnimation(1)}>
              <h3 style={{ marginBottom: '16px' }}>Send Direct Message</h3>

              <form onSubmit={handleContactSubmit}>
                <div className="form-group">
                  <label className="form-label" htmlFor="name">Your Name / Organization</label>
                  <input
                    id="name"
                    type="text"
                    required
                    className="form-input"
                    placeholder="E.g. Recruiter or Hiring Manager"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="email">Email Address</label>
                  <input
                    id="email"
                    type="email"
                    required
                    className="form-input"
                    placeholder="name@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="subject">Subject / Opportunity</label>
                  <input
                    id="subject"
                    type="text"
                    className="form-input"
                    placeholder="Entry-Level Role / Internship / Technical Inquiry"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    rows="5"
                    required
                    className="form-textarea"
                    placeholder="Type your message here..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-primary"
                  style={{ width: '100%' }}
                >
                  <SparklesIcon size={16} />
                  {isSubmitting ? 'SENDING MESSAGE...' : 'SEND MESSAGE →'}
                </button>

                {formStatus.message && (
                  <div className={`form-status-msg ${formStatus.type}`}>
                    {formStatus.message}
                  </div>
                )}
              </form>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
