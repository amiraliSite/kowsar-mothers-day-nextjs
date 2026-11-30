'use client';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectCards } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/effect-cards';
import { Hand, Sparkles } from 'lucide-react';
import type { Dictionary, Lang } from '@/data/i18n';
import { assetPath } from '@/lib/assetPath';

interface HeroCardDeckProps {
  dict: Dictionary;
  lang: Lang;
}

export default function HeroCardDeck({ dict, lang }: HeroCardDeckProps) {
  const cards = dict.hero.deck;

  return (
    <div className="relative mx-auto w-full max-w-[340px] sm:max-w-[400px]">
      {/* Luminous breathing halo behind stacked deck */}
      <div className="pointer-events-none absolute -inset-6 rounded-full bg-gradient-to-tr from-[#E6BE74]/30 via-[#1D6B52]/20 to-[#E6BE74]/25 blur-3xl animate-halo-breathe" />

      <Swiper
        key={`hero-deck-${lang}`}
        dir={lang === 'fa' ? 'rtl' : 'ltr'}
        effect="cards"
        grabCursor={true}
        loop={false}
        autoplay={{ delay: 3600, disableOnInteraction: true }}
        modules={[EffectCards, Autoplay]}
        cardsEffect={{
          perSlideOffset: 9,
          perSlideRotate: 3,
          slideShadows: true,
        }}
        className="w-full"
      >
        {cards.map((card) => (
          <SwiperSlide
            key={card.id}
            className="overflow-hidden rounded-[28px] border border-[#B6832C]/45 dark:border-[#E6BE74]/40 bg-[#0A1713] shadow-[0_24px_60px_rgba(0,0,0,0.42)]"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden">
              <img
                src={assetPath(card.image)}
                alt={card.title}
                className="h-full w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050B09] via-[#050B09]/35 to-transparent" />

              <span className="absolute top-4 start-4 inline-flex items-center gap-1.5 rounded-full border border-[#E6BE74]/50 bg-[#07110D]/80 px-3 py-1 text-[11px] font-semibold text-[#FBE6B2] backdrop-blur-md">
                <Sparkles className="h-3 w-3" />
                <span>{card.badge}</span>
              </span>

              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 text-[#F6F1E7]">
                <h3
                  className={`text-lg sm:text-xl font-bold text-[#FBE6B2] ${
                    lang === 'en' ? 'font-editorial-en' : ''
                  }`}
                >
                  {card.title}
                </h3>
                <p className="mt-1.5 text-xs sm:text-sm leading-relaxed text-[#D7CDB8]">
                  {card.caption}
                </p>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <p className="mt-4 flex items-center justify-center gap-1.5 text-xs font-medium text-[#4A5E54] dark:text-[#B9C5BC]">
        <Hand className="h-3.5 w-3.5 text-[#B6832C] dark:text-[#E6BE74]" />
        <span>{dict.hero.deckHint}</span>
      </p>
    </div>
  );
}
