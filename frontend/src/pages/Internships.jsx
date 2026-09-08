import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import TechIcon from '../components/TechIcons';
import {
  SparklesIcon,
  ExternalLinkIcon,
  AwardIcon,
  BriefcaseIcon
} from '../components/Icons';

const Internships = ({ data }) => {
  const [activeModalItem, setActiveModalItem] = useState(null);
  const internships = data?.internships || [];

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
              ALL <span className="text-red-glow">TRAINING & INTERNSHIPS</span>
            </h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.82rem', margin: '2px 0 0', fontFamily: 'var(--font-mono)' }}>
              Industry Internships, Full-Stack Training & Cloud Infrastructure Programs
            </p>
          </div>

          <div className="skills-status-ticker" style={{ margin: 0, padding: '4px 12px', fontSize: '0.72rem' }}>
            <span className="section-tag-dot" />
            <span>{internships.length} COMPLETED EXPERIENCES</span>
          </div>
        </motion.div>

        {/* Training & Internships Grid */}
        <div className="projects-grid">
          {internships.map((item, idx) => {
            const hasCert = item.certificate || item.live;
            const certUrl = item.certificate || item.live;

            return (
              <motion.div
                key={item.id || idx}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, delay: idx * 0.05 }}
                className="project-card"
                style={{ cursor: 'pointer' }}
                onClick={() => setActiveModalItem(item)}
              >
                <div>
                  {/* Top Row: Date & Completed Status Indicator */}
                  <div className="rotating-card-meta">
                    <span className="project-date-badge">🗓 {item.period || item.date}</span>
                    <span className="project-live-indicator">
                      <span className="live-pulse-dot" /> {item.status || "COMPLETED"}
                    </span>
                  </div>

                  {/* Category Badge */}
                  {item.category && (
                    <span className="project-cat-badge" style={{ marginBottom: '8px' }}>
                      {item.category}
                    </span>
                  )}

                  {/* Title & Role */}
                  <h3 className="project-card-title">{item.title || item.role}</h3>

                  {/* Subtitle: Company & Location */}
                  <div className="project-card-sub" style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '3px' }}>
                    <BriefcaseIcon size={13} color="var(--accent)" />
                    <span>{item.company}</span>
                    {item.location && <span>• {item.location}</span>}
                  </div>

                  {/* Technology Used (Name + Icon) */}
                  <div className="project-tech-tags" style={{ marginTop: '10px', marginBottom: '12px', gap: '6px' }}>
                    {item.tech?.map((t, i) => (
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

        </div>

        {/* Full Detail Modal */}
        <AnimatePresence>
          {activeModalItem && (
            <div className="project-modal-backdrop" onClick={() => setActiveModalItem(null)}>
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
                        {activeModalItem.category || "TRAINING"}
                      </span>
                      <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: 'var(--accent)' }}>
                        🗓 {activeModalItem.period || activeModalItem.date}
                      </span>
                    </div>
                    <h2 className="project-modal-title">{activeModalItem.title || activeModalItem.role}</h2>
                    <div className="project-card-sub" style={{ marginTop: '4px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <BriefcaseIcon size={14} color="var(--accent)" />
                      <span>{activeModalItem.company}</span>
                      {activeModalItem.location && <span>• {activeModalItem.location}</span>}
                    </div>
                  </div>

                  <button
                    className="project-modal-close"
                    onClick={() => setActiveModalItem(null)}
                    aria-label="Close modal"
                  >
                    ✕
                  </button>
                </div>

                {/* Modal Body */}
                <div className="project-modal-body">
                  {activeModalItem.impact && (
                    <div className="project-modal-impact">
                      <span style={{ color: 'var(--accent-bright)', fontWeight: 700 }}>⚡ KEY IMPACT & HIGHLIGHTS:</span>
                      <p style={{ marginTop: '4px', color: 'var(--text-pure)' }}>{activeModalItem.impact}</p>
                    </div>
                  )}

                  {/* Key Bullet Points */}
                  {activeModalItem.highlights && activeModalItem.highlights.length > 0 && (
                    <div style={{ marginBottom: '16px' }}>
                      <h4 style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '10px' }}>
                        KEY LEARNINGS & RESPONSIBILITIES
                      </h4>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        {activeModalItem.highlights.map((point, i) => (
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
                      {activeModalItem.description}
                    </p>
                  </div>

                  <div style={{ marginBottom: '20px' }}>
                    <h4 style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '10px' }}>
                      TECHNOLOGY & TOOLS STACK
                    </h4>
                    <div className="project-tech-tags" style={{ gap: '8px' }}>
                      {activeModalItem.tech?.map((t, i) => (
                        <span key={i} className="tech-tag" style={{ display: 'inline-flex', alignItems: 'center', gap: '7px', padding: '6px 12px', fontSize: '0.82rem' }}>
                          <TechIcon name={t} size={16} />
                          <span>{t}</span>
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Modal Action Button: Certificate Only */}
                  {(activeModalItem.certificate || activeModalItem.live) && (
                    <div style={{ display: 'flex', gap: '14px', paddingTop: '16px', borderTop: '1px solid var(--border)' }}>
                      <a
                        href={activeModalItem.certificate || activeModalItem.live}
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
    </div>
  );
};

export default Internships;
