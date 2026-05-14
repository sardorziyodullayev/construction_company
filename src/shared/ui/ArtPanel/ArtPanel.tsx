import { useMemo } from 'react';
import s from './ArtPanel.module.scss';

type Variant = 'tower' | 'skyline' | 'court' | 'penthouse' | 'plan' | 'aerial' | 'lobby';

interface Props {
  variant?: Variant;
  seed?: number;
  className?: string;
  ratio?: number;
  rounded?: boolean;
  showOverlay?: boolean;
}

function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 0xffffffff;
  };
}

/**
 * Procedural premium architecture art — generates SVG buildings, skylines,
 * floor plans and aerial views without external assets. Deterministic by seed.
 */
export function ArtPanel({
  variant = 'tower',
  seed = 7,
  className,
  ratio,
  rounded = true,
  showOverlay = true,
}: Props) {
  const id = useMemo(() => `art-${variant}-${seed}-${Math.random().toString(36).slice(2, 7)}`, [variant, seed]);

  const svg = useMemo(() => {
    const r = rng(seed * 9301 + 49297);
    switch (variant) {
      case 'tower':
        return renderTower(id, r);
      case 'skyline':
        return renderSkyline(id, r);
      case 'court':
        return renderCourt(id, r);
      case 'penthouse':
        return renderPenthouse(id, r);
      case 'plan':
        return renderPlan(id, r);
      case 'aerial':
        return renderAerial(id, r);
      case 'lobby':
        return renderLobby(id, r);
    }
  }, [variant, seed, id]);

  const style: React.CSSProperties = ratio ? { aspectRatio: String(ratio) } : {};

  return (
    <div
      className={`${s.panel} ${className ?? ''}`}
      style={{ ...style, borderRadius: rounded ? 'inherit' : 0 }}
    >
      {svg}
      {showOverlay && <div className={s.overlay} />}
      <div className={s.shimmer} />
    </div>
  );
}

// ------------ Renderers --------------

function renderTower(id: string, r: () => number) {
  const floors = 14 + Math.floor(r() * 8);
  const w = 800; const h = 1000;
  const cx = w / 2;
  const baseW = 280 + r() * 80;
  const topW = baseW * (0.55 + r() * 0.15);
  const baseY = 940; const topY = 80;
  const towerH = baseY - topY;

  // Side facade rectangles representing windows
  const windowRows = [];
  for (let i = 0; i < floors; i++) {
    const t = i / (floors - 1);
    const widthAtT = baseW + (topW - baseW) * t;
    const y = baseY - (towerH / floors) * (i + 1);
    const cellW = widthAtT / 8;
    for (let j = 0; j < 8; j++) {
      const x = cx - widthAtT / 2 + j * cellW + 2;
      windowRows.push(
        <rect key={`${i}-${j}`} x={x} y={y + 6} width={cellW - 4} height={(towerH / floors) - 12} fill={`url(#${id}-glass)`} opacity={0.86} />
      );
    }
  }

  return (
    <svg className={s.svg} viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#1a1a18" />
          <stop offset="0.5" stopColor="#0e0e0d" />
          <stop offset="1" stopColor="#050505" />
        </linearGradient>
        <linearGradient id={`${id}-tower`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#2a2a26" />
          <stop offset="0.5" stopColor="#3a3a34" />
          <stop offset="1" stopColor="#1a1a18" />
        </linearGradient>
        <linearGradient id={`${id}-glass`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#d4a85a" stopOpacity="0.45" />
          <stop offset="1" stopColor="#7c5a1f" stopOpacity="0.15" />
        </linearGradient>
        <radialGradient id={`${id}-glow`} cx="0.5" cy="0.1" r="0.7">
          <stop offset="0" stopColor="#d4a85a" stopOpacity="0.25" />
          <stop offset="1" stopColor="transparent" />
        </radialGradient>
      </defs>

      <rect width={w} height={h} fill={`url(#${id}-sky)`} />
      <rect width={w} height={h} fill={`url(#${id}-glow)`} />

      {/* Background buildings */}
      <g opacity="0.4">
        <rect x="40" y="600" width="120" height="340" fill="#1d1d1b" />
        <rect x="660" y="650" width="100" height="290" fill="#1a1a18" />
        <rect x="180" y="700" width="60" height="240" fill="#171715" />
      </g>

      {/* Tower silhouette */}
      <polygon
        points={`${cx - baseW/2},${baseY} ${cx + baseW/2},${baseY} ${cx + topW/2},${topY} ${cx - topW/2},${topY}`}
        fill={`url(#${id}-tower)`}
      />
      {windowRows}

      {/* Spire */}
      <line x1={cx} y1={topY} x2={cx} y2={topY - 60} stroke="#d4a85a" strokeWidth="2" opacity="0.7" />
      <circle cx={cx} cy={topY - 60} r="3" fill="#d4a85a" />

      {/* Ground */}
      <rect x="0" y={baseY} width={w} height={h - baseY} fill="#050505" />
      <line x1="0" y1={baseY} x2={w} y2={baseY} stroke="#d4a85a" strokeWidth="0.5" opacity="0.3" />
    </svg>
  );
}

function renderSkyline(id: string, r: () => number) {
  const w = 1200; const h = 700;
  const buildings = [];
  let x = 0;
  while (x < w) {
    const bw = 40 + r() * 90;
    const bh = 200 + r() * 380;
    const shade = 14 + Math.floor(r() * 24);
    buildings.push(
      <g key={x}>
        <rect x={x} y={h - bh} width={bw} height={bh} fill={`rgb(${shade},${shade},${shade - 2})`} />
        {Array.from({ length: Math.floor(bh / 22) }).map((_, i) => (
          Array.from({ length: Math.max(2, Math.floor(bw / 14)) }).map((__, j) => (
            r() > 0.45 ? (
              <rect
                key={`${i}-${j}`}
                x={x + 4 + j * 14}
                y={h - bh + 8 + i * 22}
                width="8"
                height="12"
                fill="#d4a85a"
                opacity={0.15 + r() * 0.5}
              />
            ) : null
          ))
        ))}
      </g>
    );
    x += bw + 4;
  }

  return (
    <svg className={s.svg} viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#191512" />
          <stop offset="0.5" stopColor="#0e0c0a" />
          <stop offset="1" stopColor="#050404" />
        </linearGradient>
        <radialGradient id={`${id}-sun`} cx="0.75" cy="0.25" r="0.4">
          <stop offset="0" stopColor="#d4a85a" stopOpacity="0.45" />
          <stop offset="1" stopColor="transparent" />
        </radialGradient>
      </defs>
      <rect width={w} height={h} fill={`url(#${id}-sky)`} />
      <rect width={w} height={h} fill={`url(#${id}-sun)`} />
      <circle cx={w * 0.78} cy={h * 0.25} r="42" fill="#d4a85a" opacity="0.5" />
      {buildings}
    </svg>
  );
}

function renderCourt(id: string, r: () => number) {
  const w = 1000; const h = 700;
  return (
    <svg className={s.svg} viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#1c1a17" />
          <stop offset="1" stopColor="#0a0908" />
        </linearGradient>
        <linearGradient id={`${id}-pool`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#1f3a4c" />
          <stop offset="1" stopColor="#0c1820" />
        </linearGradient>
      </defs>
      <rect width={w} height={h} fill={`url(#${id}-sky)`} />
      {/* Building walls forming courtyard */}
      <rect x="0" y="0" width="180" height={h} fill="#1c1a17" />
      <rect x={w - 180} y="0" width="180" height={h} fill="#1c1a17" />
      <rect x="0" y="0" width={w} height="120" fill="#171614" />
      {/* Rows of warm windows */}
      {Array.from({ length: 8 }).map((_, i) => (
        <g key={i}>
          {Array.from({ length: 4 }).map((__, j) => (
            <rect key={j} x={20 + j * 36} y={140 + i * 60} width="22" height="34" fill="#d4a85a" opacity={0.3 + r() * 0.4} />
          ))}
          {Array.from({ length: 4 }).map((__, j) => (
            <rect key={j + 'r'} x={w - 158 + j * 36} y={140 + i * 60} width="22" height="34" fill="#d4a85a" opacity={0.3 + r() * 0.4} />
          ))}
        </g>
      ))}
      {/* Pool */}
      <rect x="240" y="380" width="520" height="200" rx="10" fill={`url(#${id}-pool)`} />
      <rect x="240" y="380" width="520" height="6" fill="#d4a85a" opacity="0.25" />
      {/* Reflections */}
      {Array.from({ length: 14 }).map((_, i) => (
        <line key={i} x1={260 + i * 36} y1={420 + r() * 140} x2={300 + i * 36} y2={420 + r() * 140} stroke="#d4a85a" strokeWidth="0.5" opacity="0.2" />
      ))}
      {/* Ground */}
      <rect x="0" y="580" width={w} height={h - 580} fill="#0c0b0a" />
    </svg>
  );
}

function renderPenthouse(id: string, r: () => number) {
  const w = 1200; const h = 700;
  return (
    <svg className={s.svg} viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id={`${id}-room`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#2a221a" />
          <stop offset="1" stopColor="#0a0807" />
        </linearGradient>
        <linearGradient id={`${id}-window`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#3a2c1c" />
          <stop offset="0.5" stopColor="#7c5a1f" />
          <stop offset="1" stopColor="#0a0805" />
        </linearGradient>
      </defs>
      <rect width={w} height={h} fill={`url(#${id}-room)`} />
      {/* Floor perspective */}
      <polygon points={`0,${h} ${w},${h} ${w * 0.78},${h * 0.62} ${w * 0.22},${h * 0.62}`} fill="#1a1411" />
      {/* Window wall */}
      <rect x="120" y="80" width={w - 240} height={h * 0.5} fill={`url(#${id}-window)`} />
      {/* Window mullions */}
      {Array.from({ length: 5 }).map((_, i) => (
        <line key={i} x1={120 + ((w - 240) / 5) * i} y1="80" x2={120 + ((w - 240) / 5) * i} y2={80 + h * 0.5} stroke="#1a1411" strokeWidth="6" />
      ))}
      <line x1="120" y1={80 + (h * 0.5) / 2} x2={w - 120} y2={80 + (h * 0.5) / 2} stroke="#1a1411" strokeWidth="3" />
      {/* City lights through window */}
      {Array.from({ length: 60 }).map((_, i) => (
        <circle key={i} cx={140 + r() * (w - 280)} cy={100 + r() * (h * 0.45)} r={r() * 1.6 + 0.4} fill="#d4a85a" opacity={0.6 + r() * 0.4} />
      ))}
      {/* Furniture silhouette */}
      <rect x={w * 0.34} y={h * 0.66} width={w * 0.32} height="38" rx="4" fill="#0a0806" />
      <rect x={w * 0.36} y={h * 0.7} width={w * 0.28} height="14" rx="3" fill="#161310" />
    </svg>
  );
}

function renderPlan(id: string, _r: () => number) {
  const w = 800; const h = 600;
  return (
    <svg className={s.svg} viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="xMidYMid meet">
      <defs>
        <pattern id={`${id}-grid`} width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#d4a85a" strokeWidth="0.3" opacity="0.18" />
        </pattern>
      </defs>
      <rect width={w} height={h} fill="#0c0b0a" />
      <rect width={w} height={h} fill={`url(#${id}-grid)`} />
      {/* Outer walls */}
      <rect x="60" y="60" width={w - 120} height={h - 120} fill="none" stroke="#d4a85a" strokeWidth="3" />
      {/* Inner walls */}
      <line x1={w * 0.52} y1="60" x2={w * 0.52} y2={h - 60} stroke="#d4a85a" strokeWidth="2" />
      <line x1={w * 0.52} y1={h * 0.52} x2={w - 60} y2={h * 0.52} stroke="#d4a85a" strokeWidth="2" />
      <line x1="60" y1={h * 0.62} x2={w * 0.52} y2={h * 0.62} stroke="#d4a85a" strokeWidth="2" />
      {/* Doors (gaps) */}
      <line x1={w * 0.3} y1="60" x2={w * 0.36} y2="60" stroke="#0c0b0a" strokeWidth="4" />
      <line x1={w * 0.52} y1={h * 0.3} x2={w * 0.52} y2={h * 0.36} stroke="#0c0b0a" strokeWidth="4" />
      {/* Labels */}
      <g fontFamily="JetBrains Mono, monospace" fontSize="11" fill="#d4a85a" opacity="0.85">
        <text x={w * 0.26} y={h * 0.32}>LIVING · 38m²</text>
        <text x={w * 0.26} y={h * 0.78}>BEDROOM · 22m²</text>
        <text x={w * 0.7} y={h * 0.3}>KITCHEN · 18m²</text>
        <text x={w * 0.7} y={h * 0.74}>BATH · 9m²</text>
        <text x={w * 0.71} y={h * 0.84} opacity="0.5">DRESSING</text>
      </g>
      {/* Furniture */}
      <rect x={w * 0.18} y={h * 0.38} width="120" height="50" fill="none" stroke="#d4a85a" strokeWidth="1" opacity="0.5" />
      <circle cx={w * 0.78} cy={h * 0.18} r="14" fill="none" stroke="#d4a85a" strokeWidth="1" opacity="0.4" />
      <rect x={w * 0.7} y={h * 0.6} width="40" height="40" fill="none" stroke="#d4a85a" strokeWidth="1" opacity="0.4" />
    </svg>
  );
}

function renderAerial(id: string, r: () => number) {
  const w = 1200; const h = 800;
  return (
    <svg className={s.svg} viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id={`${id}-bg`} x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="#1a1815" />
          <stop offset="1" stopColor="#070605" />
        </linearGradient>
      </defs>
      <rect width={w} height={h} fill={`url(#${id}-bg)`} />
      {/* Roads */}
      <path d={`M0,${h * 0.2} L${w},${h * 0.6}`} stroke="#1f1c19" strokeWidth="36" />
      <path d={`M${w * 0.2},0 L${w * 0.6},${h}`} stroke="#1f1c19" strokeWidth="28" />
      <path d={`M0,${h * 0.2} L${w},${h * 0.6}`} stroke="#d4a85a" strokeWidth="0.4" opacity="0.6" strokeDasharray="6 8" />
      {/* Building blocks */}
      {Array.from({ length: 22 }).map((_, i) => {
        const bx = r() * w; const by = r() * h;
        const bw = 40 + r() * 90; const bh = 40 + r() * 90;
        return (
          <g key={i}>
            <rect x={bx} y={by} width={bw} height={bh} fill="#2a2520" stroke="#d4a85a" strokeWidth="0.4" opacity="0.85" />
            <rect x={bx + 4} y={by + 4} width={bw - 8} height={bh - 8} fill="none" stroke="#d4a85a" strokeWidth="0.3" opacity="0.4" />
          </g>
        );
      })}
      {/* Highlight central project */}
      <rect x={w * 0.42} y={h * 0.42} width="160" height="110" fill="#d4a85a" opacity="0.6" />
      <rect x={w * 0.42 - 6} y={h * 0.42 - 6} width="172" height="122" fill="none" stroke="#d4a85a" strokeWidth="1.5" />
      {/* Trees as dots */}
      {Array.from({ length: 80 }).map((_, i) => (
        <circle key={i} cx={r() * w} cy={r() * h} r={r() * 2 + 1} fill="#3b4a30" opacity="0.7" />
      ))}
    </svg>
  );
}

function renderLobby(id: string, r: () => number) {
  const w = 1200; const h = 700;
  return (
    <svg className={s.svg} viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id={`${id}-wall`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#241c14" />
          <stop offset="1" stopColor="#0a0805" />
        </linearGradient>
        <linearGradient id={`${id}-floor`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#1a1411" />
          <stop offset="1" stopColor="#040303" />
        </linearGradient>
      </defs>
      <rect width={w} height={h} fill={`url(#${id}-wall)`} />
      {/* Perspective floor */}
      <polygon points={`0,${h} ${w},${h} ${w * 0.7},${h * 0.55} ${w * 0.3},${h * 0.55}`} fill={`url(#${id}-floor)`} />
      {/* Floor shimmer reflections */}
      {Array.from({ length: 6 }).map((_, i) => (
        <line key={i} x1={w * 0.35 + i * 40} y1={h * 0.6} x2={w * 0.2 + i * 80} y2={h - 20} stroke="#d4a85a" strokeWidth="0.5" opacity="0.2" />
      ))}
      {/* Columns */}
      {[0.2, 0.42, 0.58, 0.8].map((p, i) => (
        <rect key={i} x={w * p - 16} y={h * 0.18} width="32" height={h * 0.42} fill="#1c1612" />
      ))}
      {/* Chandelier */}
      <line x1={w / 2} y1={h * 0.05} x2={w / 2} y2={h * 0.18} stroke="#d4a85a" strokeWidth="1" opacity="0.6" />
      {Array.from({ length: 24 }).map((_, i) => {
        const angle = (i / 24) * Math.PI * 2;
        const cx = w / 2 + Math.cos(angle) * 80;
        const cy = h * 0.22 + Math.sin(angle) * 30;
        return <circle key={i} cx={cx} cy={cy} r={2 + r() * 1.5} fill="#d4a85a" opacity={0.6 + r() * 0.4} />;
      })}
      {/* Ambient highlights */}
      <ellipse cx={w / 2} cy={h * 0.85} rx={w * 0.4} ry="40" fill="#d4a85a" opacity="0.08" />
    </svg>
  );
}
