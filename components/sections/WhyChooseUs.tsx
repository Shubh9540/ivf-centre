'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import {
  IvfCentreWhyChooseUsData,
  WhyChooseUsBentoCard,
} from '@/types/templates.types';

interface WhyChooseUsProps {
  data: IvfCentreWhyChooseUsData;
}

function renderStatIcon(icon?: WhyChooseUsBentoCard['icon']) {
  const teal = 'var(--color-primary-deep)';
  const coral = 'var(--color-accent)';

  switch (icon) {
    case 'doctors':
      return (
        <svg viewBox="0 0 64 64" className="w-16 h-16" fill="none" aria-hidden="true">
          <circle cx="32" cy="18" r="7" stroke={teal} strokeWidth="2.5" />
          <circle cx="17" cy="23" r="5" stroke={teal} strokeWidth="2.3" />
          <circle cx="47" cy="23" r="5" stroke={teal} strokeWidth="2.3" />
          <path d="M19 46C19 38.8 24.8 33 32 33C39.2 33 45 38.8 45 46" stroke={teal} strokeWidth="2.5" strokeLinecap="round" />
          <path d="M9 46C9 40.5 12.6 36 17 36" stroke={teal} strokeWidth="2.3" strokeLinecap="round" />
          <path d="M55 46C55 40.5 51.4 36 47 36" stroke={teal} strokeWidth="2.3" strokeLinecap="round" />
          <path d="M32 36V44M28 40H36" stroke={coral} strokeWidth="3.2" strokeLinecap="round" />
        </svg>
      );
    case 'centers':
      return (
        <svg viewBox="0 0 64 64" className="w-16 h-16" fill="none" aria-hidden="true">
          <rect x="18" y="14" width="28" height="38" rx="2" stroke={teal} strokeWidth="2.5" />
          <path d="M10 26H18V52H10V26Z" stroke={teal} strokeWidth="2.3" strokeLinejoin="round" />
          <path d="M46 26H54V52H46V26Z" stroke={teal} strokeWidth="2.3" strokeLinejoin="round" />
          <path d="M32 21V31M27 26H37" stroke={coral} strokeWidth="3.2" strokeLinecap="round" />
          <path d="M27 42H37V52H27V42Z" stroke={teal} strokeWidth="2.3" />
        </svg>
      );
    case 'awards':
      return (
        <svg viewBox="0 0 64 64" className="w-16 h-16" fill="none" aria-hidden="true">
          <circle cx="32" cy="25" r="14" stroke={teal} strokeWidth="2.5" />
          <path
            d="M32 17L34.5 22.1L40.1 22.9L36 26.8L37 32.4L32 29.7L27 32.4L28 26.8L23.9 22.9L29.5 22.1L32 17Z"
            stroke={coral}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path d="M24 37L20 53L28 48L32 52" stroke={teal} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M40 37L44 53L36 48L32 52" stroke={teal} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    default:
      return null;
  }
}

function AnimatedCounter({
  target,
  suffix,
  active,
}: {
  target: number;
  suffix: string;
  active: boolean;
}) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) return;
    let frameId = 0;
    const duration = 1200;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [active, target]);

  return (
    <span>
      {count}
      {suffix}
    </span>
  );
}

export function WhyChooseUs({ data }: WhyChooseUsProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setHasAnimated(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="why-us"
      ref={sectionRef}
      className="relative w-full bg-[var(--color-bg-main)] py-8 lg:py-14 overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
        {/* Top Two-Column Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-end gap-6 mb-8 lg:mb-10">
          <div className="lg:col-span-6">
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="h-[1.5px] w-8 bg-[var(--color-accent)] shrink-0"
              />
              <span className="text-xs sm:text-sm font-semibold tracking-[0.14em] uppercase text-[var(--color-primary)]">
                {data.eyebrow}
              </span>
            </div>

            <h2 className="font-display-title text-3xl sm:text-4xl lg:text-[40px] font-bold leading-[1.16] text-[var(--color-heading)] mt-3">
              {data.titlePrefix}{' '}
              <span className="text-[var(--color-accent)]">
                {data.titleHighlight}
              </span>
            </h2>
          </div>

          <div className="lg:col-span-6 lg:border-l lg:border-[var(--color-border)] lg:pl-8">
            <p className="text-sm sm:text-base text-[var(--color-text)] leading-relaxed">
              {data.description}
            </p>
          </div>
        </div>

        {/* 3x2 Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {data.cards.map((card, idx) => {
            if (card.type === 'image') {
              return (
                <div
                  key={`${card.id}-${idx}`}
                  className="relative rounded-2xl overflow-hidden shadow-sm border border-[var(--color-border)] aspect-[4/3] md:aspect-auto md:min-h-[260px] bg-[var(--color-bg-soft)]"
                >
                  <Image
                    src={card.src ?? ''}
                    alt={card.alt ?? ''}
                    fill
                    unoptimized
                    className="object-cover"
                  />
                </div>
              );
            }

            const bgTone =
              card.tone === 'blush'
                ? 'bg-[var(--color-bg-soft)]'
                : 'bg-[var(--color-primary-soft)]';

            return (
              <div
                key={`${card.id}-${idx}`}
                className={`rounded-2xl p-6 sm:p-7 ${bgTone} border border-[var(--color-border)]/60 flex flex-col justify-between min-h-[260px]`}
              >
                <div>
                  <div className="mb-3">{renderStatIcon(card.icon)}</div>

                  <div className="text-4xl sm:text-[44px] font-extrabold tracking-tight text-[var(--color-accent)] leading-none">
                    <AnimatedCounter
                      target={card.target ?? 0}
                      suffix={card.suffix ?? ''}
                      active={hasAnimated}
                    />
                  </div>

                  <h3 className="mt-2.5 text-lg font-bold text-[var(--color-heading)] leading-snug">
                    {card.title}
                  </h3>

                  <div
                    aria-hidden="true"
                    className="w-8 h-[2px] bg-[var(--color-accent)] my-3"
                  />

                  <p className="text-sm text-[var(--color-text)] leading-relaxed">
                    {card.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
