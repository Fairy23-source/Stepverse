import React from 'react';

interface LogoProps {
  size?: number;
  showWordmark?: boolean;
}

export const StepverseLogo: React.FC<LogoProps> = ({ size = 56, showWordmark = false }) => (
  <div className="inline-flex items-center gap-3">
    <svg width={size} height={size} viewBox="0 0 80 80" fill="none" aria-label="STEPVERSE Logo">
      <defs>
        <linearGradient id="svPlanet" x1="12" y1="12" x2="68" y2="68" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#A7D8FF" />
          <stop offset="50%" stopColor="#CBB8FF" />
          <stop offset="100%" stopColor="#9BE8D8" />
        </linearGradient>
        <linearGradient id="svOrbit" x1="6" y1="54" x2="74" y2="26" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFB5D0" />
          <stop offset="100%" stopColor="#818CF8" />
        </linearGradient>
      </defs>
      <circle cx="40" cy="40" r="24" fill="url(#svPlanet)" />
      <path d="M27 30C31 25 39 27 40 32C41 36 35 39 30 37C26 35 25 33 27 30Z" fill="#FFFFFF" fillOpacity="0.45" />
      <path d="M44 43C49 41 55 44 54 50C53 54 46 55 43 51C41 48 41 45 44 43Z" fill="#FFFFFF" fillOpacity="0.4" />
      <ellipse cx="40" cy="42" rx="34" ry="12" transform="rotate(-18 40 42)" stroke="url(#svOrbit)" strokeWidth="3.5" strokeLinecap="round" strokeDasharray="6 4" />
      <g fill="#1E293B" fillOpacity="0.88">
        <ellipse cx="34" cy="37" rx="3.2" ry="5.2" transform="rotate(-14 34 37)" />
        <circle cx="35.3" cy="44" r="2.1" />
        <ellipse cx="45" cy="42" rx="3.2" ry="5.2" transform="rotate(10 45 42)" />
        <circle cx="44" cy="49" r="2.1" />
      </g>
      <path d="M62 12L64.2 17.8L70 20L64.2 22.2L62 28L59.8 22.2L54 20L59.8 17.8L62 12Z" fill="#F472B6" />
    </svg>
    {showWordmark && (
      <span className="font-display text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
        STEP<span className="text-indigo-500 dark:text-indigo-300">VERSE</span>
      </span>
    )}
  </div>
);