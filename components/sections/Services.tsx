import Image from 'next/image';
import Link from 'next/link';
import { FiArrowRight } from 'react-icons/fi';
import {
  IvfCentreServicesData,
  ServiceCardItem,
} from '@/types/templates.types';

interface ServicesProps {
  data: IvfCentreServicesData;
}

function renderTreatmentIcon(icon: ServiceCardItem['icon']) {
  const teal = 'var(--color-primary-deep)';
  const coral = 'var(--color-accent)';

  switch (icon) {
    case 'ivf':
      return (
        <svg viewBox="0 0 48 48" className="w-16 h-16" fill="none" aria-hidden="true">
          <circle cx="22" cy="26" r="14" stroke={teal} strokeWidth="2.2" />
          <path d="M38 10L26 22" stroke={teal} strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="18" cy="28" r="2.2" fill={coral} />
          <circle cx="25" cy="31" r="2" fill={coral} />
          <circle cx="21" cy="22" r="1.5" fill={coral} />
        </svg>
      );
    case 'egg':
      return (
        <svg viewBox="0 0 48 48" className="w-16 h-16" fill="none" aria-hidden="true">
          <path d="M18 10V30M10 16L26 24M26 16L10 24" stroke={teal} strokeWidth="2.2" strokeLinecap="round" />
          <path d="M31 19C26.5 19 23 24 23 29.5C23 34.5 26.5 38 31 38C35.5 38 39 34.5 39 29.5C39 24 35.5 19 31 19Z" stroke={coral} strokeWidth="2.2" />
          <circle cx="31" cy="30" r="2.5" fill={coral} />
        </svg>
      );
    case 'embryo':
      return (
        <svg viewBox="0 0 48 48" className="w-16 h-16" fill="none" aria-hidden="true">
          <circle cx="24" cy="24" r="15" stroke={teal} strokeWidth="2.2" />
          <circle cx="19" cy="22" r="4.5" stroke={coral} strokeWidth="2" />
          <circle cx="29" cy="22" r="4.5" stroke={coral} strokeWidth="2" />
          <circle cx="24" cy="30" r="4.5" stroke={coral} strokeWidth="2" />
        </svg>
      );
    case 'preservation':
      return (
        <svg viewBox="0 0 48 48" className="w-16 h-16" fill="none" aria-hidden="true">
          <path d="M24 8L37 13V24C37 32.5 31.2 38.5 24 41C16.8 38.5 11 32.5 11 24V13L24 8Z" stroke={teal} strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M24 29C20 26.5 18 24 18 21.5C18 19.5 19.6 18 21.5 18C22.7 18 23.6 18.6 24 19.4C24.4 18.6 25.3 18 26.5 18C28.4 18 30 19.5 30 21.5C30 24 28 26.5 24 29Z" stroke={coral} strokeWidth="2" />
        </svg>
      );
    case 'surrogacy':
      return (
        <svg viewBox="0 0 48 48" className="w-16 h-16" fill="none" aria-hidden="true">
          <path d="M24 26C19.5 23 17 20.2 17 17.2C17 14.8 18.8 13 21.2 13C22.6 13 23.6 13.7 24 14.7C24.4 13.7 25.4 13 26.8 13C29.2 13 31 14.8 31 17.2C31 20.2 28.5 23 24 26Z" stroke={coral} strokeWidth="2.2" />
          <path d="M10 27L16 36H22M38 27L32 36H26" stroke={teal} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'male':
      return (
        <svg viewBox="0 0 48 48" className="w-16 h-16" fill="none" aria-hidden="true">
          <circle cx="22" cy="26" r="10" stroke={teal} strokeWidth="2.2" />
          <path d="M29.5 18.5L37 11M37 11H31M37 11V17" stroke={teal} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="23" cy="25" r="3" fill={coral} />
          <path d="M20.5 27.5C18 30 16 32 13 35" stroke={coral} strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'ovulation':
      return (
        <svg viewBox="0 0 48 48" className="w-16 h-16" fill="none" aria-hidden="true">
          <circle cx="24" cy="24" r="14" stroke={teal} strokeWidth="2.2" strokeDasharray="3 4" />
          <circle cx="24" cy="24" r="8" stroke={coral} strokeWidth="2.2" />
          <circle cx="24" cy="24" r="3" fill={coral} />
        </svg>
      );
    case 'pgt':
      return (
        <svg viewBox="0 0 48 48" className="w-16 h-16" fill="none" aria-hidden="true">
          <path d="M16 10C16 18 32 18 32 24C32 30 16 30 16 38" stroke={teal} strokeWidth="2.2" strokeLinecap="round" />
          <path d="M32 10C32 18 16 18 16 24C16 30 32 30 32 38" stroke={teal} strokeWidth="2.2" strokeLinecap="round" />
          <path d="M18 14H30M18 24H30M18 34H30" stroke={coral} strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    default:
      return null;
  }
}

export function Services({ data }: ServicesProps) {
  return (
    <section
      id="services"
      className="w-full bg-[var(--color-bg-main)] py-8 lg:py-14 overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 lg:mb-10">
          <div className="flex items-center justify-center gap-3">
            <span
              aria-hidden="true"
              className="h-[1.5px] w-8 bg-[var(--color-primary)] shrink-0"
            />
            <span className="text-xs sm:text-sm font-semibold tracking-[0.14em] uppercase text-[var(--color-primary)]">
              {data.eyebrow}
            </span>
            <span
              aria-hidden="true"
              className="h-[1.5px] w-8 bg-[var(--color-primary)] shrink-0"
            />
          </div>

          <h2 className="font-display-title text-3xl sm:text-4xl lg:text-[40px] font-bold text-[var(--color-heading)] mt-2.5 leading-tight">
            {data.titlePrefix}{' '}
            <span className="text-[var(--color-accent)]">
              {data.titleHighlight}
            </span>
          </h2>

          <p className="mt-3 text-sm sm:text-base text-[var(--color-text)] leading-relaxed">
            {data.description}
          </p>
        </div>

        {/* 4x2 Treatments Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {data.items.map((item, idx) => (
            <Link
              key={`${item.id}-${idx}`}
              href={item.href}
              className="group relative overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-card)] p-6 shadow-sm transition-all duration-300 hover:border-transparent hover:shadow-xl min-h-[215px] flex flex-col justify-between"
            >
              {/* Hover Background Photo + Teal Gradient Overlay */}
              <div className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <Image
                  src={item.hoverImage}
                  alt={item.hoverImageAlt}
                  fill
                  unoptimized
                  className="object-cover object-right"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#0d4a50] via-[#0d4a50]/90 to-[#0d4a50]/35" />
              </div>

              {/* Card Foreground Content */}
              <div className="relative z-10 flex flex-col h-full justify-between">
                <div>
                  <div className="mb-4 transition-all duration-300 group-hover:opacity-0 group-hover:h-0 group-hover:mb-0 overflow-hidden">
                    {renderTreatmentIcon(item.icon)}
                  </div>

                  <h3 className="text-lg font-bold text-[var(--color-heading)] group-hover:text-white transition-colors leading-snug">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm text-[var(--color-text)] group-hover:text-white/90 transition-colors leading-relaxed">
                    {item.description}
                  </p>
                </div>

                {/* Hover Action Arrow */}
                <div className="mt-4 w-10 h-10 rounded-full bg-[var(--color-accent)] text-white flex items-center justify-center opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 shrink-0">
                  <FiArrowRight size={18} />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
