import React from 'react';
import { PetCategory } from '../types/stepverse';

export const AvatarBadge: React.FC<{ avatarId: string; size?: number }> = ({ avatarId, size = 44 }) => {
  const palette: Record<string, { bg: string; face: string; badge: string }> = {
    astronaut: { bg: '#E0E7FF', face: '#4F46E5', badge: '🚀' },
    botanist: { bg: '#D1FAE5', face: '#059669', badge: '🌿' },
    stargazer: { bg: '#FCE7F3', face: '#DB2777', badge: '✨' },
    adventurer: { bg: '#DBEAFE', face: '#2563EB', badge: '🧭' },
    ranger: { bg: '#FEF3C7', face: '#D97706', badge: '🏔️' },
  };
  const cfg = palette[avatarId] ?? palette.astronaut;
  return (
    <div style={{ width: size, height: size, backgroundColor: cfg.bg }} className="relative inline-flex shrink-0 items-center justify-center rounded-2xl border border-white/70 shadow-sm">
      <svg width={size * 0.65} height={size * 0.65} viewBox="0 0 36 36" fill="none">
        <circle cx="18" cy="14" r="7" fill={cfg.face} fillOpacity="0.85" />
        <path d="M7 31C7 24.9 11.9 21 18 21C24.1 21 29 24.9 29 31" fill={cfg.face} fillOpacity="0.65" />
      </svg>
      <span className="absolute -bottom-1 -right-1 text-xs leading-none">{cfg.badge}</span>
    </div>
  );
};

export const PetSprite: React.FC<{ category: PetCategory; stage: 1 | 2 | 3; size?: number; animated?: boolean }> = ({
  category, stage, size = 96, animated = true,
}) => {
  const colors: Record<PetCategory, { main: string; cheek: string; accent: string }> = {
    cat: { main: '#DDD6FE', cheek: '#F9A8D4', accent: '#7C3AED' },
    dog: { main: '#FDE68A', cheek: '#FCA5A5', accent: '#D97706' },
    panda: { main: '#F8FAFC', cheek: '#F9A8D4', accent: '#1E293B' },
    dragon: { main: '#A7F3D0', cheek: '#FBBF24', accent: '#059669' },
    bird: { main: '#BAE6FD', cheek: '#FDA4AF', accent: '#0284C7' },
    fantasy: { main: '#FBCFE8', cheek: '#C4B5FD', accent: '#BE185D' },
  };
  const c = colors[category];
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" className={animated ? 'animate-pet-bounce' : ''} aria-label={`${category} companion`}>
      {stage >= 2 && <circle cx="50" cy="54" r="38" fill={c.main} fillOpacity="0.28" />}
      {stage === 3 && <path d="M50 8L53 16L61 18L53 20L50 28L47 20L39 18L47 16L50 8Z" fill="#FBBF24" />}
      {category === 'cat' || category === 'fantasy' ? (
        <>
          <polygon points="24,42 32,18 44,34" fill={c.main} stroke={c.accent} strokeWidth="2.5" strokeLinejoin="round" />
          <polygon points="76,42 68,18 56,34" fill={c.main} stroke={c.accent} strokeWidth="2.5" strokeLinejoin="round" />
        </>
      ) : category === 'dragon' ? (
        <>
          <path d="M30 34L22 14L38 28Z" fill="#FDE68A" stroke={c.accent} strokeWidth="2" />
          <path d="M70 34L78 14L62 28Z" fill="#FDE68A" stroke={c.accent} strokeWidth="2" />
        </>
      ) : category === 'bird' ? (
        <>
          <ellipse cx="22" cy="56" rx="10" ry="16" transform="rotate(20 22 56)" fill={c.accent} fillOpacity="0.35" />
          <ellipse cx="78" cy="56" rx="10" ry="16" transform="rotate(-20 78 56)" fill={c.accent} fillOpacity="0.35" />
        </>
      ) : (
        <>
          <circle cx="28" cy="28" r="10" fill={category === 'panda' ? c.accent : c.main} stroke={c.accent} strokeWidth="2.5" />
          <circle cx="72" cy="28" r="10" fill={category === 'panda' ? c.accent : c.main} stroke={c.accent} strokeWidth="2.5" />
        </>
      )}
      <ellipse cx="50" cy="56" rx="28" ry="26" fill={c.main} stroke={c.accent} strokeWidth="2.5" />
      {category === 'panda' && (
        <>
          <ellipse cx="39" cy="51" rx="6" ry="7" fill={c.accent} />
          <ellipse cx="61" cy="51" rx="6" ry="7" fill={c.accent} />
        </>
      )}
      <circle cx="39" cy="51" r="3.2" fill={category === 'panda' ? '#FFFFFF' : '#1E293B'} />
      <circle cx="61" cy="51" r="3.2" fill={category === 'panda' ? '#FFFFFF' : '#1E293B'} />
      <circle cx="31" cy="59" r="4" fill={c.cheek} fillOpacity="0.8" />
      <circle cx="69" cy="59" r="4" fill={c.cheek} fillOpacity="0.8" />
      {category === 'bird' ? (
        <polygon points="46,56 54,56 50,62" fill="#F59E0B" />
      ) : (
        <path d="M44 60C46 64 54 64 56 60" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
      )}
      <ellipse cx="38" cy="82" rx="7" ry="4" fill={c.accent} fillOpacity="0.7" />
      <ellipse cx="62" cy="82" rx="7" ry="4" fill={c.accent} fillOpacity="0.7" />
    </svg>
  );
};

export const DestinationArt: React.FC<{ id: string; accent: string }> = ({ id, accent }) => (
  <svg viewBox="0 0 240 110" className="h-28 w-full rounded-2xl" fill="none">
    <rect width="240" height="110" rx="16" fill={accent} fillOpacity="0.16" />
    <circle cx="195" cy="28" r="14" fill={accent} fillOpacity="0.45" />
    <path d="M0 86 Q60 66 120 82 T240 78 L240 110 L0 110 Z" fill={accent} fillOpacity="0.32" />
    {id === 'india' && (
      <g fill="#FFFFFF" fillOpacity="0.9">
        <path d="M90 86 V60 H150 V86 Z" />
        <path d="M104 60 C104 42 136 42 136 60 Z" />
        <rect x="82" y="48" width="6" height="38" rx="2" />
        <rect x="152" y="48" width="6" height="38" rx="2" />
      </g>
    )}
    {id === 'japan' && (
      <g stroke="#E11D48" strokeWidth="5" strokeLinecap="round">
        <line x1="92" y1="38" x2="148" y2="38" />
        <line x1="98" y1="50" x2="142" y2="50" />
        <line x1="104" y1="38" x2="104" y2="86" />
        <line x1="136" y1="38" x2="136" y2="86" />
      </g>
    )}
    {id === 'paris' && <path d="M120 20 L102 86 H112 L116 68 H124 L128 86 H138 L120 20 Z" fill="#6366F1" fillOpacity="0.75" />}
    {id === 'switzerland' && (
      <>
        <polygon points="50,86 95,30 140,86" fill="#94A3B8" fillOpacity="0.65" />
        <polygon points="105,86 150,24 195,86" fill="#64748B" fillOpacity="0.75" />
        <polygon points="135,44 150,24 165,44 150,39" fill="#FFFFFF" />
      </>
    )}
    {id === 'italy' && (
      <g fill="#F59E0B" fillOpacity="0.75">
        <path d="M70 84 C95 92 145 92 170 84 L162 76 H78 Z" />
        <rect x="112" y="44" width="16" height="32" rx="4" fill="#FFFFFF" />
      </g>
    )}
    {id === 'australia' && (
      <g fill="#FFFFFF" fillOpacity="0.9">
        <path d="M84 82 C88 52 110 42 116 82 Z" />
        <path d="M112 82 C118 46 142 40 146 82 Z" />
        <path d="M142 82 C146 58 164 56 168 82 Z" />
      </g>
    )}
    {id === 'egypt' && (
      <g fill="#F59E0B" fillOpacity="0.75">
        <polygon points="62,86 104,34 146,86" />
        <polygon points="122,86 156,46 190,86" fillOpacity="0.55" />
      </g>
    )}
  </svg>
);

export const ConfettiOverlay: React.FC<{ active: boolean }> = ({ active }) => {
  if (!active) return null;
  const dots = Array.from({ length: 24 }, (_, i) => ({
    id: i, left: `${(i * 19) % 96 + 2}%`, delay: `${(i % 6) * 0.12}s`, color: ['#A7D8FF', '#CBB8FF', '#9BE8D8', '#FFB5D0', '#FBBF24'][i % 5],
  }));
  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden" aria-hidden="true">
      {dots.map((d) => (
        <span key={d.id} style={{ left: d.left, top: '-12px', backgroundColor: d.color, animationDelay: d.delay }} className="absolute h-3 w-3 animate-bounce rounded-full opacity-90 shadow-sm" />
      ))}
    </div>
  );
};