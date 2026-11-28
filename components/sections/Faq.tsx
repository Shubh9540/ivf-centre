'use client';

import { useState } from 'react';
import Image from 'next/image';
import { FiChevronUp, FiPlus } from 'react-icons/fi';
import { IvfCentreFaqData } from '@/types/templates.types';

interface FaqProps {
  data: IvfCentreFaqData;
}

export function Faq({ data }: FaqProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      className="w-full bg-[var(--color-bg-main)] py-8 lg:py-14 overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-start gap-10 lg:gap-12">
          {/* Left Column: Heading + Expectant Couple Photo with ? Badge */}
          <div className="lg:col-span-5 min-w-0">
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
              {data.titlePrefix}
              <span className="block text-[var(--color-accent)]">
                {data.titleHighlight}
              </span>
            </h2>

            <p className="mt-3 text-sm sm:text-base text-[var(--color-text)] leading-relaxed">
              {data.description}
            </p>

            {/* Photo Card with Soft Peach Backdrop & Floating ? Bubble */}
            <div className="relative mt-8 max-w-[390px]">
              {/* Soft organic peach accents */}
              <div
                aria-hidden="true"
                className="absolute -left-3 top-6 bottom-6 w-12 rounded-l-full bg-[#fbd5cc]/85"
              />
              <div
                aria-hidden="true"
                className="absolute -bottom-3 -right-3 h-28 w-36 rounded-3xl bg-[#fbd5cc]/85"
              />

              {/* Floating Coral ? Speech Bubble */}
              <div
                aria-hidden="true"
                className="absolute -top-4 -right-3 z-20 flex flex-col items-center"
              >
                <div className="relative w-14 h-14 rounded-full bg-[var(--color-accent)] text-white shadow-lg flex items-center justify-center text-2xl font-extrabold border-2 border-white">
                  ?
                  <span className="absolute -bottom-1.5 left-2.5 w-3.5 h-3.5 bg-[var(--color-accent)] rotate-45 rounded-sm" />
                </div>
              </div>

              <div className="relative z-10 aspect-[4/3] w-full rounded-3xl overflow-hidden border-[6px] border-white shadow-lg bg-[var(--color-bg-soft)]">
                <Image
                  src={data.image}
                  alt={data.imageAlt}
                  width={1000}
                  height={750}
                  unoptimized
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Right Column: 6 FAQ Accordion Items */}
          <div className="lg:col-span-7 space-y-3.5">
            {data.items.map((item, idx) => {
              const isOpen = openIndex === idx;

              return (
                <div
                  key={`${item.id}-${idx}`}
                  className={`rounded-2xl overflow-hidden transition-all ${
                    isOpen
                      ? 'border border-[var(--color-border)] bg-white shadow-sm'
                      : 'bg-[var(--color-bg-soft)] border border-[var(--color-border)]/60'
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    className={`w-full px-6 py-4 flex items-center justify-between gap-4 text-left font-bold text-base transition-colors ${
                      isOpen
                        ? 'bg-[var(--color-primary-deep)] text-white'
                        : 'text-[var(--color-heading)] hover:text-[var(--color-primary)]'
                    }`}
                  >
                    <span>{item.question}</span>
                    {isOpen ? (
                      <FiChevronUp size={20} className="shrink-0 text-white" />
                    ) : (
                      <span className="w-6 h-6 rounded-full border border-[var(--color-accent)] text-[var(--color-accent)] flex items-center justify-center shrink-0">
                        <FiPlus size={14} />
                      </span>
                    )}
                  </button>

                  {isOpen && (
                    <div className="px-6 py-4 text-sm sm:text-[15px] text-[var(--color-text)] leading-relaxed bg-white">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
