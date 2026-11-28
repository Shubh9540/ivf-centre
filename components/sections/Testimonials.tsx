'use client';

import { useCallback, useEffect, useState } from 'react';
import Image from 'next/image';
import useEmblaCarousel from 'embla-carousel-react';
import { FiArrowLeft, FiArrowRight, FiUsers } from 'react-icons/fi';
import { IvfCentreTestimonialsData } from '@/types/templates.types';

interface TestimonialsProps {
  data: IvfCentreTestimonialsData;
}

export function Testimonials({ data }: TestimonialsProps) {
  const isSlider = data.items.length > 1;
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: isSlider });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on('select', onSelect);
    return () => {
      emblaApi.off('select', onSelect);
    };
  }, [emblaApi, onSelect]);

  return (
    <section
      id="testimonials"
      className="w-full bg-[var(--color-bg-main)] py-8 lg:py-14 overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-10">
          {/* Left Column: Heading + Text-Only Slider */}
          <div className="lg:col-span-6 min-w-0">
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="h-[1.5px] w-8 bg-[var(--color-accent)] shrink-0"
              />
              <span className="text-xs sm:text-sm font-semibold tracking-[0.14em] uppercase text-[var(--color-primary)]">
                {data.eyebrow}
              </span>
            </div>

            <h2 className="font-display-title text-3xl sm:text-4xl lg:text-[40px] font-bold leading-[1.16] text-[var(--color-heading)] mt-3 mb-8 lg:mb-10">
              {data.titlePrefix}
              <span className="block text-[var(--color-accent)]">
                {data.titleHighlight}
              </span>
            </h2>

            {/* Coral Opening Quote Mark */}
            <div
              aria-hidden="true"
              className="text-[var(--color-accent)] text-6xl font-serif leading-none mb-2 select-none"
            >
              &ldquo;
            </div>

            {isSlider ? (
              <div ref={emblaRef} className="overflow-hidden">
                <div className="flex">
                  {data.items.map((item, idx) => (
                    <div
                      key={`${item.id}-${idx}`}
                      className="min-w-0 flex-[0_0_100%] pr-2"
                    >
                      <p className="text-base sm:text-lg text-[var(--color-text)] leading-relaxed">
                        {item.quote}
                      </p>

                      <div className="mt-6 flex items-start gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-2.5 h-[1.5px] w-6 bg-[var(--color-accent)] shrink-0"
                        />
                        <div>
                          <div className="text-base font-bold text-[var(--color-heading)]">
                            {item.authorName}
                          </div>
                          <div className="text-sm text-[var(--color-text-muted)]">
                            {item.authorSubtitle}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              data.items.map((item, idx) => (
                <div key={`${item.id}-${idx}`}>
                  <p className="text-base sm:text-lg text-[var(--color-text)] leading-relaxed">
                    {item.quote}
                  </p>

                  <div className="mt-6 flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-2.5 h-[1.5px] w-6 bg-[var(--color-accent)] shrink-0"
                    />
                    <div>
                      <div className="text-base font-bold text-[var(--color-heading)]">
                        {item.authorName}
                      </div>
                      <div className="text-sm text-[var(--color-text-muted)]">
                        {item.authorSubtitle}
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}

            {/* Slider Controls */}
            {isSlider && (
              <div className="mt-6 pt-6 border-t border-[var(--color-border)] flex items-center gap-4">
                <button
                  type="button"
                  aria-label={data.prevLabel}
                  onClick={() => emblaApi?.scrollPrev()}
                  className="w-10 h-10 rounded-full border border-[var(--color-border)] text-[var(--color-heading)] flex items-center justify-center hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] transition-colors"
                >
                  <FiArrowLeft size={16} />
                </button>

                <div className="flex items-center gap-2">
                  {data.items.map((item, idx) => (
                    <button
                      key={`${item.id}-dot-${idx}`}
                      type="button"
                      aria-label={`${idx + 1}`}
                      onClick={() => emblaApi?.scrollTo(idx)}
                      className={`h-2.5 rounded-full transition-all ${
                        selectedIndex === idx
                          ? 'w-2.5 bg-[var(--color-accent)]'
                          : 'w-2.5 bg-[var(--color-border)] hover:bg-[var(--color-accent)]/50'
                      }`}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  aria-label={data.nextLabel}
                  onClick={() => emblaApi?.scrollNext()}
                  className="w-10 h-10 rounded-full border border-[var(--color-border)] text-[var(--color-heading)] flex items-center justify-center hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] transition-colors"
                >
                  <FiArrowRight size={16} />
                </button>
              </div>
            )}
          </div>

          {/* Right Column: Static Photo with Peach Accents + Vertical Stat Strip */}
          <div className="lg:col-span-6 flex items-center gap-5 lg:gap-7">
            {/* Static Rounded Photo */}
            <div className="relative flex-1 min-w-0">
              <div
                aria-hidden="true"
                className="absolute -top-3 -right-3 h-36 w-36 rounded-3xl bg-[#fbd5cc]/85"
              />
              <div
                aria-hidden="true"
                className="absolute -bottom-3 -left-3 h-36 w-36 rounded-3xl bg-[#fbd5cc]/85"
              />
              <div className="relative aspect-[4/4.2] w-full rounded-3xl overflow-hidden border-[6px] border-white shadow-lg bg-[var(--color-bg-soft)]">
                <Image
                  src={data.image}
                  alt={data.imageAlt}
                  width={1000}
                  height={1050}
                  unoptimized
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Rightmost Vertical Review & Stat Strip */}
            <div className="hidden sm:flex flex-col items-center justify-between self-stretch py-6 shrink-0 w-24 border-l border-[var(--color-border)] pl-4">
              <div
                className="text-xs font-medium text-[var(--color-heading)] leading-snug text-center [writing-mode:vertical-rl] rotate-180 max-h-[180px]"
              >
                {data.reviewLabel}
              </div>

              <span
                aria-hidden="true"
                className="w-8 h-px bg-[var(--color-border)] my-3"
              />

              <div className="text-center space-y-1">
                <FiUsers
                  size={34}
                  className="mx-auto text-[var(--color-accent)]"
                />
                <div className="text-2xl font-extrabold text-[var(--color-primary-deep)] leading-none">
                  {data.statValue}
                </div>
                <div className="text-xs font-medium text-[var(--color-text)] leading-tight">
                  {data.statLabel}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
