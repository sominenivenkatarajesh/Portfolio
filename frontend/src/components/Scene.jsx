import React, { useRef, useMemo, useState, useEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { PerspectiveCamera, Points, PointMaterial, Html, Line } from '@react-three/drei';
import * as THREE from 'three';
import TechIcon from './TechIcons';

// Detect WebGL capability and reduced-motion preference safely
function useShouldRender3D() {
  const [shouldRender, setShouldRender] = useState(true);

  useEffect(() => {
    try {
      const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches;
      if (prefersReducedMotion) {
        setShouldRender(false);
        return;
      }

      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl2') || canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      if (!gl) {
        setShouldRender(false);
      }
    } catch {
      // Keep enabled if detection fails
    }
  }, []);

  return shouldRender;
}

// Complete reference list of skills across Languages, Frameworks, Tools/Platforms, and Soft Skills
export const ALL_3D_SKILLS = [
  // ── 1. LANGUAGES ──
  { id: 'javascript', name: 'JavaScript', tag: 'ES6+_CORE', category: 'Languages', color: '#f7df1e', level: 'Proficient', desc: 'Async/Await, Closures, DOM & Modern Web APIs' },
  { id: 'java', name: 'Java', tag: 'CORE_JAVA', category: 'Languages', color: '#f89820', level: 'Proficient', desc: 'Core OOP, Collections, Multi-threading & Data Structures' },
  { id: 'php', name: 'PHP', tag: 'SERVER_SCRIPT', category: 'Languages', color: '#818cf8', level: 'Proficient', desc: 'Full-stack web scripting, RBAC auth flows & relational MySQL integrations' },
  { id: 'python', name: 'Python', tag: 'CORE_PYTHON', category: 'Languages', color: '#38bdf8', level: 'Proficient', desc: 'Django web development, algorithms, scripting & REST APIs' },

  // ── 2. FRAMEWORKS ──
  { id: 'htmlcss', name: 'HTML & CSS', tag: 'MARKUP_STYLE', category: 'Frameworks', color: '#e34f26', level: 'Expert', desc: 'Semantic Markup, Flexbox, Grid & Responsive Layouts' },
  { id: 'mern', name: 'MERN Stack', tag: 'FULL_STACK', category: 'Frameworks', color: '#10b981', level: 'Proficient', desc: 'Full-stack MongoDB, Express, React & Node with real-time Socket.IO' },
  { id: 'django', name: 'Django', tag: 'PYTHON_WEB', category: 'Frameworks', color: '#44b78b', level: 'Proficient', desc: 'Python MTV framework, ORM, RESTful APIs & multi-vendor storefronts' },
  { id: 'tailwind', name: 'Tailwind CSS', tag: 'MODERN_CSS', category: 'Frameworks', color: '#38bdf8', level: 'Proficient', desc: 'Utility-first modern styling & glassmorphic design systems' },
  { id: 'react', name: 'React.js', tag: 'UI_FRAMEWORK', category: 'Frameworks', color: '#61dafb', level: 'Proficient', desc: 'Single Page Applications, Hooks, Virtual DOM & State Management' },
  { id: 'socketio', name: 'Socket.IO', tag: 'REAL_TIME', category: 'Frameworks', color: '#e2e8f0', level: 'Proficient', desc: 'Bi-directional instant messaging & WebRTC media streaming' },

  // ── 3. TOOLS / PLATFORMS ──
  { id: 'mysql', name: 'MySQL', tag: 'SQL_DATA', category: 'Tools/Platforms', color: '#38bdf8', level: 'Proficient', desc: 'Relational database modeling, 8+ interconnected tables, joins & indexing' },
  { id: 'salesforce', name: 'Salesforce', tag: 'CRM_CLOUD', category: 'Tools/Platforms', color: '#00a1e0', level: 'Familiar', desc: 'Salesforce Certified AI Associate, CRM ecosystem & AI foundations' },
  { id: 'postgresql', name: 'PostgreSQL', tag: 'RELATIONAL_DB', category: 'Tools/Platforms', color: '#60a5fa', level: 'Proficient', desc: 'Complex relational schemas, dynamic product variants & production queries' },
  { id: 'docker', name: 'Docker', tag: 'CONTAINER', category: 'Tools/Platforms', color: '#2496ed', level: 'Proficient', desc: 'Containerizing full-stack web applications & cloud deployments' },
  { id: 'git', name: 'Git', tag: 'VERSION_CTRL', category: 'Tools/Platforms', color: '#f05032', level: 'Proficient', desc: 'Branching, PRs, version control & remote GitHub collaboration' },
  { id: 'awsec2', name: 'AWS EC2', tag: 'CLOUD_INFRA', category: 'Tools/Platforms', color: '#f59e0b', level: 'Familiar', desc: 'Linux instance configuration, SSH keys & cloud hosting' },

  // ── 4. SOFT SKILLS ──
  { id: 'problemsolving', name: 'Problem-Solving', tag: 'ANALYTICS', category: 'Soft Skills', color: '#22d3ee', level: 'Expert', desc: 'LeetCode Data Navigator, algorithmic badges & security vulnerability patching' },
  { id: 'teamwork', name: 'Team Work', tag: 'COLLABORATION', category: 'Soft Skills', color: '#60a5fa', level: 'Proficient', desc: 'Hackathon finalist team participation, code reviews & cross-functional work' },
  { id: 'communication', name: 'Communication', tag: 'INTERPERSONAL', category: 'Soft Skills', color: '#a855f7', level: 'Proficient', desc: 'Technical documentation, REST API specifications & stakeholder alignment' },
  { id: 'quicklearning', name: 'Quick Learning', tag: 'AGILITY', category: 'Soft Skills', color: '#facc15', level: 'Expert', desc: 'Rapid assimilation of new technology stacks, frameworks & AI models' },
  { id: 'adaptability', name: 'Adaptability', tag: 'RESILIENCE', category: 'Soft Skills', color: '#10b981', level: 'Proficient', desc: 'Seamlessly pivoting across languages, platforms, and runtime environments' }
];

const SKILL_META_BY_NAME = ALL_3D_SKILLS.reduce((acc, item) => {
  acc[item.name.toLowerCase().replace(/[^a-z0-9]/g, '')] = item;
  return acc;
}, {});

// Build normalized flat skills array dynamically from portfolioData.skills when available
function buildNormalizedSkills(skillsProp) {
  if (!Array.isArray(skillsProp) || skillsProp.length === 0) {
    return ALL_3D_SKILLS;
  }

  const flattened = [];
  skillsProp.forEach((group) => {
    const category = group.category || 'Other';
    (group.items || []).forEach((item, idx) => {
      const rawName = typeof item === 'string' ? item : item.name;
      const key = rawName.toLowerCase().replace(/[^a-z0-9]/g, '');
      const fallback = SKILL_META_BY_NAME[key] || SKILL_META_BY_NAME[key.replace('and', '')] || {};
      flattened.push({
        id: fallback.id || `${category}-${idx}-${key}`,
        name: rawName,
        tag: fallback.tag || category.toUpperCase().replace(/[^A-Z0-9]+/g, '_'),
        category,
        color: fallback.color || '#22d3ee',
        level: (typeof item === 'object' && item.level) || fallback.level || 'Proficient',
        desc: (typeof item === 'object' && item.desc) || fallback.desc || `${rawName} engineering & development`
      });
    });
  });

  return flattened.length > 0 ? flattened : ALL_3D_SKILLS;
}

// Solar-system layout: one orbit ring per skill category, skills as planets.
function computeSkillOrbits(skillsList) {
  const categories = [];
  const byCategory = new Map();
  skillsList.forEach((skill) => {
    if (!byCategory.has(skill.category)) {
      byCategory.set(skill.category, []);
      categories.push(skill.category);
    }
    byCategory.get(skill.category).push(skill);
  });

  const orbits = categories.map((category, orbitIndex) => {
    const members = byCategory.get(category);
    const radius = 1.6 + orbitIndex * 0.78;
    const speed = (orbitIndex % 2 === 0 ? 1 : -1) * (0.28 + orbitIndex * 0.12);
    const tiltX = (orbitIndex % 2 === 0 ? 1 : -1) * (0.16 + orbitIndex * 0.08);
    const phase = orbitIndex * 0.9;
    const nodes = members.map((skill, j) => {
      const angle = phase + (j / members.length) * Math.PI * 2;
      return {
        skill,
        angle,
        pos: [Math.cos(angle) * radius, 0, Math.sin(angle) * radius]
      };
    });
    return { category, radius, speed, tiltX, nodes };
  });

  return { categories, orbits };
}

// Ambient Cyan & Indigo Background Particle Field
export const CyberParticleField = ({ count = 260, color = '#22d3ee' }) => {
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
      ref.current.rotation.x = clock.getElapsedTime() * 0.01;
      ref.current.rotation.y = clock.getElapsedTime() * 0.008;
    }
  });

  return (
    <Points ref={ref} positions={points} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color={color}
        size={0.025}
        sizeAttenuation
        depthWrite={false}
        opacity={0.32}
      />
    </Points>
  );
};

// Thin glowing orbit ring lying in the XZ plane
const OrbitRing = ({ radius, color = '#38bdf8', opacity = 0.22 }) => {
  const points = useMemo(() => {
    const pts = [];
    for (let i = 0; i <= 128; i++) {
      const a = (i / 128) * Math.PI * 2;
      pts.push([Math.cos(a) * radius, 0, Math.sin(a) * radius]);
    }
    return pts;
  }, [radius]);

  return <Line points={points} color={color} transparent opacity={opacity} lineWidth={1} />;
};

// Solar-system style skills display: Earth at the core, skills orbiting as planets
export const CyberSkillsConstellation = ({
  skillsList,
  orbits,
  selectedCategory,
  onSelectSkill,
  activeSkill,
  systemRef,
  interactionRef
}) => {
  const earthRef = useRef();
  const earthWireRef = useRef();
  const orbitSpinRefs = useRef([]);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();

    // Earth spins in place
    if (earthRef.current) earthRef.current.rotation.y = time * 0.18;
    if (earthWireRef.current) earthWireRef.current.rotation.y = -time * 0.1;

    // Each orbit revolves at its own speed/direction (solar system motion)
    orbitSpinRefs.current.forEach((group, i) => {
      const orbit = orbits[i];
      if (group && orbit) group.rotation.y = time * orbit.speed;
    });
  });

  const handleNodeClick = (skill, e) => {
    e.stopPropagation();
    // Suppress the click that ends a drag-rotate gesture
    if (interactionRef?.current?.moved) {
      interactionRef.current.moved = false;
      return;
    }
    if (onSelectSkill) {
      onSelectSkill(skill);
    }
  };

  return (
    <group ref={systemRef} position={[0, -0.05, 0]}>
      {/* ── Central Earth ─────────────────────────────────────────── */}
      <group>
        <mesh ref={earthRef}>
          <sphereGeometry args={[0.52, 48, 48]} />
          <meshStandardMaterial
            color="#0b3d91"
            emissive="#2563eb"
            emissiveIntensity={0.4}
            roughness={0.35}
            metalness={0.55}
          />
        </mesh>

        {/* Atmosphere glow shell */}
        <mesh>
          <sphereGeometry args={[0.6, 48, 48]} />
          <meshBasicMaterial
            color="#38bdf8"
            transparent
            opacity={0.14}
            side={THREE.BackSide}
            depthWrite={false}
          />
        </mesh>

        {/* Wireframe exosphere */}
        <mesh ref={earthWireRef}>
          <icosahedronGeometry args={[0.72, 1]} />
          <meshBasicMaterial
            color="#22d3ee"
            wireframe
            transparent
            opacity={0.22}
          />
        </mesh>

        {/* Earth glow light */}
        <pointLight position={[0, 0, 0]} intensity={2.2} color="#38bdf8" distance={9} />
      </group>

      {/* ── Skill Orbits (one ring per category) ────────────────────── */}
      {orbits.map((orbit, orbitIndex) => (
        <group key={orbit.category} rotation={[orbit.tiltX, 0, 0]}>
          {/* Static orbit path */}
          <OrbitRing radius={orbit.radius} />

          {/* Spinning orbit: nodes + spoke connections to Earth */}
          <group ref={(el) => { orbitSpinRefs.current[orbitIndex] = el; }}>
            {orbit.nodes.map(({ skill, pos }) => {
              const isCategoryMatch = selectedCategory === 'All' || skill.category.toLowerCase() === selectedCategory.toLowerCase();
              const isSelected = activeSkill && activeSkill.name === skill.name;

              return (
                <group key={skill.id || skill.name} position={pos}>
                  {/* Spoke line connecting the skill node to Earth */}
                  <Line
                    points={[[0, 0, 0], pos]}
                    color={isCategoryMatch ? (skill.color || '#38bdf8') : '#1e293b'}
                    transparent
                    opacity={isCategoryMatch ? 0.3 : 0.08}
                    lineWidth={1}
                  />

                  {/* 3D Node Sphere */}
                  <mesh>
                    <sphereGeometry args={[0.06, 16, 16]} />
                    <meshStandardMaterial
                      color="#ffffff"
                      emissive={isCategoryMatch ? (skill.color || '#22d3ee') : '#1e293b'}
                      emissiveIntensity={isSelected ? 2.4 : isCategoryMatch ? 1.3 : 0.3}
                      roughness={0.15}
                      metalness={0.8}
                    />
                  </mesh>

                  {/* Outer Halo Ring */}
                  <mesh>
                    <ringGeometry args={[0.078, 0.105, 18]} />
                    <meshBasicMaterial
                      color={isSelected ? '#22d3ee' : (skill.color || '#38bdf8')}
                      transparent
                      opacity={isSelected ? 0.95 : isCategoryMatch ? 0.5 : 0.14}
                      side={THREE.DoubleSide}
                    />
                  </mesh>

                  {/* Glassmorphic Skill Badge (icon only) */}
                  <Html
                    center
                    occlude={false}
                    zIndexRange={[40, 0]}
                    style={{ pointerEvents: 'auto' }}
                  >
                    <div
                      className={`cyber-3d-skill-badge ${isCategoryMatch ? 'active-cat' : 'dimmed-cat'} ${isSelected ? 'selected-node' : ''}`}
                      onClick={(e) => handleNodeClick(skill, e)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          handleNodeClick(skill, e);
                        }
                      }}
                      aria-label={`${skill.name} - ${skill.category}`}
                    >
                      <div className="cyber-3d-bracket tl" />
                      <div className="cyber-3d-bracket tr" />
                      <div className="cyber-3d-bracket bl" />
                      <div className="cyber-3d-bracket br" />

                      <div className="cyber-3d-icon-box">
                        <TechIcon name={skill.name} size={18} />
                      </div>
                    </div>
                  </Html>
                </group>
              );
            })}
          </group>
        </group>
      ))}
    </group>
  );
};

// 3D Stage Content
const SkillsStageContent = ({
  skillsList,
  orbits,
  selectedCategory,
  onSelectSkill,
  activeSkill,
  systemRef,
  interactionRef
}) => {
  const { size } = useThree();

  // Dolly the camera back on narrow stages so the outermost orbit is never clipped.
  const fov = 38;
  const nodeZ = 0.4;
  const halfVFov = THREE.MathUtils.degToRad(fov / 2);
  const aspect = size.width / Math.max(size.height, 1);
  const CONTENT_HALF_W = 4.15;
  const CONTENT_HALF_H = 2.1;
  const visibleHalfH = Math.max(CONTENT_HALF_H, CONTENT_HALF_W / Math.max(aspect, 0.1));
  const cameraZ = nodeZ + visibleHalfH / Math.tan(halfVFov);

  return (
    <>
      <PerspectiveCamera makeDefault position={[0, 0, cameraZ]} fov={fov} />

      <ambientLight intensity={0.7} />
      <directionalLight position={[5, 6, 4]} intensity={0.95} color="#ffffff" />
      <pointLight position={[-4, -3, -2]} intensity={1.4} color="#6366f1" />
      <pointLight position={[4, 2, -2]} intensity={1.5} color="#22d3ee" />
      <pointLight position={[0, -3, 3]} intensity={1.1} color="#a855f7" />

      <group>
        <CyberParticleField count={180} color="#38bdf8" />
        <CyberSkillsConstellation
          skillsList={skillsList}
          orbits={orbits}
          selectedCategory={selectedCategory}
          onSelectSkill={onSelectSkill}
          activeSkill={activeSkill}
          systemRef={systemRef}
          interactionRef={interactionRef}
        />
      </group>
    </>
  );
};

// Dedicated Interactive 3D Skills Stage Component
export const Skills3DScene = ({ skills }) => {
  const shouldRender = useShouldRender3D();
  const skillsList = useMemo(() => buildNormalizedSkills(skills), [skills]);

  const { categories, orbits } = useMemo(
    () => computeSkillOrbits(skillsList),
    [skillsList]
  );

  const filterTabs = useMemo(() => ['All', ...categories], [categories]);

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeSkill, setActiveSkill] = useState(() => skillsList[0] || ALL_3D_SKILLS[0]);
  const [isDragging, setIsDragging] = useState(false);

  // Shared refs: whole-system group (Earth + orbits) + drag interaction state
  const systemRef = useRef(null);
  const interactionRef = useRef({ dragging: false, moved: false, startPX: 0, startPY: 0, startRotX: 0, startRotY: 0 });

  const handleCanvasPointerDown = (e) => {
    interactionRef.current = {
      dragging: true,
      moved: false,
      startPX: e.clientX,
      startPY: e.clientY,
      startRotX: systemRef.current?.rotation.x ?? 0,
      startRotY: systemRef.current?.rotation.y ?? 0
    };
    setIsDragging(true);
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handleCanvasPointerMove = (e) => {
    const state = interactionRef.current;
    if (!state.dragging || !systemRef.current) return;
    const dx = e.clientX - state.startPX;
    const dy = e.clientY - state.startPY;
    if (Math.abs(dx) + Math.abs(dy) > 4) state.moved = true;
    systemRef.current.rotation.y = state.startRotY + dx * 0.012;
    systemRef.current.rotation.x = THREE.MathUtils.clamp(state.startRotX + dy * 0.012, -1.2, 1.2);
  };

  const handleCanvasPointerUp = () => {
    interactionRef.current.dragging = false;
    setIsDragging(false);
  };

  useEffect(() => {
    if (skillsList.length > 0 && !skillsList.some((s) => s.name === activeSkill?.name)) {
      setActiveSkill(skillsList[0]);
    }
  }, [skillsList, activeSkill]);

  const handleCategorySelect = (cat) => {
    setSelectedCategory(cat);
    if (cat === 'All') return;
    const firstSkill = skillsList.find((s) => s.category.toLowerCase() === cat.toLowerCase());
    if (firstSkill) setActiveSkill(firstSkill);
  };

  const handleSelectSkill = (skill) => {
    setActiveSkill(skill);
    if (skill?.category) setSelectedCategory(skill.category);
  };

  return (
    <div className="skills-3d-stage">
      {/* Top HUD Category Filter Bar */}
      <div className="skills-3d-hud-header">
        <div className="skills-3d-category-filters">
          {filterTabs.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => handleCategorySelect(cat)}
              className={`skills-3d-cat-pill ${selectedCategory.toLowerCase() === cat.toLowerCase() ? 'active' : ''}`}
            >
              {cat === 'All' ? `✦ ALL SKILLS (${skillsList.length})` : cat.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {/* 3D Canvas OR Graceful Glassmorphic Fallback Grid */}
      {shouldRender ? (
        <div
          className="skills-3d-canvas-wrapper"
          style={{ cursor: isDragging ? 'grabbing' : 'grab' }}
          onPointerDown={handleCanvasPointerDown}
          onPointerMove={handleCanvasPointerMove}
          onPointerUp={handleCanvasPointerUp}
          onPointerCancel={handleCanvasPointerUp}
        >
          <Canvas
            gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
            dpr={[1, 1.5]}
          >
            <SkillsStageContent
              skillsList={skillsList}
              orbits={orbits}
              selectedCategory={selectedCategory}
              onSelectSkill={handleSelectSkill}
              activeSkill={activeSkill}
              systemRef={systemRef}
              interactionRef={interactionRef}
            />
          </Canvas>
        </div>
      ) : (
        <div className="skills-3d-fallback-grid">
          {skillsList.map((skill) => {
            const isMatch = selectedCategory === 'All' || skill.category.toLowerCase() === selectedCategory.toLowerCase();
            const isSelected = activeSkill?.name === skill.name;
            return (
              <button
                key={skill.id || skill.name}
                type="button"
                onClick={() => setActiveSkill(skill)}
                className={`skills-fallback-chip ${isMatch ? 'active-cat' : 'dimmed-cat'} ${isSelected ? 'selected-node' : ''}`}
              >
                <TechIcon name={skill.name} size={18} />
                <span>{skill.name}</span>
              </button>
            );
          })}
        </div>
      )}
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
        <CyberParticleField count={160} color="#38bdf8" />
      </Canvas>
    </div>
  );
};

export default Skills3DScene;
