import React, { useEffect, useRef } from 'react';

interface BadgeItem {
  name: string;
  text: string;
  color: string;
  ink: string;
  x: number;
  y: number;
  size: number;
  rotation: number;
  layer: 'back' | 'front';
  response: number;
}

const DEFAULT_BADGES: BadgeItem[] = [
  {
    name: 'Drop 04',
    text: 'DROP 04\nLIVE\nNOW',
    color: '#FF4D2A',
    ink: '#0C0C0F',
    x: 11,
    y: 34,
    size: 11,
    rotation: -12,
    layer: 'front',
    response: 1.2,
  },
  {
    name: 'Clean Lab',
    text: '98%\nBIO\nORIGIN',
    color: '#A7D7B8',
    ink: '#12261B',
    x: 31,
    y: 24,
    size: 9.5,
    rotation: 10,
    layer: 'front',
    response: 1.15,
  },
  {
    name: 'Hardware',
    text: 'CNC\n6063\nALLOY',
    color: '#2563EB',
    ink: '#FFFFFF',
    x: 68,
    y: 22,
    size: 10,
    rotation: -8,
    layer: 'back',
    response: 1.3,
  },
  {
    name: 'Promo',
    text: 'USE\nKOVA10\n-10%',
    color: '#FFCA67',
    ink: '#4B2806',
    x: 88,
    y: 44,
    size: 10.5,
    rotation: 14,
    layer: 'front',
    response: 1.1,
  },
  {
    name: 'New Gen',
    text: 'MADE\nFOR\nNOW',
    color: '#F6ABF1',
    ink: '#4A0B3B',
    x: 49,
    y: 82,
    size: 9,
    rotation: -6,
    layer: 'front',
    response: 1.25,
  },
];

// Scalloped starburst flower SVG path (matching Framer NudgeFooter)
const FLOWER_PATH =
  Array.from({ length: 144 }, (_, i) => {
    const a = (i / 144) * Math.PI * 2;
    const r = 43 + 6 * Math.cos(a * 10);
    return `${i ? 'L' : 'M'}${(50 + r * Math.cos(a)).toFixed(2)},${(50 + r * Math.sin(a)).toFixed(2)}`;
  }).join(' ') + ' Z';

const clamp = (n: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, n));

interface NudgeFooterProps {
  wordmark?: string;
}

export const NudgeFooter: React.FC<NudgeFooterProps> = ({ wordmark = 'KOVA' }) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const badgeRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const host = rootRef.current;
    if (!host) return;

    const bodies = DEFAULT_BADGES.map(() => ({ x: 0, y: 0, r: 0, vx: 0, vy: 0, vr: 0 }));
    let pointer: { x: number; y: number } | null = null;
    let raf = 0;
    let last = 0;
    let disposed = false;

    const radius = 210;
    const distance = 125;
    const stiffness = 115;
    const damping = 15;
    const twist = 18;

    const paint = (i: number) => {
      const node = badgeRefs.current[i];
      if (!node) return;
      const b = bodies[i];
      node.style.transform = `translate(-50%, -50%) translate3d(${b.x.toFixed(2)}px, ${b.y.toFixed(2)}px, 0) rotate(${DEFAULT_BADGES[i].rotation + b.r}deg)`;
    };

    const tick = (now: number) => {
      raf = 0;
      if (disposed) return;
      const dt = last ? clamp((now - last) / 1000, 1 / 240, 1 / 30) : 1 / 60;
      last = now;

      const width = host.clientWidth;
      const height = host.clientHeight;
      const scale = clamp(width / 1200, 0.45, 1.4);
      let moving = false;

      bodies.forEach((b, i) => {
        const item = DEFAULT_BADGES[i];
        let tx = 0;
        let ty = 0;
        let tr = 0;

        if (pointer) {
          const x = (width * item.x) / 100;
          const y = (height * item.y) / 100;
          let dx = x - pointer.x;
          let dy = y - pointer.y;
          const len = Math.hypot(dx, dy);
          const range = Math.max(1, radius * scale);
          if (len < range) {
            if (len < 0.1) {
              dx = Math.cos(i * 2.4);
              dy = Math.sin(i * 2.4);
            }
            const div = len < 0.1 ? 1 : len;
            const force = Math.pow(1 - len / range, 1.35) * distance * scale * item.response;
            tx = (dx / div) * force;
            ty = (dy / div) * force;
            tr = clamp((tx - ty * 0.25) / Math.max(1, distance * scale), -1, 1) * twist;
          }
        }

        const friction = Math.exp(-damping * dt);
        b.vx = (b.vx + (tx - b.x) * stiffness * dt) * friction;
        b.vy = (b.vy + (ty - b.y) * stiffness * dt) * friction;
        b.vr = (b.vr + (tr - b.r) * stiffness * dt) * friction;
        b.x += b.vx * dt;
        b.y += b.vy * dt;
        b.r += b.vr * dt;

        if (
          Math.abs(tx - b.x) +
            Math.abs(ty - b.y) +
            Math.abs(tr - b.r) +
            Math.abs(b.vx) +
            Math.abs(b.vy) +
            Math.abs(b.vr) >
          0.08
        ) {
          moving = true;
        } else {
          b.x = tx;
          b.y = ty;
          b.r = tr;
          b.vx = b.vy = b.vr = 0;
        }
        paint(i);
      });

      if (moving) raf = requestAnimationFrame(tick);
      else last = 0;
    };

    const wake = () => {
      if (!raf) {
        last = 0;
        raf = requestAnimationFrame(tick);
      }
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return;
      const rect = host.getBoundingClientRect();
      pointer = { x: e.clientX - rect.left, y: e.clientY - rect.top };
      wake();
    };

    const onLeave = () => {
      pointer = null;
      wake();
    };

    host.addEventListener('pointermove', onMove);
    host.addEventListener('pointerleave', onLeave);

    return () => {
      disposed = true;
      cancelAnimationFrame(raf);
      host.removeEventListener('pointermove', onMove);
      host.removeEventListener('pointerleave', onLeave);
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className="relative mx-auto mt-10 flex h-[220px] w-full max-w-[1440px] select-none items-center justify-center overflow-hidden sm:h-[300px] lg:h-[360px]"
    >
      {/* Massive Wordmark */}
      <span
        aria-hidden="true"
        className="font-display pointer-events-none relative z-[1] text-[24vw] font-extrabold leading-[0.82] tracking-[-0.06em] lg:text-[23rem]"
        style={{ color: 'var(--ink)' }}
      >
        {wordmark}
      </span>

      {/* Cursor-Repelled Floating Badges */}
      {DEFAULT_BADGES.map((item, i) => (
        <div
          key={item.name}
          ref={(el) => {
            badgeRefs.current[i] = el;
          }}
          aria-hidden="true"
          className="pointer-events-none absolute aspect-square drop-shadow-md"
          style={{
            left: `${item.x}%`,
            top: `${item.y}%`,
            width: `clamp(68px, ${item.size}vw, 138px)`,
            zIndex: item.layer === 'back' ? 0 : 2,
            transform: `translate(-50%, -50%) rotate(${item.rotation}deg)`,
          }}
        >
          <svg viewBox="0 0 100 100" className="block h-full w-full">
            <path d={FLOWER_PATH} fill={item.color} />
          </svg>
          <div
            className="font-mono-label absolute inset-[16%] flex items-center justify-center whitespace-pre-line text-center text-[9px] font-extrabold leading-[1.06] tracking-tight sm:text-[11px]"
            style={{ color: item.ink }}
          >
            {item.text}
          </div>
        </div>
      ))}
    </div>
  );
};
