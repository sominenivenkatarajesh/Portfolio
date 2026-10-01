import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import TechIcon from '../components/TechIcons';
import {
  CodeIcon,
  ServerIcon,
  DatabaseIcon,
  TerminalIcon,
  CpuIcon,
  SparklesIcon
} from '../components/Icons';

const categoryMeta = {
  Languages: {
    icon: <TerminalIcon size={18} color="var(--accent)" />,
    tag: "SYNTAX & FOUNDATIONS",
    desc: "Core programming languages, object-oriented software engineering principles, and backend logic."
  },
  Frameworks: {
    icon: <CodeIcon size={18} color="var(--accent)" />,
    tag: "WEB & UI ECOSYSTEMS",
    desc: "Modern reactive user interfaces, component architectures, Django, MERN stack, and styling systems."
  },
  "Tools/Platforms": {
    icon: <CpuIcon size={18} color="var(--accent)" />,
    tag: "DATABASES & DEVOPS PLATFORMS",
    desc: "Relational database engines, containerization with Docker, cloud ecosystems, and version control."
  },
  "Soft Skills": {
    icon: <SparklesIcon size={18} color="var(--accent)" />,
    tag: "COLLABORATION & MINDSET",
    desc: "Analytical problem-solving, rapid adaptability, teamwork in hackathons, and high-impact communication."
  },
  Frontend: {
    icon: <CodeIcon size={18} color="var(--accent)" />,
    tag: "CLIENT-SIDE & UI SYSTEMS",
    desc: "Modern reactive user interfaces, component architectures, and responsive styling systems."
  },
  Backend: {
    icon: <ServerIcon size={18} color="var(--accent)" />,
    tag: "SERVERS & API SERVICES",
    desc: "Scalable server architectures, RESTful API design, async runtimes, and backend security."
  },
  Database: {
    icon: <DatabaseIcon size={18} color="var(--accent)" />,
    tag: "DATA STORES & MODELING",
    desc: "NoSQL and relational databases, structured schema design, and CRUD queries."
  },
  Tools: {
    icon: <CpuIcon size={18} color="var(--accent)" />,
    tag: "DEVOPS & WORKFLOWS",
    desc: "Cloud platforms, version control systems, developer toolchains, and API testing."
  }
};

const Skills = ({ data }) => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const rawSkills = data?.skills || [];

  // Filter skills based on selected category & search query
  const filteredCategories = useMemo(() => {
    return rawSkills
      .map(catGroup => {
        // If a specific category tab is selected (other than 'All'), check match
        if (selectedCategory !== 'All' && catGroup.category.toLowerCase() !== selectedCategory.toLowerCase()) {
          return null;
        }

        // Filter items inside this category by search query
        const matchingItems = catGroup.items.filter(item => {
          const name = typeof item === 'string' ? item : item.name;
          const desc = typeof item === 'object' ? (item.desc || '') : '';
          const query = searchQuery.toLowerCase().trim();
          if (!query) return true;
          return name.toLowerCase().includes(query) || desc.toLowerCase().includes(query) || catGroup.category.toLowerCase().includes(query);
        });

        if (matchingItems.length === 0) return null;

        return {
          ...catGroup,
          items: matchingItems
        };
      })
      .filter(Boolean);
  }, [rawSkills, selectedCategory, searchQuery]);

  // Total count stats
  const totalSkillsCount = useMemo(() => {
    return rawSkills.reduce((acc, cat) => acc + (cat.items?.length || 0), 0);
  }, [rawSkills]);

  const categoriesList = useMemo(() => {
    const list = ['All'];
    rawSkills.forEach(cat => {
      if (cat.category && !list.includes(cat.category)) {
        list.push(cat.category);
      }
    });
    return list;
  }, [rawSkills]);

  return (
    <div className="skills-page-wrapper">
      {/* Background Ambient Glow */}
      <div className="skills-page-bg-flare" aria-hidden="true" />

      <div className="container" style={{ position: 'relative', zIndex: 2, paddingTop: '120px', paddingBottom: '100px' }}>
        
        {/* Top Status Banner */}
        <div style={{ marginBottom: '32px', display: 'flex', alignItems: 'center', justifyContent: 'flex-end' }}>
          <div className="skills-status-ticker">
            <span className="section-tag-dot" />
            <span>TOTAL SKILLS INDEXED: {totalSkillsCount}+</span>
          </div>
        </div>

        {/* Page Hero Header */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="skills-hero-header"
        >
          <h1 className="skills-main-title">
            TECHNICAL <span className="text-red-glow">SKILLS ARCHITECTURE</span>
          </h1>

          <p className="skills-main-desc">
            An exhaustive inventory of frontend technologies, backend frameworks, database management systems, programming languages, and cloud engineering tools.
          </p>
        </motion.div>

        {/* Controls: Search Bar + Category Filter Tabs */}
        <div className="skills-controls-container">
          {/* Category Tabs */}
          <div className="skills-filter-tabs">
            {categoriesList.map((catName) => {
              const isActive = selectedCategory.toLowerCase() === catName.toLowerCase();
              return (
                <button
                  key={catName}
                  onClick={() => setSelectedCategory(catName)}
                  className={`skills-tab-btn ${isActive ? 'active' : ''}`}
                >
                  {catName === 'All' ? '⚡ All Categories' : catName}
                </button>
              );
            })}
          </div>

          {/* Search Bar */}
          <div className="skills-search-wrapper">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="var(--accent)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)' }}
            >
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              type="text"
              placeholder="Search by skill name (e.g. React, Python, SQL, AWS)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="skills-search-input"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="skills-search-clear"
                aria-label="Clear search"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* Vertical Points-Wise Categories Stack */}
        <div className="skills-categories-stack">
          {filteredCategories.length === 0 ? (
            <div className="skills-empty-state">
              <p>No technologies found matching "<strong>{searchQuery}</strong>" in {selectedCategory}.</p>
              <button
                onClick={() => { setSearchQuery(''); setSelectedCategory('All'); }}
                className="btn-outline btn-sm"
                style={{ marginTop: '16px' }}
              >
                Reset Filters
              </button>
            </div>
          ) : (
            filteredCategories.map((group, groupIdx) => {
              const meta = categoryMeta[group.category] || {};

              return (
                <motion.div
                  key={group.category}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-20px" }}
                  transition={{ duration: 0.35, delay: groupIdx * 0.05 }}
                  className="skills-point-item"
                >
                  {/* Category Point Header */}
                  <div className="skills-point-header">
                    <div className="skills-point-bullet" />
                    <div className="skills-point-icon">
                      {meta.icon || <CodeIcon size={18} color="var(--accent)" />}
                    </div>
                    <h2 className="skills-point-title">{group.category}</h2>
                    <span className="skills-point-count">({group.items.length})</span>
                  </div>

                  {/* Skills Grid - Vertical Icon + Name Boxes */}
                  <div className="skills-point-grid">
                    {group.items.map((item, itemIdx) => {
                      const itemName = typeof item === 'string' ? item : item.name;

                      return (
                        <motion.div
                          key={itemName}
                          initial={{ opacity: 0, scale: 0.95 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.2, delay: itemIdx * 0.02 }}
                          whileHover={{ y: -4, scale: 1.04, transition: { duration: 0.15 } }}
                          className="skill-vertical-box"
                        >
                          {/* Corner Accents */}
                          <div className="skill-card-accent tl" />
                          <div className="skill-card-accent br" />

                          {/* Icon (Centered Top) */}
                          <div className="skill-vertical-icon-wrap">
                            <TechIcon name={itemName} size={26} />
                          </div>

                          {/* Name (Centered Below) */}
                          <span className="skill-vertical-title">{itemName}</span>
                        </motion.div>
                      );
                    })}
                  </div>
                </motion.div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};

export default Skills;
