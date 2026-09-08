import React, { useState, useEffect, Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import Skills from './pages/Skills';
import Projects from './pages/Projects';
import Internships from './pages/Internships';
import Certifications from './pages/Certifications';
import { defaultPortfolioData } from './data/portfolioData';
import './index.css';

// Lazy load Three.js background ambient particles
const BackgroundParticles = lazy(() => import('./components/Scene').then(m => ({ default: m.BackgroundParticles })));

// Scroll to top or handle hash navigation on route change
function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const scrollToHash = () => {
        const id = hash.replace('#', '');
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
          return true;
        }
        return false;
      };

      if (!scrollToHash()) {
        const timer1 = setTimeout(scrollToHash, 100);
        const timer2 = setTimeout(scrollToHash, 300);
        return () => {
          clearTimeout(timer1);
          clearTimeout(timer2);
        };
      }
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    }
  }, [pathname, hash]);

  return null;
}

function AppContent() {
  const [data, setData] = useState(defaultPortfolioData);

  useEffect(() => {
    const apiUrl = import.meta.env.VITE_API_URL || '';
    fetch(`${apiUrl}/api/data`)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((json) => {
        if (json && json.skills && json.projects) {
          setData(json);
        }
      })
      .catch(() => {
        // Fallback gracefully to defaultPortfolioData
      });
  }, []);

  return (
    <div style={{ position: 'relative', minHeight: '100vh', backgroundColor: '#0a0a0a' }}>
      <ScrollToTop />
      <Suspense fallback={null}>
        <BackgroundParticles />
      </Suspense>
      <Layout contact={data?.contact}>
        <Routes>
          <Route path="/" element={<Home data={data} />} />
          <Route path="/skills" element={<Skills data={data} />} />
          <Route path="/projects" element={<Projects data={data} />} />
          <Route path="/internships" element={<Internships data={data} />} />
          <Route path="/certifications" element={<Certifications data={data} />} />
          <Route path="*" element={<Home data={data} />} />
        </Routes>
      </Layout>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
