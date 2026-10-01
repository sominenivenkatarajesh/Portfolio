import React, { useRef, useMemo, useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, PerspectiveCamera, Points, PointMaterial, Html, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';
import TechIcon from './TechIcons';

// Low-end device & reduced motion detection
function useShouldRender3D() {
  const [shouldRender, setShouldRender] = useState(true);

  useEffect(() => {
    try {
      const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
      const isLowEndDevice = typeof navigator !== 'undefined' && navigator.hardwareConcurrency && navigator.hardwareConcurrency < 4;
      if (prefersReducedMotion || isLowEndDevice) {
        setShouldRender(false);
      }
    } catch {
      // Default to true
    }
  }, []);

  return shouldRender;
}

// Full comprehensive list of skills across Languages, Frameworks, Tools/Platforms, and Soft Skills
export const ALL_3D_SKILLS = [
  // ── 1. LANGUAGES ──
  { id: 'javascript', name: 'JavaScript', tag: 'ES6+_CORE', category: 'Languages', color: '#f7df1e', level: 'Proficient', desc: 'Async/Await, Closures, DOM & Modern Web APIs' },
  { id: 'java', name: 'Java', tag: 'CORE_JAVA', category: 'Languages', color: '#f89820', level: 'Proficient', desc: 'Core OOP, Collections, Multi-threading & Data Structures' },
  { id: 'php', name: 'PHP', tag: 'SERVER_SCRIPT', category: 'Languages', color: '#777bb4', level: 'Proficient', desc: 'Full-stack web scripting, RBAC auth flows & relational MySQL integrations' },
  { id: 'python', name: 'Python', tag: 'CORE_PYTHON', category: 'Languages', color: '#3776ab', level: 'Proficient', desc: 'Django web development, algorithms, scripting & REST APIs' },

  // ── 2. FRAMEWORKS ──
  { id: 'htmlcss', name: 'HTML & CSS', tag: 'MARKUP_STYLE', category: 'Frameworks', color: '#e34f26', level: 'Expert', desc: 'Semantic Markup, Flexbox, Grid & Responsive Cyber Layouts' },
  { id: 'mern', name: 'MERN Stack', tag: 'FULL_STACK', category: 'Frameworks', color: '#00ed64', level: 'Proficient', desc: 'Full-stack MongoDB, Express, React & Node with real-time Socket.IO' },
  { id: 'django', name: 'Django', tag: 'PYTHON_WEB', category: 'Frameworks', color: '#44b78b', level: 'Proficient', desc: 'Python MTV framework, ORM, RESTful APIs & multi-vendor storefronts' },
  { id: 'tailwind', name: 'Tailwind CSS', tag: 'MODERN_CSS', category: 'Frameworks', color: '#38bdf8', level: 'Proficient', desc: 'Utility-first modern styling & custom cyber themes' },
  { id: 'react', name: 'React.js', tag: 'UI_FRAMEWORK', category: 'Frameworks', color: '#61dafb', level: 'Proficient', desc: 'Single Page Applications, Hooks, Virtual DOM & State Management' },
  { id: 'socketio', name: 'Socket.IO', tag: 'REAL_TIME', category: 'Frameworks', color: '#ffffff', level: 'Proficient', desc: 'Bi-directional instant messaging & WebRTC media streaming' },

  // ── 3. TOOLS / PLATFORMS ──
  { id: 'mysql', name: 'MySQL', tag: 'SQL_DATA', category: 'Tools/Platforms', color: '#00758f', level: 'Proficient', desc: 'Relational database modeling, 8+ interconnected tables, joins & indexing' },
  { id: 'salesforce', name: 'Salesforce', tag: 'CRM_CLOUD', category: 'Tools/Platforms', color: '#00a1e0', level: 'Familiar', desc: 'Salesforce Certified AI Associate, CRM ecosystem & AI foundations' },
  { id: 'postgresql', name: 'PostgreSQL', tag: 'RELATIONAL_DB', category: 'Tools/Platforms', color: '#336791', level: 'Proficient', desc: 'Complex relational schemas, dynamic product variants & production queries' },
  { id: 'docker', name: 'Docker', tag: 'CONTAINER', category: 'Tools/Platforms', color: '#2496ed', level: 'Proficient', desc: 'Containerizing full-stack web applications & Render deployments' },
  { id: 'git', name: 'Git', tag: 'VERSION_CTRL', category: 'Tools/Platforms', color: '#f05032', level: 'Proficient', desc: 'Branching, PRs, version control & remote GitHub collaboration' },
  { id: 'awsec2', name: 'AWS EC2', tag: 'CLOUD_INFRA', category: 'Tools/Platforms', color: '#ff9900', level: 'Familiar', desc: 'Linux instance configuration, SSH keys & cloud hosting' },

  // ── 4. SOFT SKILLS ──
  { id: 'problemsolving', name: 'Problem-Solving', tag: 'ANALYTICS', category: 'Soft Skills', color: '#ff1a1a', level: 'Expert', desc: 'LeetCode Data Navigator, algorithmic badges & security vulnerability patching' },
  { id: 'teamwork', name: 'Team Work', tag: 'COLLABORATION', category: 'Soft Skills', color: '#38bdf8', level: 'Proficient', desc: 'Hackathon finalist team participation, code reviews & cross-functional work' },
  { id: 'communication', name: 'Communication', tag: 'INTERPERSONAL', category: 'Soft Skills', color: '#a855f7', level: 'Proficient', desc: 'Technical documentation, REST API specifications & stakeholder alignment' },
  { id: 'quicklearning', name: 'Quick Learning', tag: 'AGILITY', category: 'Soft Skills', color: '#facc15', level: 'Expert', desc: 'Rapid assimilation of new technology stacks, frameworks & AI concepts' },
  { id: 'adaptability', name: 'Adaptability', tag: 'RESILIENCE', category: 'Soft Skills', color: '#10b981', level: 'Proficient', desc: 'Seamlessly pivoting across languages, platforms, and runtime environments' }
];

// Cyber Background Particle Field
export const CyberParticleField = ({ count = 300 }) => {
  const points = useMemo(() => {
    const p = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      p[i * 3] = (Math.random() - 0.5) * 18;
      p[i * 3 + 1] = (Math.random() - 0.5) * 18;
      p[i * 3 + 2] = (Math.random() - 0.5) * 14;
    }
    return p;
  }, [count]);

  const ref = useRef();
  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.rotation.x = clock.getElapsedTime() * 0.012;
      ref.current.rotation.y = clock.getElapsedTime() * 0.008;
    }
  });

  return (
    <Points ref={ref} positions={points} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color="#ff1a1a"
        size={0.024}
        sizeAttenuation
        depthWrite={false}
        opacity={0.35}
      />
    </Points>
  );
};

// 3D Interactive Skills Sphere Constellation with Clustered Categories & Smooth Click Pivot
export const CyberSkillsConstellation = ({ selectedCategory, onSelectSkill, activeSkill, targetRotation }) => {
  const groupRef = useRef();
  const innerCoreRef = useRef();
  const ringRef1 = useRef();
  const ringRef2 = useRef();

  // Internal smooth rotation tracker
  const currentRotY = useRef(0);
  const currentRotX = useRef(0);

  // Compute 3D positions with category clustering so categories form distinct cohesive sectors
  const { nodePositions, lineGeometry } = useMemo(() => {
    const radius = 2.25;
    const positions = [];

    // Distinct category sector base azimuth angles
    const categoryAngles = {
      Frontend: 0,                           // Facing front 0°
      Backend: (2 * Math.PI) / 5,            // 72°
      Database: (4 * Math.PI) / 5,           // 144°
      Languages: (6 * Math.PI) / 5,          // 216°
      Tools: (8 * Math.PI) / 5               // 288°
    };

    // Group items by category to arrange local offsets
    const categoryCounters = {
      Frontend: 0,
      Backend: 0,
      Database: 0,
      Languages: 0,
      Tools: 0
    };

    const categoryItemCounts = {
      Frontend: 6,
      Backend: 6,
      Database: 5,
      Languages: 5,
      Tools: 6
    };

    ALL_3D_SKILLS.forEach((skill) => {
      const cat = skill.category;
      const baseAngle = categoryAngles[cat] || 0;
      const count = categoryCounters[cat];
      const total = categoryItemCounts[cat] || 6;
      categoryCounters[cat] = count + 1;

      // Symmetrical elevation & azimuth spread within cluster
      const phi = ((count / (total - 1 || 1)) - 0.5) * 1.35; // latitude (-0.67 to +0.67 rad)
      const thetaOffset = ((count % 2 === 0 ? 1 : -1) * (0.28 + (count * 0.05))); // longitude variance
      const theta = baseAngle + thetaOffset;

      const x = radius * Math.cos(phi) * Math.sin(theta);
      const y = radius * Math.sin(phi);
      const z = radius * Math.cos(phi) * Math.cos(theta);

      positions.push([x, y, z]);
    });

    // Generate connecting laser constellation lines
    const linePoints = [];
    for (let i = 0; i < positions.length; i++) {
      for (let j = i + 1; j < positions.length; j++) {
        const p1 = new THREE.Vector3(...positions[i]);
        const p2 = new THREE.Vector3(...positions[j]);
        const dist = p1.distanceTo(p2);

        // Connect intra-category neighbors or close inter-category links
        const sameCategory = ALL_3D_SKILLS[i].category === ALL_3D_SKILLS[j].category;
        if ((sameCategory && dist < 2.5) || (!sameCategory && dist < 1.6)) {
          linePoints.push(p1);
          linePoints.push(p2);
        }
      }
    }

    const geo = new THREE.BufferGeometry().setFromPoints(linePoints);
    return { nodePositions: positions, lineGeometry: geo };
  }, []);

  // Frame update: blends smooth continuous idle spin + lerped target angle
  useFrame(({ clock }, delta) => {
    const time = clock.getElapsedTime();

    if (groupRef.current) {
      // Lerp rotation towards target rotation set by category/node clicks
      currentRotY.current = THREE.MathUtils.damp(currentRotY.current, targetRotation.y, 4.5, delta);
      currentRotX.current = THREE.MathUtils.damp(currentRotX.current, targetRotation.x, 4.5, delta);

      // Add gentle floating oscillation
      const idleSpin = targetRotation.isAutoSpin ? time * 0.12 : 0;
      groupRef.current.rotation.y = currentRotY.current + idleSpin;
      groupRef.current.rotation.x = currentRotX.current + Math.sin(time * 0.3) * 0.04;
      groupRef.current.rotation.z = Math.cos(time * 0.25) * 0.03;
    }

    if (innerCoreRef.current) {
      innerCoreRef.current.rotation.x = -time * 0.3;
      innerCoreRef.current.rotation.y = -time * 0.35;
    }

    if (ringRef1.current) {
      ringRef1.current.rotation.z = time * 0.4;
      ringRef1.current.rotation.x = Math.PI / 3 + Math.sin(time * 0.25) * 0.1;
    }

    if (ringRef2.current) {
      ringRef2.current.rotation.z = -time * 0.35;
      ringRef2.current.rotation.y = Math.PI / 4 + Math.cos(time * 0.25) * 0.1;
    }
  });

  const handleNodeClick = (skill, pos, e) => {
    e.stopPropagation();
    if (onSelectSkill) {
      onSelectSkill(skill, pos);
    }
  };

  return (
    <Float speed={1.2} rotationIntensity={0.12} floatIntensity={0.2}>
      <group ref={groupRef} position={[0, 0, 0]}>
        {/* Pulsing Cyber Glowing Core */}
        <mesh ref={innerCoreRef}>
          <octahedronGeometry args={[0.75, 0]} />
          <meshStandardMaterial
            color="#2a0505"
            emissive="#ff1a1a"
            emissiveIntensity={0.7}
            wireframe
            roughness={0.1}
          />
        </mesh>

        {/* Orbiting Cyber Rings */}
        <mesh ref={ringRef1}>
          <ringGeometry args={[1.35, 1.38, 36]} />
          <meshBasicMaterial color="#ff1a1a" transparent opacity={0.3} side={THREE.DoubleSide} />
        </mesh>

        <mesh ref={ringRef2}>
          <ringGeometry args={[1.8, 1.83, 36]} />
          <meshBasicMaterial color="#ff3333" transparent opacity={0.2} side={THREE.DoubleSide} />
        </mesh>

        {/* Connecting Laser Lines */}
        <lineSegments geometry={lineGeometry}>
          <lineBasicMaterial color="#ff1a1a" transparent opacity={0.32} />
        </lineSegments>

        {/* All Skill Nodes with Symbols & Hover Badges */}
        {nodePositions.map((pos, idx) => {
          const skill = ALL_3D_SKILLS[idx];
          const isCategoryMatch = selectedCategory === 'All' || skill.category.toLowerCase() === selectedCategory.toLowerCase();
          const isSelected = activeSkill && activeSkill.name === skill.name;

          return (
            <group key={skill.name} position={pos}>
              {/* Glowing 3D Node Vertex */}
              <mesh>
                <sphereGeometry args={[0.075, 16, 16]} />
                <meshStandardMaterial
                  color="#ffffff"
                  emissive={isCategoryMatch ? (skill.color || '#ff1a1a') : '#441111'}
                  emissiveIntensity={isSelected ? 2.5 : isCategoryMatch ? 1.6 : 0.4}
                  roughness={0.1}
                  metalness={0.8}
                />
              </mesh>

              {/* Outer Pulse Corona Ring */}
              <mesh>
                <ringGeometry args={[0.09, 0.12, 16]} />
                <meshBasicMaterial
                  color={isSelected ? '#ffffff' : (skill.color || '#ff1a1a')}
                  transparent
                  opacity={isSelected ? 0.9 : isCategoryMatch ? 0.6 : 0.15}
                  side={THREE.DoubleSide}
                />
              </mesh>

              {/* Billboarded Cyberpunk Skill Badge with uniform crisp sizing */}
              <Html
                center
                zIndexRange={[100, 0]}
                style={{ pointerEvents: 'auto' }}
              >
                <div
                  className={`cyber-3d-skill-badge ${isCategoryMatch ? 'active-cat' : 'dimmed-cat'} ${isSelected ? 'selected-node' : ''}`}
                  onClick={(e) => handleNodeClick(skill, pos, e)}
                  role="button"
                  tabIndex={0}
                  aria-label={`${skill.name} - ${skill.category}`}
                >
                  <div className="cyber-3d-bracket tl" />
                  <div className="cyber-3d-bracket tr" />
                  <div className="cyber-3d-bracket bl" />
                  <div className="cyber-3d-bracket br" />

                  <div className="cyber-3d-icon-box">
                    <TechIcon name={skill.name} size={18} />
                  </div>

                  {/* Dynamic Hover Tooltip showing Skill Name, Category & Cyber Tag */}
                  <div className="cyber-3d-tooltip">
                    <span className="cyber-3d-tooltip-dot" />
                    <span className="cyber-3d-tooltip-name">{skill.name}</span>
                    <span className="cyber-3d-tooltip-cat">[{skill.category}]</span>
                    {skill.tag && <span className="cyber-3d-tooltip-tag">[{skill.tag}]</span>}
                  </div>
                </div>
              </Html>
            </group>
          );
        })}
      </group>
    </Float>
  );
};

// 3D Skills Stage Content with Mouse Parallax & Orbit Drag
const SkillsStageContent = ({ selectedCategory, onSelectSkill, activeSkill, targetRotation }) => {
  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0, 5.0]} />
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        rotateSpeed={0.8}
        autoRotate={false}
        dampingFactor={0.06}
      />

      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 6, 4]} intensity={0.9} color="#ffffff" />
      <pointLight position={[-4, -3, -2]} intensity={1.3} color="#cc0000" />
      <pointLight position={[4, -2, -3]} intensity={1.5} color="#ff1a1a" />
      <pointLight position={[0, 3, 2]} intensity={0.9} color="#ff4444" />

      <group>
        <CyberParticleField count={200} />
        <CyberSkillsConstellation
          selectedCategory={selectedCategory}
          onSelectSkill={onSelectSkill}
          activeSkill={activeSkill}
          targetRotation={targetRotation}
        />
      </group>
    </>
  );
};

// Dedicated Interactive 3D Skills Stage Component for Home.jsx
export const Skills3DScene = () => {
  const navigate = useNavigate();
  const shouldRender = useShouldRender3D();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeSkill, setActiveSkill] = useState(ALL_3D_SKILLS[0]);
  
  // Dynamic 3D rotation state
  const [targetRotation, setTargetRotation] = useState({ x: 0, y: 0, isAutoSpin: true });

  const categories = ['All', 'Frontend', 'Backend', 'Database', 'Languages', 'Tools'];

  // Rotate sphere smoothly to showcase selected category
  const handleCategorySelect = (cat) => {
    setSelectedCategory(cat);

    const categoryAngles = {
      All: { y: 0, x: 0, isAutoSpin: true },
      Frontend: { y: 0, x: 0, isAutoSpin: false },
      Backend: { y: -((2 * Math.PI) / 5), x: 0, isAutoSpin: false },
      Database: { y: -((4 * Math.PI) / 5), x: 0, isAutoSpin: false },
      Languages: { y: -((6 * Math.PI) / 5), x: 0, isAutoSpin: false },
      Tools: { y: -((8 * Math.PI) / 5), x: 0, isAutoSpin: false }
    };

    setTargetRotation(categoryAngles[cat] || { x: 0, y: 0, isAutoSpin: true });

    // Pick first skill of that category to display in HUD inspector
    if (cat !== 'All') {
      const firstSkill = ALL_3D_SKILLS.find(s => s.category.toLowerCase() === cat.toLowerCase());
      if (firstSkill) setActiveSkill(firstSkill);
    }
  };

  // Rotate sphere directly to face the clicked skill node
  const handleSelectSkill = (skill, pos) => {
    setActiveSkill(skill);

    if (pos) {
      const [x, y, z] = pos;
      const targetY = -Math.atan2(x, z);
      const targetX = Math.asin(Math.max(-1, Math.min(1, y / 2.25))) * 0.5;
      setTargetRotation({ x: targetX, y: targetY, isAutoSpin: false });
    }
  };

  if (!shouldRender) {
    return null;
  }

  return (
    <div className="skills-3d-stage">
      {/* HUD Stage Corner Accents */}
      <div className="hud-corner tl" />
      <div className="hud-corner tr" />
      <div className="hud-corner bl" />
      <div className="hud-corner br" />

      {/* Top HUD Category Filter Bar */}
      <div className="skills-3d-hud-header" style={{ justifyContent: 'center' }}>
        {/* Interactive Category Selector Tabs */}
        <div className="skills-3d-category-filters" style={{ justifyContent: 'center' }}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategorySelect(cat)}
              className={`skills-3d-cat-pill ${selectedCategory.toLowerCase() === cat.toLowerCase() ? 'active' : ''}`}
            >
              {cat === 'All' ? '✦ ALL SKILLS' : cat === 'Languages' ? 'CORE & LANGUAGES' : cat.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {/* 3D Canvas with Drag-to-Rotate & Click Interactions */}
      <div className="skills-3d-canvas-wrapper" style={{ cursor: 'grab' }}>
        <Canvas
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
          dpr={[1, 1.5]}
        >
          <SkillsStageContent
            selectedCategory={selectedCategory}
            onSelectSkill={handleSelectSkill}
            activeSkill={activeSkill}
            targetRotation={targetRotation}
          />
        </Canvas>
      </div>
    </div>
  );
};

// Background Ambient Particles (used across site)
export const BackgroundParticles = () => {
  const shouldRender = useShouldRender3D();

  if (!shouldRender) {
    return null;
  }

  return (
    <div
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
        pointerEvents: 'none',
      }}
      aria-hidden="true"
    >
      <Canvas
        gl={{ antialias: false, alpha: true, powerPreference: 'low-power' }}
        dpr={[1, 1.2]}
        style={{ pointerEvents: 'none' }}
      >
        <PerspectiveCamera makeDefault position={[0, 0, 5]} />
        <CyberParticleField count={200} />
      </Canvas>
    </div>
  );
};

export default Skills3DScene;
