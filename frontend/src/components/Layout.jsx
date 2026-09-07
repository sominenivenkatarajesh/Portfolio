import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { MenuIcon, CloseIcon, GithubIcon, LinkedinIcon, MailIcon, WhatsAppIcon, SparklesIcon } from './Icons';

const Layout = ({ children, contact }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      const winScroll = document.documentElement.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolledPercent = (winScroll / height) * 100;
      setScrollProgress(scrolledPercent);
      setScrolled(winScroll > 30);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isSpecialPage = location.pathname === '/skills' || location.pathname === '/projects';

  const handleHireMeClick = (e) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    if (location.pathname === '/') {
      const contactElem = document.getElementById('contact');
      if (contactElem) {
        contactElem.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      navigate('/#contact');
    }
  };

  const navItems = [
    { label: 'About', href: isSpecialPage ? '/#about' : '#about' },
    { label: 'Skills', href: '/skills', isRoute: true },
    { label: 'Projects', href: '/projects', isRoute: true },
    { label: 'Internships', href: isSpecialPage ? '/#internships' : '#internships' },
    { label: 'Certifications', href: isSpecialPage ? '/#certifications' : '#certifications' },
    { label: 'Achievements', href: isSpecialPage ? '/#achievements' : '#achievements' },
    { label: 'Education', href: isSpecialPage ? '/#education' : '#education' },
  ];

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', position: 'relative' }}>
      {/* Top Cyber Red Scroll Progress Indicator */}
      <div className="scroll-progress" style={{ width: `${scrollProgress}%` }} />

      {/* Top Cyberpunk Navbar */}
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="container">
          <div className="navbar-content">
            {/* Logo */}
            <Link to="/" className="navbar-logo" title="Somineni Venkata Rajesh">
              <span className="logo-bracket">[</span>SVR<span className="logo-bracket">]</span>
            </Link>

            {/* Desktop Navigation Links */}
            <div className="nav-links">
              {navItems.map((item) => (
                item.isRoute ? (
                  <Link
                    key={item.label}
                    to={item.href}
                    className={`nav-item ${((location.pathname === '/skills' && item.label === 'Skills') || (location.pathname === '/projects' && item.label === 'Projects')) ? 'active' : ''}`}
                  >
                    {item.label}
                  </Link>
                ) : (
                  <a
                    key={item.label}
                    href={item.href}
                    className="nav-item"
                  >
                    {item.label}
                  </a>
                )
              ))}
              <a
                href={isSpecialPage ? '/#contact' : '#contact'}
                onClick={handleHireMeClick}
                className="btn-primary btn-sm nav-cta-btn"
              >
                <SparklesIcon size={14} />
                Hire Me
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="mobile-nav-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <CloseIcon size={22} /> : <MenuIcon size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="mobile-menu open">
            {navItems.map((item) => (
              item.isRoute ? (
                <Link
                  key={item.label}
                  to={item.href}
                  className="nav-item"
                  style={{ fontSize: '1rem', padding: '10px 0' }}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ) : (
                <a
                  key={item.label}
                  href={item.href}
                  className="nav-item"
                  style={{ fontSize: '1rem', padding: '10px 0' }}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item.label}
                </a>
              )
            ))}
            <a
              href={isSpecialPage ? '/#contact' : '#contact'}
              className="btn-primary"
              style={{ marginTop: '10px', width: '100%', justifyContent: 'center' }}
              onClick={handleHireMeClick}
            >
              <SparklesIcon size={16} />
              Hire Me
            </a>
          </div>
        )}
      </nav>

      {/* Main Page Content */}
      <main style={{ flex: 1, zIndex: 1 }}>
        {children}
      </main>

      {/* Futuristic Cyberpunk Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="navbar-logo" style={{ fontSize: '1.25rem' }}>
              <span className="logo-bracket">[</span>SVR<span className="logo-bracket">]</span>
              <span className="logo-tag" style={{ color: 'var(--text-secondary)' }}>STATUS: ALL_SYSTEMS_OPERATIONAL</span>
            </div>

            {/* Footer Navigation Links without Contact */}
            <div className="footer-nav-links" style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', justifyContent: 'center', margin: '6px 0 10px' }}>
              <Link to="/#about" className="footer-nav-link" style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontSize: '0.84rem', fontFamily: 'var(--font-mono)' }}>About</Link>
              <Link to="/skills" className="footer-nav-link" style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontSize: '0.84rem', fontFamily: 'var(--font-mono)' }}>Skills</Link>
              <Link to="/projects" className="footer-nav-link" style={{ color: 'var(--accent)', textDecoration: 'none', fontSize: '0.84rem', fontFamily: 'var(--font-mono)', fontWeight: 600 }}>Projects</Link>
              <Link to="/#internships" className="footer-nav-link" style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontSize: '0.84rem', fontFamily: 'var(--font-mono)' }}>Training</Link>
              <Link to="/#certifications" className="footer-nav-link" style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontSize: '0.84rem', fontFamily: 'var(--font-mono)' }}>Certifications</Link>
              <Link to="/#achievements" className="footer-nav-link" style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontSize: '0.84rem', fontFamily: 'var(--font-mono)' }}>Achievements</Link>
              <Link to="/#education" className="footer-nav-link" style={{ color: 'var(--text-secondary)', textDecoration: 'none', fontSize: '0.84rem', fontFamily: 'var(--font-mono)' }}>Education</Link>
            </div>

            <p style={{ color: 'var(--text-muted)', fontSize: '0.84rem', fontFamily: 'var(--font-mono)' }}>
              Engineered with High Resilience · Cyberpunk Portfolio · {new Date().getFullYear()} Somineni Venkata Rajesh
            </p>

            <div className="footer-socials">
              {contact?.github && (
                <a href={contact.github} target="_blank" rel="noopener noreferrer" className="footer-icon-link" aria-label="GitHub" title="GitHub">
                  <GithubIcon size={18} />
                </a>
              )}
              {contact?.linkedin && (
                <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="footer-icon-link" aria-label="LinkedIn" title="LinkedIn">
                  <LinkedinIcon size={18} />
                </a>
              )}
              {contact?.whatsapp && (
                <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer" className="footer-icon-link" aria-label="WhatsApp" title="WhatsApp">
                  <WhatsAppIcon size={18} />
                </a>
              )}
              {contact?.email && (
                <a href={`mailto:${contact.email}`} className="footer-icon-link" aria-label="Email" title="Email">
                  <MailIcon size={18} />
                </a>
              )}
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Cyber Back-to-Top Button */}
      {scrolled && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="back-to-top-btn"
          aria-label="Back to Top"
          title="Return to Top"
        >
          <span style={{ fontSize: '0.9rem', fontWeight: 900, lineHeight: 1 }}>▲</span>
          <span style={{ fontSize: '0.58rem', fontFamily: 'var(--font-mono)', letterSpacing: '0.06em', fontWeight: 700 }}>TOP</span>
        </button>
      )}
    </div>
  );
};

export default Layout;
