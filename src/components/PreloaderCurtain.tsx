'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Dictionary, Lang } from '@/data/i18n';

interface PreloaderCurtainProps {
  dict: Dictionary;
  lang: Lang;
  onComplete: () => void;
}

export default function PreloaderCurtain({
  dict,
  lang,
  onComplete,
}: PreloaderCurtainProps) {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const start = performance.now();
    const duration = 2100;
    let frameId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, (elapsed / duration) * 100);
      setProgress(pct);
      if (pct < 100) {
        frameId = requestAnimationFrame(tick);
      } else {
        setVisible(false);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, []);

  const handleDismiss = () => {
    setVisible(false);
  };

  return (
    <AnimatePresence onExitComplete={onComplete}>
      {visible && (
        <motion.div
          key="kowsar-preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden bg-[#050B09] text-[#F6F1E7] px-6"
          aria-label="Luminous intro preloader"
        >
          {/* Ambient golden & emerald illumination blooms */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'radial-gradient(circle at 50% 42%, rgba(230,190,116,0.20) 0%, rgba(22,82,63,0.22) 34%, rgba(5,11,9,0.98) 72%)',
            }}
          />

          {/* Diagonal light rays */}
          <div
            className="pointer-events-none absolute -top-24 h-[520px] w-[520px] rounded-full opacity-35 blur-3xl animate-halo-breathe"
            style={{
              background:
                'conic-gradient(from 0deg, transparent 0deg, rgba(230,190,116,0.35) 35deg, transparent 80deg, rgba(45,140,108,0.25) 160deg, transparent 220deg, rgba(230,190,116,0.3) 300deg, transparent 360deg)',
            }}
          />

          {/* Rotating 8-pointed Rub-el-Hizb Geometric Luminous Star */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative mb-8 flex items-center justify-center"
          >
            <svg
              viewBox="0 0 180 180"
              className="h-36 w-36 sm:h-44 sm:w-44 drop-shadow-[0_0_26px_rgba(230,190,116,0.45)]"
            >
              <g className="origin-center animate-slow-spin">
                <rect
                  x="38"
                  y="38"
                  width="104"
                  height="104"
                  rx="6"
                  fill="none"
                  stroke="#E6BE74"
                  strokeWidth="1.5"
                  strokeOpacity="0.85"
                />
                <rect
                  x="38"
                  y="38"
                  width="104"
                  height="104"
                  rx="6"
                  transform="rotate(45 90 90)"
                  fill="none"
                  stroke="#E6BE74"
                  strokeWidth="1.5"
                  strokeOpacity="0.85"
                />
                <circle
                  cx="90"
                  cy="90"
                  r="68"
                  fill="none"
                  stroke="#E6BE74"
                  strokeWidth="0.9"
                  strokeDasharray="4 6"
                  strokeOpacity="0.55"
                />
              </g>
              <circle
                cx="90"
                cy="90"
                r="26"
                fill="rgba(230,190,116,0.12)"
                stroke="#E6BE74"
                strokeWidth="1.2"
              />
              <circle cx="90" cy="90" r="6" fill="#FBE6B2" />
            </svg>
          </motion.div>

          {/* Sacred Calligraphy & Celebration Title */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.65 }}
            className="relative z-10 text-center max-w-lg"
          >
            <p
              className={`text-2xl sm:text-4xl font-bold tracking-wide text-[#FBE6B2] drop-shadow-[0_0_22px_rgba(230,190,116,0.42)] ${
                lang === 'en' ? 'font-editorial-en' : ''
              }`}
            >
              {dict.preloaderCalligraphy}
            </p>
            <p className="mt-3 text-sm sm:text-base text-[#D7CDB8] font-medium">
              {dict.preloaderTitle}
            </p>
            <p className="mt-5 font-mono-tech text-[11px] uppercase tracking-[0.26em] text-[#E6BE74]/85">
              {dict.preloaderBy}
            </p>
          </motion.div>

          {/* Golden Light Progress Track */}
          <div className="relative z-10 mt-8 w-56 sm:w-64">
            <div className="h-[2px] w-full overflow-hidden rounded-full bg-white/15">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#B88635] via-[#FFF0C4] to-[#E6BE74] shadow-[0_0_12px_rgba(230,190,116,0.8)] transition-[width] duration-75"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <button
            type="button"
            onClick={handleDismiss}
            className="relative z-10 mt-7 rounded-full border border-[#E6BE74]/35 bg-[#0D1A15]/75 px-5 py-2 text-xs font-medium text-[#E6BE74] transition hover:border-[#E6BE74] hover:bg-[#E6BE74]/15 cursor-pointer"
          >
            {dict.skipPreloader}
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
