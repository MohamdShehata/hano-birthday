import { useId } from 'react';

interface BowShapesProps {
  animated?: boolean;
}

/** The bow artwork as an SVG <g>, viewBox 0 0 120 96. Reusable inside other SVGs. */
export function BowShapes({ animated = true }: BowShapesProps) {
  const uid = useId().replace(/:/g, '');
  const loop = `${uid}-loop`;
  const tail = `${uid}-tail`;
  const knot = `${uid}-knot`;

  const loopShapes = (
    <>
      <path d="M60 40 C 46 16, 12 6, 7 27 C 3 46, 38 54, 60 40 Z" fill={`url(#${loop})`} />
      <path d="M60 40 C 44 29, 25 24, 17 31 C 27 35, 45 39, 60 40 Z" fill="#c95479" opacity="0.28" />
      <path d="M17 21 C 26 14, 39 16, 48 25" stroke="#fff" strokeOpacity="0.6" strokeWidth="2.2" strokeLinecap="round" fill="none" />
    </>
  );

  const tailShape = (
    <path d="M56 44 C 50 58, 42 72, 29 91 L 40 86 L 46 95 C 53 77, 59 61, 63 46 Z" fill={`url(#${tail})`} />
  );

  return (
    <g>
      <defs>
        <linearGradient id={loop} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffd8e3" />
          <stop offset="0.55" stopColor="#f6a3bb" />
          <stop offset="1" stopColor="#e47f9e" />
        </linearGradient>
        <linearGradient id={tail} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f3a0b8" />
          <stop offset="1" stopColor="#d6688c" />
        </linearGradient>
        <radialGradient id={knot} cx="0.4" cy="0.35" r="0.75">
          <stop offset="0" stopColor="#ffe6ee" />
          <stop offset="1" stopColor="#e3829f" />
        </radialGradient>
      </defs>
      <g className={animated ? 'bow-sway' : undefined} style={{ transformOrigin: '60px 40px' }}>
        <g className={animated ? 'bow-tail' : undefined} style={{ transformOrigin: '60px 44px' }}>
          {tailShape}
          <g transform="translate(120 0) scale(-1 1)">{tailShape}</g>
        </g>
        <g className={animated ? 'bow-loop-left' : undefined} style={{ transformOrigin: '60px 40px' }}>
          {loopShapes}
        </g>
        <g className={animated ? 'bow-loop-right' : undefined} style={{ transformOrigin: '60px 40px' }}>
          <g transform="translate(120 0) scale(-1 1)">{loopShapes}</g>
        </g>
        <ellipse cx="60" cy="41" rx="9.5" ry="10.5" fill={`url(#${knot})`} />
        <path d="M55 36 C 57 33, 62 33, 64 35" stroke="#fff" strokeOpacity="0.7" strokeWidth="1.8" strokeLinecap="round" fill="none" />
      </g>
    </g>
  );
}

interface BowProps {
  className?: string;
  animated?: boolean;
}

export function Bow({ className = '', animated = true }: BowProps) {
  return (
    <svg viewBox="0 0 120 96" className={className} aria-hidden="true" style={{ overflow: 'visible' }}>
      <BowShapes animated={animated} />
    </svg>
  );
}

/** Tiny bow that sits next to Hano's name. */
export function MiniBow({ className = '' }: { className?: string }) {
  return <Bow className={`inline-block h-[0.7em] w-[0.9em] align-[0.05em] ${className}`} />;
}
