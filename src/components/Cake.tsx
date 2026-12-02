import { useId } from 'react';
import { BowShapes } from './Bow';
import { HEART_PATH } from './HeartShape';

const CANDLES = [84, 107, 130];

export function Cake({ className = '' }: { className?: string }) {
  const uid = useId().replace(/:/g, '');
  const ids = {
    bottom: `${uid}-b`,
    top: `${uid}-t`,
    flame: `${uid}-f`,
    glow: `${uid}-g`,
    candle: `${uid}-c`,
  };

  return (
    <svg viewBox="0 0 220 220" className={className} aria-hidden="true" style={{ overflow: 'visible' }}>
      <defs>
        <linearGradient id={ids.bottom} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffd9e4" />
          <stop offset="1" stopColor="#f3a2bb" />
        </linearGradient>
        <linearGradient id={ids.top} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffe9f0" />
          <stop offset="1" stopColor="#f8bccd" />
        </linearGradient>
        <linearGradient id={ids.candle} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" />
          <stop offset="1" stopColor="#fde4ec" />
        </linearGradient>
        <radialGradient id={ids.flame} cx="0.5" cy="0.7" r="0.6">
          <stop offset="0" stopColor="#fffbe6" />
          <stop offset="0.45" stopColor="#ffd56b" />
          <stop offset="1" stopColor="#ff9f6b" />
        </radialGradient>
        <radialGradient id={ids.glow}>
          <stop offset="0" stopColor="#ffe8a3" stopOpacity="0.9" />
          <stop offset="1" stopColor="#ffe8a3" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* plate */}
      <ellipse cx="110" cy="198" rx="94" ry="12" fill="#ecd5b8" />
      <ellipse cx="110" cy="194" rx="88" ry="9" fill="#fbf3ea" />

      {/* bottom tier */}
      <rect x="32" y="128" width="156" height="66" rx="14" fill={`url(#${ids.bottom})`} />
      <path
        d="M32 142 Q32 128 46 128 H174 Q188 128 188 142 V147 Q182 157 176 147 Q168 161 160 147 Q152 155 144 147 Q134 163 126 147 Q118 155 110 147 Q100 161 92 147 Q84 155 76 147 Q66 159 58 147 Q50 153 44 147 Q38 154 32 147 Z"
        fill="#fff8fa"
      />
      {Array.from({ length: 12 }, (_, i) => (
        <circle key={i} cx={44 + i * 12} cy="185" r="2.8" fill="#fff" opacity="0.95" />
      ))}
      <svg x="91" y="156" width="38" height="30" viewBox="0 0 120 96" style={{ overflow: 'visible' }}>
        <BowShapes animated={false} />
      </svg>

      {/* top tier */}
      <rect x="58" y="84" width="104" height="48" rx="12" fill={`url(#${ids.top})`} />
      <path
        d="M58 96 Q58 84 70 84 H150 Q162 84 162 96 V100 Q156 110 150 100 Q142 112 134 100 Q126 108 118 100 Q110 114 102 100 Q94 108 86 100 Q78 112 70 100 Q64 106 58 100 Z"
        fill="#fff8fa"
      />
      {[76, 110, 144].map((x) => (
        <path key={x} d={HEART_PATH} transform={`translate(${x - 6} 112) scale(0.5)`} fill="#ec7a9c" opacity="0.85" />
      ))}

      {/* candles */}
      {CANDLES.map((x, i) => (
        <g key={x}>
          <rect x={x - 3.5} y="50" width="7" height="36" rx="2.5" fill={`url(#${ids.candle})`} />
          {[56, 66, 76].map((y) => (
            <rect key={y} x={x - 3.5} y={y} width="7" height="3" fill="#f69bb5" opacity="0.85" />
          ))}
          <line x1={x} y1="50" x2={x} y2="45" stroke="#7a4a3a" strokeWidth="1.4" strokeLinecap="round" />
          <circle cx={x} cy="36" r="17" fill={`url(#${ids.glow})`} className="flame-glow" style={{ animationDelay: `${i * 0.3}s` }} />
          <path
            className="flame"
            style={{ animationDelay: `${i * 0.25}s` }}
            d={`M${x} 26 C ${x + 6} 34, ${x + 6} 41, ${x} 45 C ${x - 6} 41, ${x - 6} 34, ${x} 26 Z`}
            fill={`url(#${ids.flame})`}
          />
        </g>
      ))}
    </svg>
  );
}
