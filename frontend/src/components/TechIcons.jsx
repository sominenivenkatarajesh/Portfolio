import React from 'react';

// Crisp, perfectly normalized SVGs with exact 24x24 viewBox and consistent visual sizing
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
    css: '#1572b6',
    css3: '#1572b6',
    tailwind: '#38bdf8',
    tailwindcss: '#38bdf8',
    framermotion: '#ff0055',
    responsiveuidesign: '#ff1a1a',
    node: '#68a063',
    nodejs: '#68a063',
    express: '#ffffff',
    expressjs: '#ffffff',
    restfulapis: '#ff4d4d',
    python: '#3776ab',
    pythonscripting: '#3776ab',
    java: '#f89820',
    javabackend: '#f89820',
    jwtsecurity: '#ff1a1a',
    mongodb: '#47a248',
    mysql: '#00758f',
    databaseschemadesign: '#ff9900',
    crudoperations: '#61dafb',
    sqlqueries: '#00758f',
    sql: '#00758f',
    c: '#00599c',
    cbasics: '#00599c',
    cpp: '#00599c',
    awsec2: '#ff9900',
    aws: '#ff9900',
    git: '#f05032',
    gitgithub: '#f05032',
    github: '#ffffff',
    postman: '#ff6c37',
    postmanapitool: '#ff6c37',
    vscode: '#007acc',
    linux: '#fcc624',
    linuxbasics: '#fcc624',
    salesforce: '#00a1e0',
    salesforceplatform: '#00a1e0',
  };

  const iconColor = color || brandColors[normalized] || '#ff1a1a';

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
        <path d="M8 6l8 12M16 6L8 18" stroke="#ff1a1a" />
      </svg>
    );
  }

  if (normalized.includes('python')) {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className={className} style={{ display: 'block', flexShrink: 0 }}>
        <path d="M11.9 2C8.6 2 8.8 3.4 8.8 3.4L8.8 5h3.3v.5H5.4S2 5.1 2 8.4s3 3.3 3 3.3h1.8v-2.5c0-1.4 1.2-2.5 2.6-2.5h5.3V4.6S14.9 2 11.9 2zm-1.6 1.6a.7.7 0 1 1 0 1.4.7.7 0 0 1 0-1.4z" fill={iconColor} />
        <path d="M12.1 22c3.3 0 3.1-1.4 3.1-1.4l0-1.6h-3.3v-.5h6.7s3.4.4 3.4-2.9-3-3.3-3-3.3h-1.8v2.5c0 1.4-1.2 2.5-2.6 2.5H9.3v2.1s-.2 2.6 2.8 2.6zm1.6-1.6a.7.7 0 1 1 0 1.4.7.7 0 0 1 0 1.4z" fill="#ffd438" />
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
        <path d="M8 15l4 4 8-8" stroke="#ff1a1a" strokeWidth="1.5" />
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
        <polygon points="12 2 2 7 12 12 22 7 12 2" />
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
        <path d="m9 12 2 2 4-4" stroke="#ff1a1a" />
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
