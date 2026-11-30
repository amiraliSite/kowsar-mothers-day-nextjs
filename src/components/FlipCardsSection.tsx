'use client';

import { useState } from 'react';
import { RotateCw, Sparkles, Wand2 } from 'lucide-react';
import type { Dictionary, FlipCardItem, Lang } from '@/data/i18n';
import { assetPath } from '@/lib/assetPath';

interface FlipCardsSectionProps {
  dict: Dictionary;
  lang: Lang;
  onApplyToStudio: (headline: string, body: string) => void;
}

export default function FlipCardsSection({
  dict,
  lang,
  onApplyToStudio,
}: FlipCardsSectionProps) {
  const section = dict.flipCardsSection;
  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({});

  const toggleFlip = (id: string) => {
    setFlippedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleUseVerse = (e: React.MouseEvent, card: FlipCardItem) => {
    e.stopPropagation();
    onApplyToStudio(card.applyHeadline, card.applyBody);
  };

  return (
    <section
      id="virtues"
      className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24"
    >
      <div className="mb-12 max-w-2xl">
        <p
          className={`text-xs font-semibold text-[#B6832C] dark:text-[#E6BE74] ${
            lang === 'en' ? 'font-mono-tech uppercase tracking-[0.2em]' : ''
          }`}
        >
          {section.eyebrow}
        </p>
        <h2
          className={`mt-2 text-2xl sm:text-4xl font-bold text-[#10241C] dark:text-[#F6F1E7] ${
            lang === 'en' ? 'font-editorial-en' : ''
          }`}
        >
          {section.title}
        </h2>
        <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#4A5E54] dark:text-[#B9C5BC]">
          {section.description}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
        {section.items.map((card) => {
          const isFlipped = Boolean(flippedIds[card.id]);
          return (
            <div
              key={card.id}
              onClick={() => toggleFlip(card.id)}
              className={`flip-perspective h-[410px] sm:h-[430px] cursor-pointer select-none ${
                isFlipped ? 'is-flipped' : ''
              }`}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  toggleFlip(card.id);
                }
              }}
              aria-label={`${card.title} - ${section.hoverHint}`}
            >
              <div className="flip-card-inner rounded-3xl">
                {/* FRONT FACE */}
                <div className="flip-face overflow-hidden rounded-3xl border border-[#B6832C]/35 dark:border-[#E6BE74]/30 bg-[#08120E] shadow-xl luminous-sweep">
                  <img
                    src={assetPath(card.image)}
                    alt={card.title}
                    className="h-full w-full object-cover"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050B09] via-[#050B09]/30 to-transparent" />

                  <div className="absolute top-4 inset-x-4 flex items-center justify-between">
                    <span className="rounded-full border border-[#E6BE74]/50 bg-[#07110D]/80 px-3 py-1 text-[11px] font-semibold text-[#FBE6B2] backdrop-blur-md">
                      {card.tag}
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-black/55 px-2.5 py-1 text-[10px] text-[#E6BE74] backdrop-blur-md">
                      <RotateCw className="h-3 w-3" />
                      <span>180°</span>
                    </span>
                  </div>

                  <div className="absolute inset-x-0 bottom-0 p-6 text-[#F6F1E7]">
                    <h3
                      className={`text-xl font-bold text-[#FBE6B2] ${
                        lang === 'en' ? 'font-editorial-en' : ''
                      }`}
                    >
                      {card.title}
                    </h3>
                    <p className="mt-1 text-xs text-[#D7CDB8]">{card.subtitle}</p>
                    <p className="mt-3 text-[11px] text-[#E6BE74]/90 flex items-center gap-1.5">
                      <Sparkles className="h-3 w-3" />
                      <span>{section.hoverHint}</span>
                    </p>
                  </div>
                </div>

                {/* BACK FACE (Rotated 180deg) */}
                <div className="flip-face flip-face-back flex flex-col justify-between rounded-3xl border-2 border-[#B6832C]/55 dark:border-[#E6BE74]/55 bg-gradient-to-br from-[#FFFDF7] via-[#F5EAD5] to-[#EBDCBF] dark:from-[#0E241C] dark:via-[#07130F] dark:to-[#132C22] p-6 sm:p-7 shadow-[0_24px_60px_rgba(230,190,116,0.22)]">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between text-xs font-semibold text-[#B6832C] dark:text-[#E6BE74]">
                      <span className="inline-flex items-center gap-1.5">
                        <Sparkles className="h-3.5 w-3.5" />
                        <span>{card.tag}</span>
                      </span>
                      <RotateCw className="h-4 w-4" />
                    </div>

                    <h3
                      className={`text-xl font-bold text-[#10241C] dark:text-[#FBE6B2] ${
                        lang === 'en' ? 'font-editorial-en' : ''
                      }`}
                    >
                      {card.backTitle}
                    </h3>

                    <blockquote className="rounded-2xl border border-[#B6832C]/25 dark:border-[#E6BE74]/25 bg-white/75 dark:bg-black/25 p-4 text-sm sm:text-base font-bold text-[#134A39] dark:text-[#FFF0C4]">
                      {card.backVerse}
                    </blockquote>

                    <p className="text-sm leading-relaxed text-[#4A5E54] dark:text-[#D7CDB8]">
                      {card.backNote}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={(e) => handleUseVerse(e, card)}
                    className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#B6832C] to-[#D6A34A] dark:from-[#E6BE74] dark:to-[#C9963D] px-4 py-3 text-xs font-bold text-white dark:text-[#07110D] shadow-md transition hover:brightness-105 cursor-pointer"
                  >
                    <Wand2 className="h-3.5 w-3.5" />
                    <span>{section.applyBtn}</span>
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
