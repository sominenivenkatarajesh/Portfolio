import React from 'react';

// Crisp, normalized SVGs with 24x24 viewBox and electric cyan/indigo/brand colors
export const TechIcon = ({ name = '', size = 20, className = '', color }) => {
  const normalized = name.toLowerCase().replace(/[^a-z0-9]/g, '');

  const brandColors = {
    react: '#61dafb',
    reactjs: '#61dafb',
    javascript: '#f7df1e',
    javascriptes6: '#f7df1e',
    html: '#e34f26',
    html5: '#e34f26',
    html5css3: '#e34f26',
    htmlandcss: '#e34f26',
    htmlcss: '#e34f26',
    css: '#38bdf8',
    css3: '#38bdf8',
    tailwind: '#38bdf8',
    tailwindcss: '#38bdf8',
    framermotion: '#a855f7',
    responsiveuidesign: '#22d3ee',
    node: '#68a063',
    nodejs: '#68a063',
    express: '#e2e8f0',
    expressjs: '#e2e8f0',
    restfulapis: '#22d3ee',
    python: '#3776ab',
    pythonscripting: '#3776ab',
    java: '#f89820',
    javabackend: '#f89820',
    php: '#818cf8',
    django: '#44b78b',
    postgresql: '#60a5fa',
    postgres: '#60a5fa',
    docker: '#2496ed',
    mern: '#10b981',
    mernstack: '#10b981',
    socketio: '#e2e8f0',
    youtubeapi: '#ef4444',
    youtube: '#ef4444',
    xampp: '#fb7a24',
    webrtc: '#22d3ee',
    zustand: '#f59e0b',
    phpmailer: '#818cf8',
    jwtsecurity: '#22d3ee',
    mongodb: '#47a248',
    mysql: '#38bdf8',
    databaseschemadesign: '#38bdf8',
    crudoperations: '#61dafb',
    sqlqueries: '#38bdf8',
    sql: '#38bdf8',
    c: '#38bdf8',
    cbasics: '#38bdf8',
    cpp: '#38bdf8',
    awsec2: '#f59e0b',
    aws: '#f59e0b',
    git: '#f05032',
    gitgithub: '#f05032',
    github: '#e2e8f0',
    postman: '#ff6c37',
    postmanapitool: '#ff6c37',
    vscode: '#38bdf8',
    linux: '#fcc624',
    linuxbasics: '#fcc624',
    salesforce: '#00a1e0',
    salesforceplatform: '#00a1e0',
    problemsolving: '#22d3ee',
    teamwork: '#60a5fa',
    communication: '#a855f7',
    quicklearning: '#facc15',
    adaptability: '#10b981',
  };

  const iconColor = color || brandColors[normalized] || '#22d3ee';

  if (normalized.includes('react')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} style={{ display: 'block', flexShrink: 0 }}>
        <circle cx="12" cy="12" r="2.2" fill={iconColor} />
        <g stroke={iconColor} strokeWidth="1.3">
          <ellipse cx="12" cy="12" rx="9.5" ry="3.6" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.6" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.6" transform="rotate(120 12 12)" />
        </g>
      </svg>
    );
  }

  if (normalized.includes('node')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} style={{ display: 'block', flexShrink: 0 }}>
        <path d="M12 2L3 7.2v9.6L12 22l9-5.2V7.2L12 2z" stroke={iconColor} strokeWidth="1.8" fill="rgba(104,160,99,0.18)" />
        <path d="M12 8v8M8.5 12l3.5 3.5 3.5-3.5" stroke={iconColor} strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    );
  }

  if (normalized.includes('express')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={iconColor} strokeWidth="2" strokeLinecap="round" className={className} style={{ display: 'block', flexShrink: 0 }}>
        <path d="M4 6h16M4 12h16M4 18h16" />
        <path d="M8 6l8 12M16 6L8 18" stroke="#22d3ee" />
      </svg>
    );
  }

  if (normalized.includes('python')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} style={{ display: 'block', flexShrink: 0 }}>
        <path d="M11.9 2C8.6 2 8.8 3.4 8.8 3.4L8.8 5h3.3v.5H5.4S2 5.1 2 8.4s3 3.3 3 3.3h1.8v-2.5c0-1.4 1.2-2.5 2.6-2.5h5.3V4.6S14.9 2 11.9 2zm-1.6 1.6a.7.7 0 1 1 0 1.4.7.7 0 0 1 0-1.4z" fill={iconColor} />
        <path d="M12.1 22c3.3 0 3.1-1.4 3.1-1.4l0-1.6h-3.3v-.5h6.7s3.4.4 3.4-2.9-3-3.3-3-3.3h-1.8v2.5c0 1.4-1.2 2.5-2.6 2.5H9.3v2.1s-.2 2.6 2.8 2.6zm1.6-1.6a.7.7 0 1 1 0 1.4.7.7 0 0 1 0-1.4z" fill="#ffd438" />
      </svg>
    );
  }

  if (normalized.includes('java') && !normalized.includes('javascript')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={iconColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} style={{ display: 'block', flexShrink: 0 }}>
        <path d="M18 8h1a4 4 0 0 1 0 8h-1" />
        <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z" />
        <line x1="6" y1="1" x2="6" y2="4" />
        <line x1="10" y1="1" x2="10" y2="4" />
        <line x1="14" y1="1" x2="14" y2="4" />
      </svg>
    );
  }

  if (normalized.includes('phpmailer')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={iconColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} style={{ display: 'block', flexShrink: 0 }}>
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
      </svg>
    );
  }

  if (normalized.includes('php')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} style={{ display: 'block', flexShrink: 0 }}>
        <ellipse cx="12" cy="12" rx="10" ry="6.5" stroke={iconColor} strokeWidth="1.8" fill="rgba(129,140,248,0.14)" />
        <path d="M7 10h1.8a1.2 1.2 0 0 1 0 2.4H7v2M7 10v4.4M12 10v4.4M12 12.2h2M14 10v4.4M16.5 10h1.8a1.2 1.2 0 0 1 0 2.4h-1.8v2M16.5 10v4.4" stroke={iconColor} strokeWidth="1.4" strokeLinecap="round" />
      </svg>
    );
  }

  if (normalized.includes('django')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} style={{ display: 'block', flexShrink: 0 }}>
        <rect width="20" height="20" x="2" y="2" rx="4" fill="rgba(68,183,139,0.15)" stroke={iconColor} strokeWidth="1.8" />
        <path d="M8 7v6.5a2.5 2.5 0 0 1-5 0V11h2v2.5a.5.5 0 0 0 1 0V7h2zm5 0h2v10h-2v-1.2a3 3 0 0 1-2.5 1.4c-2 0-3.5-1.5-3.5-3.8s1.5-3.8 3.5-3.8c1 0 1.9.5 2.5 1.3V7zm0 6.4a1.8 1.8 0 1 0-3.6 0 1.8 1.8 0 0 0 3.6 0z" fill={iconColor} />
      </svg>
    );
  }

  if (normalized.includes('postgres')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={iconColor} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} style={{ display: 'block', flexShrink: 0 }}>
        <path d="M12 3c-4.5 0-7 2.5-7 6 0 2.5 1.2 4.5 3 5.5V18c0 1.5 1.5 3 4 3s4-1.5 4-3v-3.5c1.8-1 3-3 3-5.5 0-3.5-2.5-6-7-6z" fill="rgba(96,165,250,0.15)" />
        <path d="M9 10h.01M15 10h.01M10 14h4" />
      </svg>
    );
  }

  if (normalized.includes('docker')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} style={{ display: 'block', flexShrink: 0 }}>
        <path d="M22 13c-.4-.1-1.3-.2-1.9.2-.6.4-1 1.2-1.1 1.3-1.2-.8-2.9-.6-3.8-.1-.4-.6-1.1-1-2-.9-.4-1.8-2-3-4-3-1.6 0-3 1.1-3.6 2.5-.5-.1-1.1-.1-1.6.1C3.1 13.5 2.3 14.5 2 15.7c.9.5 2.4.8 4.2.8 5.6 0 9.8-3.1 11.4-3.5 1.2-.3 2.8.3 3.6.8.6-.3 1-.7.8-.8z" fill={iconColor} opacity="0.3" stroke={iconColor} strokeWidth="1.5" />
        <rect x="5" y="9" width="2" height="2" fill={iconColor} />
        <rect x="8" y="9" width="2" height="2" fill={iconColor} />
        <rect x="11" y="9" width="2" height="2" fill={iconColor} />
        <rect x="8" y="6" width="2" height="2" fill={iconColor} />
        <rect x="11" y="6" width="2" height="2" fill={iconColor} />
        <rect x="14" y="9" width="2" height="2" fill={iconColor} />
      </svg>
    );
  }

  if (normalized.includes('mern')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={iconColor} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} style={{ display: 'block', flexShrink: 0 }}>
        <polygon points="12 2 2 7 12 12 22 7 12 2" fill="rgba(16,185,129,0.16)" />
        <polyline points="2 12 12 17 22 12" />
        <polyline points="2 17 12 22 22 17" />
      </svg>
    );
  }

  if (normalized.includes('socket')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} style={{ display: 'block', flexShrink: 0 }}>
        <circle cx="12" cy="12" r="9" stroke={iconColor} strokeWidth="1.8" />
        <path d="M13 3.5L8 13h5l-2 7.5L16 11h-5l2-7.5z" fill={iconColor} />
      </svg>
    );
  }

  if (normalized.includes('youtube')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} style={{ display: 'block', flexShrink: 0 }}>
        <rect width="20" height="15" x="2" y="4.5" rx="4" fill="#ef4444" />
        <polygon points="10 8.5 16 12 10 15.5 10 8.5" fill="#ffffff" />
      </svg>
    );
  }

  if (normalized.includes('xampp')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={iconColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} style={{ display: 'block', flexShrink: 0 }}>
        <rect x="3" y="3" width="18" height="18" rx="4" fill="rgba(251,122,36,0.15)" />
        <path d="M8 8l8 8M16 8l-8 8" />
      </svg>
    );
  }

  if (normalized.includes('webrtc')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={iconColor} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} style={{ display: 'block', flexShrink: 0 }}>
        <polygon points="23 7 16 12 23 17 23 7" fill="rgba(34,211,238,0.2)" />
        <rect x="1" y="5" width="15" height="14" rx="2" />
        <circle cx="8" cy="12" r="2.5" />
      </svg>
    );
  }

  if (normalized.includes('zustand')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={iconColor} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} style={{ display: 'block', flexShrink: 0 }}>
        <circle cx="12" cy="12" r="8" fill="rgba(245,158,11,0.15)" />
        <circle cx="9" cy="10" r="1" fill={iconColor} />
        <circle cx="15" cy="10" r="1" fill={iconColor} />
        <path d="M10 14c.8.6 1.8.8 2 .8s1.2-.2 2-.8" />
      </svg>
    );
  }

  if (normalized.includes('problem') || normalized.includes('solving')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={iconColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} style={{ display: 'block', flexShrink: 0 }}>
        <circle cx="12" cy="12" r="10" />
        <circle cx="12" cy="12" r="6" />
        <circle cx="12" cy="12" r="2" fill={iconColor} />
      </svg>
    );
  }

  if (normalized.includes('team') || normalized.includes('work')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={iconColor} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} style={{ display: 'block', flexShrink: 0 }}>
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    );
  }

  if (normalized.includes('communication')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={iconColor} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} style={{ display: 'block', flexShrink: 0 }}>
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" fill="rgba(168,85,247,0.16)" />
        <path d="M8 9h8M8 13h5" />
      </svg>
    );
  }

  if (normalized.includes('quick') || normalized.includes('learning')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={iconColor} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} style={{ display: 'block', flexShrink: 0 }}>
        <path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-7 7c0 2.5 1.5 4.5 3 6h8c1.5-1.5 3-3.5 3-6a7 7 0 0 0-7-7z" fill="rgba(250,204,21,0.15)" />
      </svg>
    );
  }

  if (normalized.includes('adaptability')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={iconColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} style={{ display: 'block', flexShrink: 0 }}>
        <polyline points="23 4 23 10 17 10" />
        <polyline points="1 20 1 14 7 14" />
        <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
      </svg>
    );
  }

  if (normalized.includes('javascript') || normalized === 'js') {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" className={className} style={{ display: 'block', flexShrink: 0 }}>
        <rect width="22" height="22" x="1" y="1" rx="4" fill="#f7df1e" />
        <path d="M7 17.5c.8.5 1.7.8 2.6.8 1.4 0 2.2-.7 2.2-2.1v-5.6h-2.1v5.6c0 .5-.3.8-.8.8-.4 0-.8-.2-1.1-.4l-.8.9zm7.5-3.3c.7.4 1.5.7 2.2.7.9 0 1.4-.4 1.4-.9 0-.6-.5-.9-1.5-1.3-1.4-.5-2.3-1.2-2.3-2.4 0-1.4 1.1-2.4 2.8-2.4 1 0 1.8.3 2.4.6l-.6 1.4c-.5-.3-1.1-.5-1.8-.5-.8 0-1.3.4-1.3.8 0 .5.5.8 1.5 1.2 1.5.6 2.3 1.3 2.3 2.5 0 1.4-1.1 2.5-3 2.5-1.1 0-2.1-.4-2.8-.8l.7-1.4z" fill="#000" />
      </svg>
    );
  }

  if (normalized.includes('mongo')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} style={{ display: 'block', flexShrink: 0 }}>
        <path d="M12 2c-.3 2.1-5 6.2-5 11.2 0 3.7 2.2 6.8 5 8.8 2.8-2 5-5.1 5-8.8 0-5-4.7-9.1-5-11.2z" fill="rgba(71,162,72,0.2)" stroke={iconColor} strokeWidth="1.8" />
        <path d="M12 3v18" stroke={iconColor} strokeWidth="1.5" />
      </svg>
    );
  }

  if (normalized.includes('mysql') || normalized.includes('sql')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={iconColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} style={{ display: 'block', flexShrink: 0 }}>
        <ellipse cx="12" cy="5" rx="9" ry="3" />
        <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
        <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
      </svg>
    );
  }

  if (normalized.includes('tailwind')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill={iconColor} className={className} style={{ display: 'block', flexShrink: 0 }}>
        <path d="M12 6c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.9.2 1.6.9 2.3 1.6 1.1 1.2 2.5 2.6 5.5 2.6 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.9-.2-1.6-.9-2.3-1.6-1.1-1.2-2.5-2.6-5.5-2.6zM6 13c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.9.2 1.6.9 2.3 1.6 1.1 1.2 2.5 2.6 5.5 2.6 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.9-.2-1.6-.9-2.3-1.6-1.1-1.2-2.5-2.6-5.5-2.6z" />
      </svg>
    );
  }

  if (normalized.includes('aws')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={iconColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} style={{ display: 'block', flexShrink: 0 }}>
        <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />
        <path d="M8 15l4 4 8-8" stroke="#22d3ee" strokeWidth="1.5" />
      </svg>
    );
  }

  if (normalized.includes('git')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={iconColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} style={{ display: 'block', flexShrink: 0 }}>
        <circle cx="18" cy="18" r="3" />
        <circle cx="6" cy="6" r="3" />
        <circle cx="6" cy="18" r="3" />
        <path d="M18 15V9a6 6 0 0 0-6-6v0" />
        <path d="M6 9v6" />
      </svg>
    );
  }

  if (normalized.includes('postman') || normalized.includes('api')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={iconColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} style={{ display: 'block', flexShrink: 0 }}>
        <circle cx="12" cy="12" r="9" />
        <line x1="3" y1="12" x2="21" y2="12" />
        <path d="M12 3a15.3 15.3 0 0 1 4 9 15.3 15.3 0 0 1-4 9 15.3 15.3 0 0 1-4-9 15.3 15.3 0 0 1 4-9z" />
      </svg>
    );
  }

  if (normalized.includes('vscode') || normalized.includes('code')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={iconColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} style={{ display: 'block', flexShrink: 0 }}>
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    );
  }

  if (normalized.includes('linux')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={iconColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} style={{ display: 'block', flexShrink: 0 }}>
        <path d="M4 17l6-6-6-6" />
        <line x1="12" y1="19" x2="20" y2="19" />
      </svg>
    );
  }

  if (normalized.includes('salesforce')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={iconColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} style={{ display: 'block', flexShrink: 0 }}>
        <path d="M6.5 19a4.5 4.5 0 0 1-.5-8.97 7 7 0 0 1 12.02-2.03A5.5 5.5 0 0 1 20 18.5H6.5Z" />
      </svg>
    );
  }

  if (normalized.includes('html') || normalized.includes('css')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={iconColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} style={{ display: 'block', flexShrink: 0 }}>
        <polygon points="12 2 2 7 12 12 22 7 12 2" fill="rgba(227,79,38,0.16)" />
        <polyline points="2 17 12 22 22 17" />
        <polyline points="2 12 12 17 22 12" />
      </svg>
    );
  }

  if (normalized.includes('cbasic') || normalized.includes('cpp')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={iconColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} style={{ display: 'block', flexShrink: 0 }}>
        <rect width="18" height="18" x="3" y="3" rx="2" />
        <path d="M15 9h-4a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h4" />
        <path d="M19 12h-2M18 11v2" />
      </svg>
    );
  }

  if (normalized.includes('security') || normalized.includes('jwt')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={iconColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} style={{ display: 'block', flexShrink: 0 }}>
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="m9 12 2 2 4-4" stroke="#22d3ee" />
      </svg>
    );
  }

  if (normalized.includes('data') || normalized.includes('crud') || normalized.includes('schema')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={iconColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} style={{ display: 'block', flexShrink: 0 }}>
        <ellipse cx="12" cy="5" rx="9" ry="3" />
        <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
        <path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3" />
      </svg>
    );
  }

  if (normalized.includes('datastructure') || normalized.includes('algorithm') || normalized.includes('dsa')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={iconColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} style={{ display: 'block', flexShrink: 0 }}>
        <circle cx="12" cy="5" r="3" />
        <circle cx="6" cy="19" r="3" />
        <circle cx="18" cy="19" r="3" />
        <line x1="12" y1="8" x2="6" y2="16" />
        <line x1="12" y1="8" x2="18" y2="16" />
      </svg>
    );
  }

  if (normalized.includes('oop') || normalized.includes('object') || normalized.includes('principle')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={iconColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} style={{ display: 'block', flexShrink: 0 }}>
        <polygon points="12 2 2 7 12 12 22 7 12 2" />
        <polyline points="2 17 12 22 22 17" />
        <polyline points="2 12 12 17 22 12" />
      </svg>
    );
  }

  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={iconColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} style={{ display: 'block', flexShrink: 0 }}>
      <rect width="16" height="16" x="4" y="4" rx="2" />
      <rect width="6" height="6" x="9" y="9" rx="1" />
      <path d="M15 2v2M15 20v2M2 15h2M2 9h2M20 15h2M20 9h2M9 2v2M9 20v2" />
    </svg>
  );
};

export default TechIcon;
