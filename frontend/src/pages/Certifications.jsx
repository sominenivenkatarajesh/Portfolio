import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AwardIcon, ExternalLinkIcon, SparklesIcon } from '../components/Icons';

const Certifications = ({ data }) => {
  const certifications = data?.certifications || [];
  const [activeModalCert, setActiveModalCert] = useState(null);

  // Close modal on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setActiveModalCert(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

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
          style={{ marginBottom: '28px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}
        >
          <div>
            <h1 style={{ fontSize: '1.65rem', fontWeight: 800, margin: 0, textTransform: 'uppercase', letterSpacing: '0.04em' }}>
              ALL <span className="text-red-glow">CERTIFICATIONS</span>
            </h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.82rem', margin: '2px 0 0', fontFamily: 'var(--font-mono)' }}>
              Verified Industry Credentials, Cloud Certifications & AI Competencies (Click to Enlarge)
            </p>
          </div>

          <div className="skills-status-ticker" style={{ margin: 0, padding: '4px 12px', fontSize: '0.72rem' }}>
            <span className="section-tag-dot" />
            <span>{certifications.length} VERIFIED CREDENTIALS</span>
          </div>
        </motion.div>

        {/* Certifications 3-Column Grid (3 at One Plane) */}
        <div className="cert-plane-grid">
          {certifications.map((cert, idx) => {
            const certUrl = cert.credentialUrl || cert.link;

            return (
              <motion.div
                key={cert.id || idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                whileHover={{ scale: 1.035, y: -4 }}
                className="cert-plane-card"
                onClick={() => setActiveModalCert(cert)}
                title="Click to view enlarged certificate"
              >
                <div>
                  {/* Top Row: Platform (Left) & Date (Right) */}
                  <div className="cert-plane-header">
                    <span className="cert-plane-platform">
                      <span>🏢</span>
                      <span>{cert.issuer}</span>
                    </span>
                    <span className="project-date-badge" style={{ margin: 0, fontSize: '0.74rem' }}>
                      🗓 {cert.date}
                    </span>
                  </div>

                  {/* Middle: Certificate Name */}
                  <h3 className="cert-plane-title">
                    {cert.title || cert.name}
                  </h3>
                </div>

                {/* Bottom: View Certificate Button */}
                <div className="cert-plane-footer">
                  {certUrl && certUrl !== "#" ? (
                    <a
                      href={certUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cert-rect-btn"
                      style={{ width: '100%', justifyContent: 'center', padding: '9px 16px', fontSize: '0.82rem' }}
                      title="View Official Certificate"
                      aria-label="View Official Certificate"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <AwardIcon size={15} />
                      <span>View Certificate</span>
                      <ExternalLinkIcon size={12} />
                    </a>
                  ) : (
                    <div className="cert-plane-verified">
                      VERIFIED // VALID CREDENTIAL
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>

      {/* Enlarged Certificate Detail Modal (When Clicked) */}
      <AnimatePresence>
        {activeModalCert && (
          <div className="project-modal-backdrop" onClick={() => setActiveModalCert(null)}>
            <motion.div
              className="project-modal-content"
              style={{
                maxWidth: '620px',
                border: '1px solid var(--border-red)',
                boxShadow: '0 0 35px rgba(34, 211, 238, 0.25)'
              }}
              initial={{ opacity: 0, scale: 0.88, y: 25 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.88, y: 25 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="project-modal-header" style={{ paddingBottom: '16px', borderBottom: '1px solid var(--border)' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px', flexWrap: 'wrap' }}>
                    <span className="project-cat-badge" style={{ margin: 0, background: 'rgba(34, 211, 238, 0.15)', color: 'var(--accent)', border: '1px solid var(--border-red)' }}>
                      VERIFIED CREDENTIAL
                    </span>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: 'var(--accent)', fontWeight: 600 }}>
                      🗓 {activeModalCert.date}
                    </span>
                  </div>
                  <h2 className="project-modal-title" style={{ fontSize: '1.45rem', lineHeight: '1.3', margin: '4px 0 8px' }}>
                    {activeModalCert.title || activeModalCert.name}
                  </h2>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontFamily: 'var(--font-mono)', fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                    <span>🏢 Issuing Organization:</span>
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
              <div className="project-modal-body" style={{ marginTop: '16px' }}>
                {activeModalCert.description && (
                  <div style={{ marginBottom: '20px' }}>
                    <h4 style={{ fontFamily: 'var(--font-mono)', fontSize: '0.78rem', color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '8px' }}>
                      CREDENTIAL OVERVIEW & DOMAINS
                    </h4>
                    <p style={{ color: 'var(--text-secondary)', lineHeight: '1.65', fontSize: '0.94rem' }}>
                      {activeModalCert.description}
                    </p>
                  </div>
                )}

                <div style={{ background: 'rgba(255, 255, 255, 0.03)', border: '1px solid var(--border)', borderRadius: 'var(--radius-sm)', padding: '12px 16px', marginBottom: '22px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '10px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.8rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>
                    <span className="section-tag-dot" />
                    <span>STATUS: OFFICIALLY VERIFIED</span>
                  </div>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.74rem', color: 'var(--accent)', fontWeight: 600 }}>
                    ID #{activeModalCert.id || '2026'}
                  </span>
                </div>

                {/* Modal Actions */}
                <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', paddingTop: '16px', borderTop: '1px solid var(--border)' }}>
                  {(activeModalCert.credentialUrl || activeModalCert.link) && (
                    <a
                      href={activeModalCert.credentialUrl || activeModalCert.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary"
                      style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '11px 22px', fontSize: '0.88rem', textDecoration: 'none' }}
                    >
                      <AwardIcon size={16} />
                      <span>View Official Certificate</span>
                      <ExternalLinkIcon size={14} />
                    </a>
                  )}
                  <button
                    type="button"
                    className="btn-secondary"
                    onClick={() => setActiveModalCert(null)}
                    style={{ padding: '11px 20px', fontSize: '0.88rem', cursor: 'pointer' }}
                  >
                    Close Preview
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Certifications;
