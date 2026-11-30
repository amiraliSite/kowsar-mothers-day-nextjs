'use client';

import { useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectCoverflow, Navigation, Pagination } from 'swiper/modules';
import type { Swiper as SwiperInstance } from 'swiper';
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';
import 'swiper/css/navigation';
import { ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';
import type { Dictionary, Lang } from '@/data/i18n';
import { assetPath } from '@/lib/assetPath';

interface KowsarCoverflowSliderProps {
  dict: Dictionary;
  lang: Lang;
}

export default function KowsarCoverflowSlider({
  dict,
  lang,
}: KowsarCoverflowSliderProps) {
  const swiperRef = useRef<SwiperInstance | null>(null);
  const section = dict.sliderSection;

  return (
    <section
      id="gallery"
      className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div className="max-w-2xl">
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

        {/* Custom Architectural Nav Controls */}
        <div className="flex items-center gap-2.5 self-start md:self-end">
          <button
            type="button"
            onClick={() => swiperRef.current?.slidePrev()}
            aria-label="Previous slide"
            className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#B6832C]/35 dark:border-[#E6BE74]/30 bg-white/80 dark:bg-[#0B1613]/85 text-[#10241C] dark:text-[#FBE6B2] shadow-sm transition hover:border-[#B6832C] dark:hover:border-[#E6BE74] hover:bg-[#B6832C]/10 cursor-pointer"
          >
            {lang === 'fa' ? (
              <ChevronRight className="h-5 w-5" />
            ) : (
              <ChevronLeft className="h-5 w-5" />
            )}
          </button>
          <button
            type="button"
            onClick={() => swiperRef.current?.slideNext()}
            aria-label="Next slide"
            className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#B6832C]/35 dark:border-[#E6BE74]/30 bg-white/80 dark:bg-[#0B1613]/85 text-[#10241C] dark:text-[#FBE6B2] shadow-sm transition hover:border-[#B6832C] dark:hover:border-[#E6BE74] hover:bg-[#B6832C]/10 cursor-pointer"
          >
            {lang === 'fa' ? (
              <ChevronLeft className="h-5 w-5" />
            ) : (
              <ChevronRight className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      <Swiper
        key={`coverflow-${lang}`}
        dir={lang === 'fa' ? 'rtl' : 'ltr'}
        onSwiper={(s) => {
          swiperRef.current = s;
        }}
        effect="coverflow"
        grabCursor={true}
        centeredSlides={true}
        loop={true}
        autoplay={{ delay: 4200, disableOnInteraction: false }}
        coverflowEffect={{
          rotate: 22,
          stretch: 0,
          depth: 160,
          modifier: 1.15,
          slideShadows: true,
        }}
        pagination={{ clickable: true }}
        breakpoints={{
          0: { slidesPerView: 1.12, spaceBetween: 14 },
          640: { slidesPerView: 1.55, spaceBetween: 24 },
          1024: { slidesPerView: 2.15, spaceBetween: 30 },
        }}
        modules={[EffectCoverflow, Pagination, Navigation, Autoplay]}
        className="kowsar-swiper"
      >
        {section.slides.map((slide) => (
          <SwiperSlide
            key={slide.id}
            className="overflow-hidden rounded-[28px] border border-[#B6832C]/35 dark:border-[#E6BE74]/30 bg-white/90 dark:bg-[#0B1613]/95 shadow-[0_24px_60px_rgba(0,0,0,0.28)]"
          >
            <div className="relative aspect-[16/10] overflow-hidden">
              <img
                src={assetPath(slide.image)}
                alt={slide.title}
                className="h-full w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#060D0B]/85 via-[#060D0B]/15 to-transparent" />
              <div className="absolute top-4 start-4 flex items-center gap-2">
                <span className="rounded-full border border-[#E6BE74]/50 bg-[#07110D]/80 px-3 py-1 text-[11px] font-semibold text-[#FBE6B2] backdrop-blur-md">
                  {slide.tag}
                </span>
                <span className="font-mono-tech rounded-full bg-[#E6BE74]/90 px-2.5 py-0.5 text-[11px] font-bold text-[#07110D]">
                  {slide.chapter}
                </span>
              </div>
            </div>

            <div className="p-6 sm:p-7 space-y-2">
              <p className="text-xs font-semibold text-[#B6832C] dark:text-[#E6BE74] flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5" />
                <span>{slide.subtitle}</span>
              </p>
              <h3
                className={`text-xl sm:text-2xl font-bold text-[#10241C] dark:text-[#F6F1E7] ${
                  lang === 'en' ? 'font-editorial-en' : ''
                }`}
              >
                {slide.title}
              </h3>
              <p className="text-sm leading-relaxed text-[#4A5E54] dark:text-[#B9C5BC]">
                {slide.caption}
              </p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
