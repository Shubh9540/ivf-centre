import Image from 'next/image';
import { FiAward, FiCheck } from 'react-icons/fi';
import { IvfCentreAboutUsData } from '@/types/templates.types';

interface AboutUsProps {
  data: IvfCentreAboutUsData;
}

export function AboutUs({ data }: AboutUsProps) {
  return (
    <section
      id="about"
      className="w-full bg-[var(--color-bg-main)] py-8 lg:py-14 overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-12">
          {/* Left Image Collage Column */}
          <div className="lg:col-span-6 min-w-0 relative">
            <div className="relative w-full">
              {/* Main Family Photo */}
              <div className="relative ml-6 sm:ml-10 aspect-[4/3] rounded-3xl overflow-hidden border-4 border-white shadow-lg bg-[var(--color-bg-soft)]">
                <Image
                  src={data.mainImage}
                  alt={data.mainImageAlt}
                  width={1200}
                  height={900}
                  unoptimized
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Floating Experience Badge (Top Left) */}
              <div className="absolute top-6 left-0 z-20 rounded-2xl bg-[var(--color-primary)] text-white px-5 py-5 shadow-xl border-4 border-white max-w-[164px] text-center">
                <FiAward size={36} className="mx-auto mb-2" />
                <p className="text-sm sm:text-base font-bold leading-snug">
                  {data.experienceValue} {data.experienceLabel}
                </p>
              </div>

              {/* Overlapping Inset Baby Feet Photo (Bottom Right) */}
              <div className="relative z-10 -mt-16 sm:-mt-24 ml-auto mr-3 sm:mr-6 w-[44%] sm:w-[40%] aspect-[4/3] rounded-2xl overflow-hidden border-4 border-white shadow-xl bg-[var(--color-bg-soft)]">
                <Image
                  src={data.insetImage}
                  alt={data.insetImageAlt}
                  width={1000}
                  height={750}
                  unoptimized
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Right Content Column */}
          <div className="lg:col-span-6 min-w-0">
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="h-[1.5px] w-8 bg-[var(--color-primary)] shrink-0"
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

            <p className="mt-4 text-base text-[var(--color-text)] leading-relaxed">
              {data.description}
            </p>

            {/* Bottom Bullets + Heart Illustration */}
            <div className="mt-7 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <ul className="space-y-3.5">
                {data.bullets.map((bullet, idx) => (
                  <li
                    key={`${bullet.id}-${idx}`}
                    className="flex items-center gap-3.5"
                  >
                    <span className="w-6 h-6 rounded-full bg-[var(--color-accent)] text-white flex items-center justify-center shrink-0">
                      <FiCheck size={14} strokeWidth={3} />
                    </span>
                    <span className="text-sm sm:text-base font-medium text-[var(--color-heading)]">
                      {bullet.label}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="flex items-center gap-6 shrink-0">
                <span
                  aria-hidden="true"
                  className="hidden sm:block h-20 w-px bg-[var(--color-border)]"
                />
                {/* Coral Heart with Baby Feet Icon */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 100 90"
                  className="w-28 h-28 text-[var(--color-accent)]"
                  fill="none"
                >
                  <path
                    d="M50 78 C24 61 10 46 10 29 C10 17 19 9 30 9 C38 9 45 14 50 21 C55 14 62 9 70 9 C81 9 90 17 90 29 C90 46 76 61 50 78 Z"
                    stroke="currentColor"
                    strokeWidth="2.5"
                  />
                  <ellipse cx="41" cy="44" rx="5.5" ry="9" transform="rotate(-12 41 44)" fill="currentColor" opacity="0.85" />
                  <ellipse cx="59" cy="44" rx="5.5" ry="9" transform="rotate(12 59 44)" fill="currentColor" opacity="0.85" />
                  <circle cx="35" cy="31" r="2" fill="currentColor" />
                  <circle cx="39.5" cy="29.5" r="1.8" fill="currentColor" />
                  <circle cx="44" cy="30.5" r="1.6" fill="currentColor" />
                  <circle cx="65" cy="31" r="2" fill="currentColor" />
                  <circle cx="60.5" cy="29.5" r="1.8" fill="currentColor" />
                  <circle cx="56" cy="30.5" r="1.6" fill="currentColor" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
