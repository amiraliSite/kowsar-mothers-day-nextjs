'use client';

import { useEffect, useRef } from 'react';
import type { ThemeMode } from '@/data/i18n';

interface LuminousBackdropProps {
  theme: ThemeMode;
}

interface Mote {
  x: number;
  y: number;
  r: number;
  vx: number;
  vy: number;
  alpha: number;
  phase: number;
}

export default function LuminousBackdrop({ theme }: LuminousBackdropProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let rafId = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const count = width < 640 ? 22 : 38;
    const motes: Mote[] = Array.from({ length: count }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 1.2 + (idx % 3) * 0.9,
      vx: (Math.random() - 0.5) * 0.18,
      vy: -0.14 - Math.random() * 0.25,
      alpha: 0.25 + Math.random() * 0.5,
      phase: Math.random() * Math.PI * 2,
    }));

    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height);
      const isDark = theme === 'dark';

      for (const m of motes) {
        if (!prefersReduced) {
          m.x += m.vx + Math.sin(time * 0.0006 + m.phase) * 0.12;
          m.y += m.vy;
          if (m.y < -20) {
            m.y = height + 16;
            m.x = Math.random() * width;
          }
          if (m.x < -20) m.x = width + 16;
          if (m.x > width + 20) m.x = -16;
        }

        const pulse = 0.65 + 0.35 * Math.sin(time * 0.002 + m.phase);
        const radius = m.r * (isDark ? 3.8 : 3.2);
        const grad = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, radius * 2.4);

        if (isDark) {
          grad.addColorStop(0, `rgba(253, 232, 178, ${m.alpha * pulse})`);
          grad.addColorStop(0.45, `rgba(230, 190, 116, ${m.alpha * 0.35 * pulse})`);
          grad.addColorStop(1, 'rgba(230, 190, 116, 0)');
        } else {
          grad.addColorStop(0, `rgba(182, 131, 44, ${m.alpha * 0.65 * pulse})`);
          grad.addColorStop(0.5, `rgba(218, 173, 92, ${m.alpha * 0.2 * pulse})`);
          grad.addColorStop(1, 'rgba(182, 131, 44, 0)');
        }

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(m.x, m.y, radius * 2.4, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!prefersReduced) {
        rafId = requestAnimationFrame(draw);
      }
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [theme]);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
      {/* Upper Celestial Light Aura */}
      <div
        className="absolute -top-48 left-1/2 h-[540px] w-[820px] -translate-x-1/2 rounded-full blur-3xl transition-opacity duration-500"
        style={{
          background:
            theme === 'dark'
              ? 'radial-gradient(circle, rgba(230,190,116,0.16) 0%, rgba(25,95,72,0.14) 48%, transparent 72%)'
              : 'radial-gradient(circle, rgba(218,165,72,0.22) 0%, rgba(246,232,198,0.45) 52%, transparent 74%)',
        }}
      />

      {/* Lower Secondary Emerald Illumination */}
      <div
        className="absolute bottom-[-220px] right-[-120px] h-[480px] w-[480px] rounded-full blur-3xl"
        style={{
          background:
            theme === 'dark'
              ? 'radial-gradient(circle, rgba(28,110,84,0.18) 0%, transparent 70%)'
              : 'radial-gradient(circle, rgba(182,131,44,0.12) 0%, transparent 70%)',
        }}
      />

      {/* Canvas Golden Light Motes */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
