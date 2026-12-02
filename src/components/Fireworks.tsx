import { useEffect, useRef } from 'react';

const COLORS = ['#ff4d8d', '#f472b6', '#ec4899', '#ff8fb8', '#e8a33d', '#f5c26b', '#d6336c', '#ff6fa5'];

interface Rocket {
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
}

interface Spark {
  x: number;
  y: number;
  px: number;
  py: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  color: string;
  size: number;
  heart: boolean;
}

const pick = <T,>(arr: readonly T[]): T => arr[Math.floor(Math.random() * arr.length)];

function drawHeart(ctx: CanvasRenderingContext2D, x: number, y: number, s: number) {
  ctx.beginPath();
  ctx.moveTo(x, y + s * 0.3);
  ctx.bezierCurveTo(x - s, y - s * 0.3, x - s * 0.45, y - s, x, y - s * 0.45);
  ctx.bezierCurveTo(x + s * 0.45, y - s, x + s, y - s * 0.3, x, y + s * 0.3);
  ctx.fill();
}

/**
 * Full-screen fireworks that run continuously. About half of the bursts
 * explode into the shape of a heart, and some sparks are little hearts.
 */
export function Fireworks() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let w = 0;
    let h = 0;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const small = w < 640;
    const rockets: Rocket[] = [];
    const sparks: Spark[] = [];

    const launch = () => {
      rockets.push({
        x: w * (0.12 + Math.random() * 0.76),
        y: h + 10,
        vx: (Math.random() - 0.5) * 1.2,
        vy: -(Math.sqrt(h) * (0.42 + Math.random() * 0.12)),
        color: pick(COLORS),
      });
    };

    const addSpark = (x: number, y: number, vx: number, vy: number, color: string, heart: boolean) => {
      const maxLife = 55 + Math.random() * 35;
      sparks.push({ x, y, px: x, py: y, vx, vy, life: maxLife, maxLife, color, size: heart ? 5 + Math.random() * 3 : 1.8 + Math.random() * 1.4, heart });
    };

    const explode = (r: Rocket) => {
      const scale = small ? 0.7 : 1;
      if (Math.random() < 0.55) {
        // heart-shaped burst
        const n = small ? 46 : 70;
        const size = (0.2 + Math.random() * 0.08) * scale;
        for (let i = 0; i < n; i++) {
          const t = (i / n) * Math.PI * 2;
          const hx = 16 * Math.sin(t) ** 3;
          const hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
          addSpark(r.x, r.y, hx * size, hy * size, r.color, i % 7 === 0);
        }
      } else {
        // round burst sprinkled with tiny hearts
        const n = small ? 40 : 64;
        const second = pick(COLORS);
        for (let i = 0; i < n; i++) {
          const a = Math.random() * Math.PI * 2;
          const sp = (1.5 + Math.random() * 3.5) * scale * 1.3;
          addSpark(r.x, r.y, Math.cos(a) * sp, Math.sin(a) * sp, i % 2 ? r.color : second, i % 6 === 0);
        }
      }
    };

    let raf = 0;
    let nextLaunch = 0;
    const tick = (time: number) => {
      if (time >= nextLaunch) {
        launch();
        if (Math.random() < 0.3) launch();
        nextLaunch = time + (small ? 1100 : 750) + Math.random() * 900;
      }

      ctx.clearRect(0, 0, w, h);
      ctx.lineCap = 'round';

      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        const px = r.x;
        const py = r.y;
        r.x += r.vx;
        r.y += r.vy;
        r.vy += 0.12;
        ctx.strokeStyle = r.color;
        ctx.globalAlpha = 0.9;
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(px, py + 6);
        ctx.lineTo(r.x, r.y);
        ctx.stroke();
        if (r.vy >= -1.2) {
          explode(r);
          rockets.splice(i, 1);
        }
      }

      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.px = s.x;
        s.py = s.y;
        s.vx *= 0.975;
        s.vy = s.vy * 0.975 + 0.045;
        s.x += s.vx;
        s.y += s.vy;
        s.life -= 1;
        if (s.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        const alpha = Math.min(1, (s.life / s.maxLife) * 1.4);
        ctx.globalAlpha = alpha;
        ctx.fillStyle = s.color;
        ctx.strokeStyle = s.color;
        if (s.heart) {
          drawHeart(ctx, s.x, s.y, s.size);
        } else {
          ctx.lineWidth = s.size;
          ctx.beginPath();
          ctx.moveTo(s.px, s.py);
          ctx.lineTo(s.x, s.y);
          ctx.stroke();
        }
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="pointer-events-none fixed inset-0 z-[5] h-full w-full" aria-hidden="true" />;
}
