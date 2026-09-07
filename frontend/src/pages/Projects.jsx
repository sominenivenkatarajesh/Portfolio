import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import TechIcon from '../components/TechIcons';
import {
  SparklesIcon,
  GithubIcon,
  ExternalLinkIcon,
  CheckCircleIcon
} from '../components/Icons';

const Projects = ({ data }) => {
  const [activeModalProject, setActiveModalProject] = useState(null);
  const projects = data?.projects || [];

  return (
    <div className="skills-page-wrapper">
      {/* Background Ambient Glow */}
      <div className="skills-page-bg-flare" aria-hidden="true" />

      <div className="container" style={{ position: 'relative', zIndex: 2, paddingTop: '86px', paddingBottom: '40px' }}>
        
        {/* Compact Page Header */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          style={{ marginBottom: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}
        >
          <div>
            <h1 style={{ fontSize: '1.65rem', fontWeight: 800, margin: 0, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              ALL <span className="text-red-glow">PROJECTS</span>
            </h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.82rem', margin: '2px 0 0', fontFamily: 'var(--font-mono)' }}>
              Full-Stack MERN, Python Automation, AWS Cloud & Java Systems
            </p>
          </div>

          <div className="skills-status-ticker" style={{ margin: 0, padding: '4px 12px', fontSize: '0.72rem' }}>
            <span className="section-tag-dot" />
            <span>{projects.length} REPOSITORIES</span>
          </div>
        </motion.div>

        {/* Projects Grid */}
        <div className="projects-grid">
          {projects.map((project, idx) => {
            const isDeployed = project.live && project.live !== "#" && !project.live.includes("github.com");

            return (
              <motion.div
                key={project.id || idx}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="project-card"
                style={{ cursor: 'pointer' }}
                onClick={() => setActiveModalProject(project)}
              >
                <div>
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
                  <h3 className="project-card-title">{project.title}</h3>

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
                </div>

                {/* Action Links: Icon-Only for GitHub & Live Demo */}
                <div className="project-card-actions" onClick={(e) => e.stopPropagation()}>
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
              </motion.div>
            );
          })}
        </div>

      </div>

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
                  <span className="project-cat-badge" style={{ marginBottom: '8px', display: 'inline-block' }}>
                    {activeModalProject.category} • 🗓 {activeModalProject.date}
                  </span>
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
    </div>
  );
};

export default Projects;

