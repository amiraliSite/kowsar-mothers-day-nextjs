'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Copy, Download, Sparkles } from 'lucide-react';
import type { Dictionary, Lang } from '@/data/i18n';

interface GreetingCardStudioProps {
  dict: Dictionary;
  lang: Lang;
  externalCard?: { headline: string; body: string; nonce: number } | null;
}

type FrameStyle = 'emerald' | 'alabaster' | 'lantern' | 'rose';

function wrapCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.split(' ');
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);
  return lines;
}

export default function GreetingCardStudio({
  dict,
  lang,
  externalCard,
}: GreetingCardStudioProps) {
  const studio = dict.studioSection;
  const isRtl = lang === 'fa';

  const [motherName, setMotherName] = useState(
    lang === 'fa' ? 'مادر مهربانم' : 'Dearest Mother'
  );
  const [senderName, setSenderName] = useState('AMIR KING');
  const [presetId, setPresetId] = useState(studio.presets[0].id);
  const [headlineText, setHeadlineText] = useState(studio.presets[0].headline);
  const [bodyText, setBodyText] = useState(studio.presets[0].body);
  const [frameStyle, setFrameStyle] = useState<FrameStyle>('emerald');
  const [downloaded, setDownloaded] = useState(false);
  const [copied, setCopied] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, mx: 50, my: 50 });

  // Sync defaults when switching FA/EN
  useEffect(() => {
    const matched =
      studio.presets.find((p) => p.id === presetId) ?? studio.presets[0];
    setHeadlineText(matched.headline);
    setBodyText(matched.body);
    setMotherName(lang === 'fa' ? 'مادر مهربانم' : 'Dearest Mother');
  }, [lang, presetId, studio.presets]);

  // Apply text when user selects a verse from any 3D Flip Card
  useEffect(() => {
    if (externalCard) {
      setHeadlineText(externalCard.headline);
      setBodyText(externalCard.body);
    }
  }, [externalCard]);

  const frameColors: Record<
    FrameStyle,
    {
      bg: string;
      border: string;
      accent: string;
      text: string;
      sub: string;
      canvasStart: string;
      canvasEnd: string;
      canvasAccent: string;
      canvasText: string;
    }
  > = {
    emerald: {
      bg: 'bg-gradient-to-br from-[#0A1F18] via-[#07130F] to-[#112A20]',
      border: 'border-[#E6BE74]/45',
      accent: 'text-[#FBE6B2]',
      text: 'text-[#F6F1E7]',
      sub: 'text-[#D7CDB8]',
      canvasStart: '#0A2119',
      canvasEnd: '#050D0A',
      canvasAccent: '#E6BE74',
      canvasText: '#F6F1E7',
    },
    alabaster: {
      bg: 'bg-gradient-to-br from-[#FFFDF8] via-[#F7EFE0] to-[#EFE2CA]',
      border: 'border-[#B6832C]/45',
      accent: 'text-[#8F6116]',
      text: 'text-[#12271E]',
      sub: 'text-[#4C5F55]',
      canvasStart: '#FFFDF8',
      canvasEnd: '#EFE2CA',
      canvasAccent: '#9A6B1C',
      canvasText: '#12271E',
    },
    lantern: {
      bg: 'bg-gradient-to-br from-[#23150B] via-[#130C07] to-[#2B190C]',
      border: 'border-[#F4C97A]/50',
      accent: 'text-[#FFE2A4]',
      text: 'text-[#FFF7E8]',
      sub: 'text-[#E3CFA9]',
      canvasStart: '#29170B',
      canvasEnd: '#100905',
      canvasAccent: '#F4C97A',
      canvasText: '#FFF7E8',
    },
    rose: {
      bg: 'bg-gradient-to-br from-[#2B1018] via-[#18090E] to-[#341420]',
      border: 'border-[#F3C6AE]/50',
      accent: 'text-[#FAD6BF]',
      text: 'text-[#FFF6F2]',
      sub: 'text-[#E7C9BE]',
      canvasStart: '#2E1119',
      canvasEnd: '#14070B',
      canvasAccent: '#F3C6AE',
      canvasText: '#FFF6F2',
    },
  };

  const palette = frameColors[frameStyle];

  const handleSelectPreset = (id: string) => {
    setPresetId(id);
    const chosen = studio.presets.find((p) => p.id === id);
    if (chosen) {
      setHeadlineText(chosen.headline);
      setBodyText(chosen.body);
    }
  };

  const handleCardMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - y) * 8,
      ry: (x - 0.5) * 8,
      mx: Math.round(x * 100),
      my: Math.round(y * 100),
    });
  };

  const resetTilt = () => setTilt({ rx: 0, ry: 0, mx: 50, my: 50 });

  const handleDownloadPng = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 1200;
    canvas.height = 800;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const grad = ctx.createLinearGradient(0, 0, 1200, 800);
    grad.addColorStop(0, palette.canvasStart);
    grad.addColorStop(1, palette.canvasEnd);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 1200, 800);

    const halo = ctx.createRadialGradient(600, 200, 20, 600, 220, 480);
    halo.addColorStop(0, 'rgba(230, 190, 116, 0.24)');
    halo.addColorStop(1, 'rgba(230, 190, 116, 0)');
    ctx.fillStyle = halo;
    ctx.fillRect(0, 0, 1200, 800);

    ctx.strokeStyle = palette.canvasAccent;
    ctx.lineWidth = 3;
    ctx.strokeRect(38, 38, 1124, 724);
    ctx.lineWidth = 1;
    ctx.strokeRect(54, 54, 1092, 692);

    // Corner diamonds
    const corners: [number, number][] = [
      [54, 54],
      [1146, 54],
      [54, 746],
      [1146, 746],
    ];
    ctx.fillStyle = palette.canvasAccent;
    for (const [cx, cy] of corners) {
      ctx.beginPath();
      ctx.arc(cx, cy, 6, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.direction = isRtl ? 'rtl' : 'ltr';
    ctx.textAlign = 'center';

    ctx.fillStyle = palette.canvasAccent;
    ctx.font = '600 22px Vazirmatn, Outfit, sans-serif';
    ctx.fillText(studio.cardSeal, 600, 130);

    ctx.fillStyle = palette.canvasText;
    ctx.font = '800 54px Vazirmatn, Cormorant Garamond, serif';
    ctx.fillText(motherName || studio.motherPlaceholder, 600, 235);

    ctx.fillStyle = palette.canvasAccent;
    ctx.font = '700 30px Vazirmatn, Outfit, sans-serif';
    ctx.fillText(headlineText, 600, 320);

    ctx.fillStyle = palette.canvasText;
    ctx.font = '400 26px Vazirmatn, Outfit, sans-serif';
    const lines = wrapCanvasText(ctx, bodyText, 860);
    lines.forEach((line, i) => {
      ctx.fillText(line, 600, 405 + i * 44);
    });

    ctx.beginPath();
    ctx.moveTo(420, 585);
    ctx.lineTo(780, 585);
    ctx.strokeStyle = palette.canvasAccent;
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = palette.canvasAccent;
    ctx.font = '600 24px Vazirmatn, Outfit, sans-serif';
    ctx.fillText(
      `${studio.fromPrefix} ${senderName || 'AMIR KING'}`,
      600,
      648
    );

    ctx.font = '500 16px Outfit, monospace';
    ctx.fillText('KOWSAR LIGHT · AMIR KING', 600, 706);

    const url = canvas.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = url;
    a.download = `kowsar-mothers-day-card-${lang}.png`;
    a.click();

    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 2600);
  };

  const handleCopyText = async () => {
    const shareText = `${studio.cardSeal}\n${motherName}\n${headlineText}\n${bodyText}\n— ${senderName}`;
    try {
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Safe fallback
    }
  };

  return (
    <section
      id="studio"
      className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-20 sm:py-28"
    >
      <div className="mb-12 max-w-2xl">
        <p
          className={`text-xs font-semibold text-[#B6832C] dark:text-[#E6BE74] ${
            lang === 'en' ? 'font-mono-tech uppercase tracking-[0.2em]' : ''
          }`}
        >
          {studio.eyebrow}
        </p>
        <h2
          className={`mt-2 text-2xl sm:text-4xl font-bold text-[#10241C] dark:text-[#F6F1E7] ${
            lang === 'en' ? 'font-editorial-en' : ''
          }`}
        >
          {studio.title}
        </h2>
        <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#4A5E54] dark:text-[#B9C5BC]">
          {studio.description}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 rounded-3xl border border-[#B6832C]/25 dark:border-[#E6BE74]/20 bg-white/85 dark:bg-[#0B1613]/85 backdrop-blur-xl p-6 sm:p-7 shadow-xl space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#10241C] dark:text-[#E6BE74] mb-1.5">
                {studio.motherLabel}
              </label>
              <input
                type="text"
                value={motherName}
                onChange={(e) => setMotherName(e.target.value)}
                placeholder={studio.motherPlaceholder}
                className="w-full rounded-xl border border-[#B6832C]/30 dark:border-[#E6BE74]/25 bg-[#FBF8F1] dark:bg-[#07100D] px-3.5 py-2.5 text-sm text-[#10241C] dark:text-[#F6F1E7] outline-none focus:border-[#B6832C] dark:focus:border-[#E6BE74]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#10241C] dark:text-[#E6BE74] mb-1.5">
                {studio.senderLabel}
              </label>
              <input
                type="text"
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                placeholder={studio.senderPlaceholder}
                className="w-full rounded-xl border border-[#B6832C]/30 dark:border-[#E6BE74]/25 bg-[#FBF8F1] dark:bg-[#07100D] px-3.5 py-2.5 text-sm text-[#10241C] dark:text-[#F6F1E7] outline-none focus:border-[#B6832C] dark:focus:border-[#E6BE74]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#10241C] dark:text-[#E6BE74] mb-1.5">
              {studio.presetLabel}
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {studio.presets.map((preset) => {
                const selected =
                  preset.id === presetId && headlineText === preset.headline;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => handleSelectPreset(preset.id)}
                    className={`rounded-xl px-3 py-2 text-xs font-medium border transition cursor-pointer ${
                      selected
                        ? 'border-[#B6832C] dark:border-[#E6BE74] bg-[#B6832C]/15 dark:bg-[#E6BE74]/20 text-[#10241C] dark:text-[#FBE6B2]'
                        : 'border-[#B6832C]/20 dark:border-white/10 text-[#4A5E54] dark:text-[#B9C5BC] hover:border-[#B6832C]/45'
                    }`}
                  >
                    {preset.title}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#10241C] dark:text-[#E6BE74] mb-1.5">
              {studio.customBodyLabel}
            </label>
            <textarea
              rows={2}
              value={bodyText}
              onChange={(e) => setBodyText(e.target.value)}
              className="w-full rounded-xl border border-[#B6832C]/30 dark:border-[#E6BE74]/25 bg-[#FBF8F1] dark:bg-[#07100D] px-3.5 py-2 text-xs sm:text-sm text-[#10241C] dark:text-[#F6F1E7] outline-none focus:border-[#B6832C] dark:focus:border-[#E6BE74]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#10241C] dark:text-[#E6BE74] mb-1.5">
              {studio.themeLabel}
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {(['emerald', 'alabaster', 'lantern', 'rose'] as FrameStyle[]).map(
                (style) => {
                  const active = frameStyle === style;
                  return (
                    <button
                      key={style}
                      type="button"
                      onClick={() => setFrameStyle(style)}
                      className={`rounded-xl px-2.5 py-2 text-[11px] font-semibold border transition cursor-pointer ${
                        active
                          ? 'border-[#B6832C] dark:border-[#E6BE74] bg-[#B6832C] dark:bg-[#E6BE74] text-white dark:text-[#07110D]'
                          : 'border-[#B6832C]/20 dark:border-white/10 text-[#4A5E54] dark:text-[#B9C5BC]'
                      }`}
                    >
                      {studio.themes[style]}
                    </button>
                  );
                }
              )}
            </div>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              onClick={handleDownloadPng}
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#B6832C] to-[#D9A74A] dark:from-[#E6BE74] dark:to-[#C9963D] px-5 py-3 text-xs sm:text-sm font-bold text-white dark:text-[#07110D] shadow-[0_8px_28px_rgba(230,190,116,0.32)] transition hover:brightness-105 cursor-pointer"
            >
              {downloaded ? (
                <Check className="h-4 w-4" />
              ) : (
                <Download className="h-4 w-4" />
              )}
              <span>{downloaded ? studio.downloadedBtn : studio.downloadBtn}</span>
            </button>

            <button
              type="button"
              onClick={handleCopyText}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#B6832C]/35 dark:border-[#E6BE74]/35 px-4 py-3 text-xs sm:text-sm font-medium text-[#10241C] dark:text-[#F6F1E7] transition hover:bg-[#B6832C]/10 dark:hover:bg-[#E6BE74]/10 cursor-pointer"
            >
              {copied ? (
                <Check className="h-4 w-4 text-emerald-500" />
              ) : (
                <Copy className="h-4 w-4" />
              )}
              <span>{copied ? studio.copiedBtn : studio.copyBtn}</span>
            </button>
          </div>
        </div>

        {/* Live 3D Luminous Greeting Card Preview */}
        <div className="lg:col-span-7 perspective-[1200px]">
          <motion.div
            onMouseMove={handleCardMove}
            onMouseLeave={resetTilt}
            animate={{ rotateX: tilt.rx, rotateY: tilt.ry }}
            transition={{ type: 'spring', stiffness: 220, damping: 24 }}
            className={`relative overflow-hidden rounded-3xl border-2 p-7 sm:p-11 shadow-[0_28px_70px_rgba(0,0,0,0.32)] luminous-sweep ${palette.bg} ${palette.border}`}
          >
            <div
              className="pointer-events-none absolute inset-0 transition-opacity duration-300"
              style={{
                background: `radial-gradient(420px circle at ${tilt.mx}% ${tilt.my}%, rgba(230,190,116,0.22), transparent 65%)`,
              }}
            />

            <div className="relative z-10 rounded-2xl border border-current/20 px-5 py-8 sm:px-9 sm:py-11 text-center">
              <div
                className={`inline-flex items-center gap-2 text-xs sm:text-sm font-semibold ${palette.accent}`}
              >
                <Sparkles className="h-4 w-4" />
                <span>{studio.cardSeal}</span>
                <Sparkles className="h-4 w-4" />
              </div>

              <h3
                className={`mt-6 text-3xl sm:text-5xl font-extrabold leading-tight ${palette.text} ${
                  lang === 'en' ? 'font-editorial-en' : ''
                }`}
              >
                {motherName || studio.motherPlaceholder}
              </h3>

              <p className={`mt-4 text-base sm:text-xl font-bold ${palette.accent}`}>
                {headlineText}
              </p>

              <p
                className={`mx-auto mt-4 max-w-xl text-sm sm:text-base leading-relaxed ${palette.sub}`}
              >
                {bodyText}
              </p>

              <div className="mx-auto my-7 h-px w-40 bg-gradient-to-r from-transparent via-[#E6BE74]/70 to-transparent" />

              <p className={`text-xs sm:text-sm font-semibold ${palette.accent}`}>
                {studio.fromPrefix} {senderName || 'AMIR KING'}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
