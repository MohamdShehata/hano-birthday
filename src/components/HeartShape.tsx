import type { CSSProperties } from 'react';

export const HEART_PATH =
  'M12 21.2s-7.6-4.7-9.7-9.5C.8 8.1 3 4.4 6.7 4.4c2.1 0 3.5 1.1 4.4 2.5h1.8c.9-1.4 2.3-2.5 4.4-2.5 3.7 0 5.9 3.7 4.4 7.3-2.1 4.8-9.7 9.5-9.7 9.5z';

interface HeartShapeProps {
  className?: string;
  style?: CSSProperties;
}

export function HeartShape({ className = '', style }: HeartShapeProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} style={style} aria-hidden="true">
      <path d={HEART_PATH} fill="currentColor" />
    </svg>
  );
}
