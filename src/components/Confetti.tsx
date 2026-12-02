import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';

const COLORS = ['#f9a8c9', '#f472b6', '#fbcfe8', '#fde68a', '#fff1f2', '#e879a6', '#f5d0a9', '#ffffff'];

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  rot: number;
  vr: number;
  size: number;
  color: string;
  shape: 0 | 1 | 2; // ribbon, dot, heart
  wobble: number;
  wobbleSpeed: number;
  gravity: number;
  respawn: boolean;
}

export interface ConfettiHandle {
  burst: () => void;
}

const pick = <T,>(arr: readonly T[]): T => arr[Math.floor(Math.random() * arr.length)];

function drawHeart(ctx: CanvasRenderingContext2D, s: number) {
  ctx.beginPath();
  ctx.moveTo(0, s * 0.3);
  ctx.bezierCurveTo(-s * 0.9, -s * 0.3, -s * 0.4, -s * 0.9, 0, -s * 0.4);
  ctx.bezierCurveTo(s * 0.4, -s * 0.9, s * 0.9, -s * 0.3, 0, s * 0.3);
  ctx.fill();
}

/** Lightweight canvas confetti in pinks & champagne, gently falling forever, with an on-demand burst. */
export const Confetti = forwardRef<ConfettiHandle>(function Confetti(_, ref) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particles = useRef<Particle[]>([]);
  const size = useRef({ w: 0, h: 0 });

  const make = (overrides: Partial<Particle>): Particle => ({
    x: Math.random() * size.current.w,
    y: -20 - Math.random() * size.current.h,
    vx: (Math.random() - 0.5) * 0.8,
    vy: 1 + Math.random() * 1.8,
    rot: Math.random() * Math.PI * 2,
    vr: (Math.random() - 0.5) * 0.15,
    size: 6 + Math.random() * 8,
    color: pick(COLORS),
    shape: pick([0, 0, 1, 2] as const),
    wobble: Math.random() * Math.PI * 2,
    wobbleSpeed: 0.03 + Math.random() * 0.05,
    gravity: 0.01,
    respawn: true,
    ...overrides,
  });

  useImperativeHandle(ref, () => ({
    burst() {
      const { w, h } = size.current;
      for (let i = 0; i < 140; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 4 + Math.random() * 9;
        particles.current.push(
          make({
            x: w / 2,
            y: h * 0.45,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed - 4,
            gravity: 0.22,
            respawn: false,
          }),
        );
      }
    },
  }));

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      size.current = { w: window.innerWidth, h: window.innerHeight };
      canvas.width = size.current.w * dpr;
      canvas.height = size.current.h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const base = reduced ? 0 : size.current.w < 640 ? 45 : 90;
    particles.current = Array.from({ length: base }, () => make({}));

    let raf = 0;
    const tick = () => {
      const { w, h } = size.current;
      ctx.clearRect(0, 0, w, h);
      const list = particles.current;
      for (let i = list.length - 1; i >= 0; i--) {
        const p = list[i];
        p.wobble += p.wobbleSpeed;
        p.vy = Math.min(p.vy + p.gravity, p.respawn ? 3.2 : 9);
        if (!p.respawn) p.vx *= 0.985;
        p.x += p.vx + Math.sin(p.wobble) * 0.6;
        p.y += p.vy;
        p.rot += p.vr;

        if (p.y > h + 30) {
          if (p.respawn) Object.assign(p, make({ y: -20 }));
          else list.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = 0.9;
        if (p.shape === 0) {
          ctx.scale(Math.cos(p.wobble), 1);
          ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
        } else if (p.shape === 1) {
          ctx.beginPath();
          ctx.arc(0, 0, p.size / 3, 0, Math.PI * 2);
          ctx.fill();
        } else {
          drawHeart(ctx, p.size * 0.9);
        }
        ctx.restore();
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="pointer-events-none fixed inset-0 z-10 h-full w-full" aria-hidden="true" />;
});
