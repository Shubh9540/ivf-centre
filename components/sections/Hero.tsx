import Image from 'next/image';
import Link from 'next/link';
import { FiArrowRight, FiClipboard, FiHeart } from 'react-icons/fi';
import { FaFlask } from 'react-icons/fa';
import {
  HeroHighlightItem,
  IvfCentreHeroData,
} from '@/types/templates.types';

interface HeroProps {
  data: IvfCentreHeroData;
}

function renderHighlightIcon(icon: HeroHighlightItem['icon']) {
  switch (icon) {
    case 'team':
      return <FiClipboard size={30} strokeWidth={1.75} />;
    case 'lab':
      return <FaFlask size={28} />;
    case 'heart':
      return <FiHeart size={30} strokeWidth={1.75} />;
    default:
      return <FiHeart size={30} strokeWidth={1.75} />;
  }
}

export function Hero({ data }: HeroProps) {
  return (
    <section
      id="hero"
      className="hero-surface relative w-full overflow-hidden"
    >
      {/* Right-side full-bleed curved image on desktop */}
      <div className="hidden lg:block absolute inset-y-0 right-0 w-[47%] pointer-events-none">
        {/* Top-left soft peach petal/arc shape */}
        <svg
          aria-hidden="true"
          viewBox="0 0 600 600"
          className="absolute -left-24 -top-12 h-[340px] w-[340px] text-[#fbd5cc]/65"
          fill="currentColor"
        >
          <path d="M120,0 C20,180 60,360 220,460 C280,290 360,140 520,0 Z" />
        </svg>

        {/* Left crescent peach curve hugging the white-bordered photo arch */}
        <div
          aria-hidden="true"
          className="absolute -left-7 top-[8%] bottom-[4%] right-0 rounded-l-[500px] bg-[#fbd5cc]/85"
        />

        {/* Main white-bordered curved photo */}
        <div className="relative h-full w-full rounded-l-[500px] overflow-hidden border-l-[6px] border-white shadow-xl bg-[var(--color-bg-soft)]">
          <Image
            src={data.image}
            alt={data.imageAlt}
            width={1400}
            height={1160}
            unoptimized
            priority
            className="w-full h-full object-cover object-center"
          />
        </div>

        {/* Bottom-right soft diagonal peach wave */}
        <div
          aria-hidden="true"
          className="absolute -bottom-10 right-0 h-28 w-[72%] -rotate-12 origin-bottom-right bg-[#fde2dc]/90"
        />
      </div>

      <div className="relative z-10 max-w-[1280px] mx-auto px-4 lg:px-8 py-12 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-10">
          {/* Left Content Column */}
          <div className="lg:col-span-6 min-w-0">
            <div className="flex items-center gap-3">
              <span className="text-xs sm:text-sm font-semibold tracking-[0.14em] uppercase text-[var(--color-primary)]">
                {data.eyebrow}
              </span>
              <span
                aria-hidden="true"
                className="h-[1.5px] w-10 bg-[var(--color-accent)] shrink-0"
              />
            </div>

            <h1 className="font-display-title text-4xl sm:text-5xl lg:text-[56px] font-extrabold tracking-tight leading-[1.08] text-[var(--color-heading)] mt-4">
              <span className="block">{data.titlePrefix}</span>
              <span className="block text-[var(--color-accent)]">
                {data.titleHighlight}
              </span>
              <span className="block">{data.titleSuffix}</span>
            </h1>

            <p className="mt-5 text-base sm:text-lg text-[var(--color-text)] max-w-lg leading-relaxed">
              {data.description}
            </p>

            {/* CTA Pill Button + Circular Thumbnails */}
            <div className="mt-7 flex flex-wrap items-center gap-5">
              <Link
                href={data.ctaHref}
                className="inline-flex items-center gap-3 rounded-full bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] px-6 py-3 text-sm sm:text-base font-semibold text-white shadow-md transition-colors shrink-0"
              >
                <span>{data.ctaLabel}</span>
                <span className="w-7 h-7 rounded-full bg-white text-[var(--color-primary)] flex items-center justify-center shrink-0">
                  <FiArrowRight size={15} />
                </span>
              </Link>

              <div className="flex items-center gap-2.5">
                {data.thumbnails.map((thumb, idx) => (
                  <div
                    key={`${thumb.id}-${idx}`}
                    className="w-12 h-12 sm:w-14 sm:h-14 rounded-full overflow-hidden border-2 border-white shadow-md shrink-0 bg-[var(--color-bg-soft)]"
                  >
                    <Image
                      src={thumb.image}
                      alt={thumb.alt}
                      width={80}
                      height={80}
                      unoptimized
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Highlights Row */}
            <div className="mt-8 pt-6 border-t border-[var(--color-border)] grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-0">
              {data.highlights.map((item, idx) => (
                <div
                  key={`${item.id}-${idx}`}
                  className="flex items-center gap-3 sm:px-4 first:sm:pl-0 last:sm:pr-0 sm:border-r last:sm:border-r-0 border-[var(--color-border)]"
                >
                  <span className="text-[var(--color-accent)] shrink-0">
                    {renderHighlightIcon(item.icon)}
                  </span>
                  <span className="text-xs sm:text-sm font-medium text-[var(--color-heading)] leading-snug">
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Mobile/Tablet Image Column (hidden on lg where full-bleed right arch is shown) */}
          <div className="lg:hidden relative flex justify-center">
            <div className="relative w-full max-w-[480px]">
              <div
                aria-hidden="true"
                className="absolute -inset-2.5 rounded-3xl bg-[var(--color-accent)]/15"
              />
              <div className="relative w-full aspect-[6/5] rounded-3xl overflow-hidden border-4 border-white shadow-xl bg-[var(--color-bg-soft)]">
                <Image
                  src={data.image}
                  alt={data.imageAlt}
                  width={1200}
                  height={1000}
                  unoptimized
                  priority
                  className="w-full h-full object-cover object-center"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
