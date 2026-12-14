import React, { useEffect, useMemo, useRef, useState } from 'react';

const TECH_STACK = [
  {
    name: 'HTML5',
    category: 'frontend',
    tier: 'support',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg',
  },
  {
    name: 'React.js',
    category: 'frontend',
    tier: 'core',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg',
  },
  {
    name: 'Tailwind CSS',
    category: 'frontend',
    tier: 'mid',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg',
  },
  {
    name: 'TypeScript',
    category: 'frontend',
    tier: 'core',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg',
  },
  {
    name: 'CSS3',
    category: 'frontend',
    tier: 'support',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg',
  },
  {
    name: 'JavaScript',
    category: 'frontend',
    tier: 'mid',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg',
  },
  {
    name: 'Bootstrap',
    category: 'frontend',
    tier: 'support',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/bootstrap/bootstrap-original.svg',
  },
  {
    name: 'Node.js',
    category: 'backend',
    tier: 'core',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg',
  },
  {
    name: 'MongoDB',
    category: 'backend',
    tier: 'mid',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mongodb/mongodb-original.svg',
  },
  {
    name: 'NestJS',
    category: 'backend',
    tier: 'core',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nestjs/nestjs-original.svg',
  },
  {
    name: 'PostgreSQL',
    category: 'backend',
    tier: 'core',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg',
  },
  {
    name: 'Git & GitHub',
    category: 'backend',
    tier: 'support',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg',
  },
];

const FILTERS = [
  { id: 'all', label: 'All Stack' },
  { id: 'frontend', label: 'Frontend & UI' },
  { id: 'backend', label: 'Backend & Data' },
];

const TIER_STYLES = {
  core: {
    ball: 'w-24 h-24 sm:w-28 sm:h-28',
    icon: 'w-11 h-11 sm:w-13 sm:h-13',
  },
  mid: {
    ball: 'w-20 h-20 sm:w-24 sm:h-24',
    icon: 'w-9 h-9 sm:w-11 sm:h-11',
  },
  support: {
    ball: 'w-20 h-20 sm:w-[84px] sm:h-[84px]',
    icon: 'w-9 h-9 sm:w-10 sm:h-10',
  },
};

const CLOUD_OFFSETS = [
  'sm:translate-y-3',
  'sm:-translate-y-2',
  'sm:translate-y-5',
  'sm:-translate-y-1',
  'sm:translate-y-4',
  'sm:-translate-y-3',
];

// Build a subdivided icosahedron (detail = 1 -> 80 triangular facets) once at module load
function normalize([x, y, z]) {
  const len = Math.hypot(x, y, z) || 1;
  return [x / len, y / len, z / len];
}

function createSubdividedIcosahedron() {
  const t = (1 + Math.sqrt(5)) / 2;
  const rawVerts = [
    [-1, t, 0], [1, t, 0], [-1, -t, 0], [1, -t, 0],
    [0, -1, t], [0, 1, t], [0, -1, -t], [0, 1, -t],
    [t, 0, -1], [t, 0, 1], [-t, 0, -1], [-t, 0, 1],
  ].map(normalize);

  const baseFaces = [
    [0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11],
    [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8],
    [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9],
    [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1],
  ];

  const faces = [];
  for (const [ia, ib, ic] of baseFaces) {
    const a = rawVerts[ia];
    const b = rawVerts[ib];
    const c = rawVerts[ic];
    const ab = normalize([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]);
    const bc = normalize([(b[0] + c[0]) / 2, (b[1] + c[1]) / 2, (b[2] + c[2]) / 2]);
    const ca = normalize([(c[0] + a[0]) / 2, (c[1] + a[1]) / 2, (c[2] + a[2]) / 2]);

    faces.push([a, ab, ca], [b, bc, ab], [c, ca, bc], [ab, bc, ca]);
  }
  return faces;
}

const ICOSAHEDRON_FACES = createSubdividedIcosahedron();
const KEY_LIGHT = normalize([-0.52, -0.62, 0.72]);
const RIM_LIGHT = normalize([0.65, 0.68, 0.25]);

function rotatePoint([x, y, z], rx, ry) {
  const cosY = Math.cos(ry);
  const sinY = Math.sin(ry);
  const x1 = x * cosY + z * sinY;
  const z1 = -x * sinY + z * cosY;

  const cosX = Math.cos(rx);
  const sinX = Math.sin(rx);
  const y2 = y * cosX - z1 * sinX;
  const z2 = y * sinX + z1 * cosX;

  return [x1, y2, z2];
}

function shadeFacet(normal) {
  const key = Math.max(0, normal[0] * KEY_LIGHT[0] + normal[1] * KEY_LIGHT[1] + normal[2] * KEY_LIGHT[2]);
  const rim = Math.max(0, normal[0] * RIM_LIGHT[0] + normal[1] * RIM_LIGHT[1] + normal[2] * RIM_LIGHT[2]);

  const brightness = Math.min(1, 0.55 + key * 0.45);
  const r = Math.round(216 + brightness * 39 + rim * 10);
  const g = Math.round(212 + brightness * 43 + rim * 6);
  const b = Math.round(238 + brightness * 17 + rim * 16);

  return `rgb(${Math.min(255, r)}, ${Math.min(255, g)}, ${Math.min(255, b)})`;
}

function TechBall({ tech, index }) {
  const ballRef = useRef(null);
  const baseRx = ((index % 3) - 1) * 0.14;
  const baseRy = ((index % 5) - 2) * 0.16;

  const [tilt, setTilt] = useState({ rx: baseRx, ry: baseRy });

  const facets = useMemo(() => {
    const cx = 60;
    const cy = 60;
    const radius = 52;
    const result = [];

    for (let i = 0; i < ICOSAHEDRON_FACES.length; i++) {
      const [v0, v1, v2] = ICOSAHEDRON_FACES[i];
      const p0 = rotatePoint(v0, tilt.rx, tilt.ry);
      const p1 = rotatePoint(v1, tilt.rx, tilt.ry);
      const p2 = rotatePoint(v2, tilt.rx, tilt.ry);

      const ux = p1[0] - p0[0];
      const uy = p1[1] - p0[1];
      const uz = p1[2] - p0[2];
      const vx = p2[0] - p0[0];
      const vy = p2[1] - p0[1];
      const vz = p2[2] - p0[2];

      const nx = uy * vz - uz * vy;
      const ny = uz * vx - ux * vz;
      const nz = ux * vy - uy * vx;

      if (nz <= 0) continue;

      const normal = normalize([nx, ny, nz]);
      const avgZ = (p0[2] + p1[2] + p2[2]) / 3;
      const points = `${(cx + p0[0] * radius).toFixed(1)},${(cy + p0[1] * radius).toFixed(1)} ${(cx + p1[0] * radius).toFixed(1)},${(cy + p1[1] * radius).toFixed(1)} ${(cx + p2[0] * radius).toFixed(1)},${(cy + p2[1] * radius).toFixed(1)}`;

      result.push({
        id: i,
        points,
        fill: shadeFacet(normal),
        z: avgZ,
      });
    }

    result.sort((a, b) => a.z - b.z);
    return result;
  }, [tilt.rx, tilt.ry]);

  const handlePointerMove = (e) => {
    if (!ballRef.current) return;
    const rect = ballRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    setTilt({
      rx: baseRx - ny * 0.45,
      ry: baseRy + nx * 0.45,
    });
  };

  const handlePointerLeave = () => {
    setTilt({ rx: baseRx, ry: baseRy });
  };

  const logoOffsetX = (tilt.ry - baseRy) * 12;
  const logoOffsetY = -(tilt.rx - baseRx) * 12;

  const tierStyle = TIER_STYLES[tech.tier] || TIER_STYLES.mid;
  const floatClass = index % 2 === 0 ? 'animate-float-slow' : 'animate-float-reverse';
  const cloudOffset = CLOUD_OFFSETS[index % CLOUD_OFFSETS.length];

  return (
    <div
      ref={ballRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`group flex flex-col items-center justify-center gap-3 select-none cursor-pointer ${cloudOffset}`}
    >
      {/* Outer gentle float wrapper */}
      <div
        className={floatClass}
        style={{ animationDelay: `${((index * 0.55) % 3.2).toFixed(2)}s` }}
      >
        {/* Inner springy hover lift wrapper */}
        <div
          className={`relative ${tierStyle.ball} flex items-center justify-center transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] group-hover:-translate-y-2.5 group-hover:scale-110`}
        >
          <svg
            viewBox="0 0 120 120"
            className="w-full h-full"
            aria-hidden="true"
          >
            {facets.map((facet) => (
              <polygon
                key={facet.id}
                points={facet.points}
                fill={facet.fill}
                stroke={facet.fill}
                strokeWidth="0.65"
                strokeLinejoin="round"
              />
            ))}
          </svg>

          <div
            className="pointer-events-none absolute inset-0 flex items-center justify-center transition-transform duration-150 ease-out"
            style={{
              transform: `translate3d(${logoOffsetX.toFixed(1)}px, ${logoOffsetY.toFixed(1)}px, 0)`,
            }}
          >
            <img
              src={tech.logo}
              alt={tech.name}
              loading="lazy"
              className={`${tierStyle.icon} object-contain transition-transform duration-300 group-hover:scale-105`}
            />
          </div>
        </div>
      </div>

      <span className="text-xs sm:text-sm font-semibold font-heading text-slate-700 group-hover:text-[#7c3aed] transition-colors duration-200">
        {tech.name}
      </span>
    </div>
  );
}

export default function Expertise() {
  const [activeFilter, setActiveFilter] = useState('all');
  const [indicatorStyle, setIndicatorStyle] = useState({ left: 0, width: 0, ready: false });
  const [isStretching, setIsStretching] = useState(false);
  const filterBtnRefs = useRef({});

  useEffect(() => {
    const updateIndicator = () => {
      const btn = filterBtnRefs.current[activeFilter];
      if (!btn) return;
      setIndicatorStyle({
        left: btn.offsetLeft,
        width: btn.offsetWidth,
        ready: true,
      });
    };

    updateIndicator();
    window.addEventListener('resize', updateIndicator);
    return () => window.removeEventListener('resize', updateIndicator);
  }, [activeFilter]);

  const handleFilterChange = (id) => {
    if (id === activeFilter) return;
    setIsStretching(true);
    setActiveFilter(id);
    setTimeout(() => setIsStretching(false), 180);
  };

  const visibleTech = useMemo(() => {
    if (activeFilter === 'all') return TECH_STACK;
    return TECH_STACK.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  return (
    <section
      id="expertise"
      className="relative py-20 sm:py-28 overflow-hidden bg-gradient-to-b from-[#faf9ff] via-white to-[#faf9ff] w-full border-t border-slate-100"
    >
      {/* Crisp Two-Tone Layered Corner Shapes */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <svg
          viewBox="0 0 240 240"
          className="absolute -top-2 -right-2 w-48 h-48 sm:w-64 sm:h-64"
          fill="none"
        >
          <path d="M240,0 L240,210 C150,200 70,130 50,0 Z" fill="#ede9fe" fillOpacity="0.8" />
          <path d="M240,65 L240,240 C195,215 175,135 240,65 Z" fill="#ddd6fe" fillOpacity="0.75" />
        </svg>

        <svg
          viewBox="0 0 240 240"
          className="absolute -bottom-2 -left-2 w-48 h-48 sm:w-64 sm:h-64"
          fill="none"
        >
          <path d="M0,240 L0,30 C90,40 170,110 190,240 Z" fill="#ede9fe" fillOpacity="0.8" />
          <path d="M0,175 L0,0 C45,25 65,105 0,175 Z" fill="#ddd6fe" fillOpacity="0.75" />
        </svg>

        <div className="hidden md:block absolute top-24 left-[18%] w-2.5 h-2.5 rounded-full bg-[#7c3aed]" />
        <div className="hidden md:block absolute top-24 right-[18%] w-2.5 h-2.5 rounded-full bg-[#7c3aed]" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header (centered) */}
        <div className="max-w-3xl mb-10 text-center mx-auto">
          <div className="inline-block mb-4">
            <span className="text-base sm:text-lg font-bold font-heading text-[#090e1a] tracking-tight">
              Our Technology Ecosystem
            </span>
            <span className="block h-[2.5px] w-24 bg-[#8B5CF6] rounded-full mt-1.5 mx-auto" />
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold font-heading text-[#090e1a] tracking-tight leading-[1.18]">
            Driven By Innovation.{' '}
            <span className="block mt-1 text-[#8B5CF6]">
              Powered By Technology.
            </span>
          </h2>
        </div>

        {/* Liquid / Jelly Category Filter Switcher */}
        <div className="flex justify-center mb-12">
          <div className="relative inline-flex items-center gap-1 rounded-full bg-white p-1.5 border border-violet-100 shadow-sm">
            {/* Sliding Jelly Pill */}
            <span
              aria-hidden="true"
              style={{
                transform: `translateX(${indicatorStyle.left}px) ${
                  isStretching ? 'scaleX(1.12) scaleY(0.88)' : 'scaleX(1) scaleY(1)'
                }`,
                width: `${indicatorStyle.width}px`,
                opacity: indicatorStyle.ready ? 1 : 0,
              }}
              className="pointer-events-none absolute left-0 top-1.5 bottom-1.5 z-0 rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#7c3aed] shadow-[0_6px_18px_-4px_rgba(139,92,246,0.5)] transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)]"
            />

            {FILTERS.map((filter) => {
              const isSelected = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  ref={(el) => {
                    filterBtnRefs.current[filter.id] = el;
                  }}
                  type="button"
                  onClick={() => handleFilterChange(filter.id)}
                  className={`relative z-10 rounded-full px-4 sm:px-5 py-2 text-xs sm:text-sm font-semibold transition-colors duration-300 cursor-pointer ${
                    isSelected
                      ? 'text-white'
                      : 'text-slate-600 hover:text-[#7c3aed]'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Mobile (< sm): Horizontal Left-to-Right Scrolling 3D Tech Balls */}
        <div className="sm:hidden space-y-4 -mx-4">
          {(activeFilter === 'all'
            ? [
                { items: visibleTech.slice(0, 6), dir: 'animate-marquee-right' },
                { items: visibleTech.slice(6), dir: 'animate-marquee-left' },
              ]
            : [{ items: visibleTech, dir: 'animate-marquee-right' }]
          ).map((row, rIdx) => {
            const track = [...row.items, ...row.items];
            return (
              <div
                key={`mob-row-${rIdx}`}
                className="relative w-full overflow-hidden py-3 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"
              >
                <div className={`flex w-max ${row.dir}`}>
                  {[0, 1].map((half) => (
                    <div key={half} className="flex shrink-0 items-center gap-7 pr-7">
                      {track.map((tech, idx) => (
                        <TechBall key={`mob-${rIdx}-${half}-${tech.name}-${idx}`} tech={tech} index={idx} />
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Desktop / Tablet (sm+): Depth-Layered Floating 3D Cloud */}
        <div className="hidden sm:flex max-w-5xl mx-auto flex-wrap items-center justify-center gap-x-12 gap-y-16 pb-8">
          {visibleTech.map((tech, index) => (
            <TechBall key={tech.name} tech={tech} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
