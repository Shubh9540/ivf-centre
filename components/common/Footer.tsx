import Image from 'next/image';
import Link from 'next/link';
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaTiktok,
  FaYoutube,
} from 'react-icons/fa';
import { FiChevronRight, FiMail, FiMapPin, FiPhoneCall } from 'react-icons/fi';
import { FooterData, SocialLinkItem } from '@/types/templates.types';

interface FooterProps {
  data: FooterData;
}

function SocialIcon({ platform }: { platform: SocialLinkItem['platform'] }) {
  switch (platform) {
    case 'facebook':
      return <FaFacebookF size={14} />;
    case 'instagram':
      return <FaInstagram size={15} />;
    case 'linkedin':
      return <FaLinkedinIn size={14} />;
    case 'youtube':
      return <FaYoutube size={15} />;
    default:
      return <FaTiktok size={14} />;
  }
}

export function Footer({ data }: FooterProps) {
  return (
    <footer className="relative w-full bg-[#08393e] text-white/85 pt-12 pb-8 overflow-hidden">
      {/* Bottom-left subtle curved wave */}
      <svg
        aria-hidden="true"
        viewBox="0 0 600 120"
        className="pointer-events-none select-none absolute bottom-0 left-0 w-[420px] max-w-[60vw] text-white/[0.04]"
        fill="currentColor"
      >
        <path d="M0,20 C160,90 360,30 600,100 L600,120 L0,120 Z" />
      </svg>

      {/* Right-edge subtle mother & baby silhouette watermark */}
      <svg
        aria-hidden="true"
        viewBox="0 0 220 260"
        className="pointer-events-none select-none absolute right-2 bottom-10 h-56 w-auto text-white/[0.05]"
        fill="currentColor"
      >
        <path d="M135 28 C105 28 85 52 88 82 C90 105 104 120 112 135 C92 142 75 162 72 190 C70 212 82 232 98 242 L176 242 C188 218 192 185 182 156 C174 134 162 118 166 92 C170 58 160 28 135 28 Z" />
      </svg>

      <div className="relative z-10 max-w-[1280px] mx-auto px-4 lg:px-8">
        {/* Top Grid: 4 Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Column 1: Footer Logo + Tagline */}
          <div className="lg:col-span-4">
            <Link href="/" className="inline-block">
              <Image
                src={data.logo}
                alt={data.logoAlt}
                width={420}
                height={120}
                unoptimized
                className="h-16 sm:h-20 lg:h-[92px] w-auto object-contain"
              />
            </Link>

            <p className="text-[15px] leading-relaxed text-white/80 mt-4 max-w-xs">
              {data.description}
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display-title text-lg font-bold text-white">
              {data.quickLinksTitle}
            </h3>
            <div
              aria-hidden="true"
              className="w-8 h-[2px] bg-[var(--color-accent)] mt-2 mb-5"
            />
            <ul className="space-y-3 text-[15px]">
              {data.quickLinks.map((item, idx) => (
                <li key={`${item.id}-${idx}`}>
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-2 text-white/80 hover:text-white transition-colors"
                  >
                    <FiChevronRight
                      size={15}
                      className="text-[var(--color-accent)] shrink-0"
                    />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Support */}
          <div className="lg:col-span-3">
            <h3 className="font-display-title text-lg font-bold text-white">
              {data.moreLinksTitle}
            </h3>
            <div
              aria-hidden="true"
              className="w-8 h-[2px] bg-[var(--color-accent)] mt-2 mb-5"
            />
            <ul className="space-y-3 text-[15px]">
              {data.moreLinks.map((item, idx) => (
                <li key={`${item.id}-${idx}`}>
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-2 text-white/80 hover:text-white transition-colors"
                  >
                    <FiChevronRight
                      size={15}
                      className="text-[var(--color-accent)] shrink-0"
                    />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Get in Touch */}
          <div className="lg:col-span-3 lg:border-l lg:border-white/10 lg:pl-8">
            <h3 className="font-display-title text-lg font-bold text-white">
              {data.contactInfoTitle}
            </h3>
            <div
              aria-hidden="true"
              className="w-8 h-[2px] bg-[var(--color-accent)] mt-2 mb-5"
            />
            <div className="space-y-4 text-[15px]">
              <div className="flex items-start gap-3">
                <span className="w-9 h-9 rounded-full bg-white/10 text-[var(--color-accent)] flex items-center justify-center shrink-0">
                  <FiMapPin size={16} />
                </span>
                <span className="text-white/80 leading-snug pt-1">
                  {data.address}
                </span>
              </div>

              <a
                href={data.phoneHref}
                className="group flex items-center gap-3"
              >
                <span className="w-9 h-9 rounded-full bg-white/10 text-[var(--color-accent)] flex items-center justify-center shrink-0 transition-colors group-hover:bg-[var(--color-accent)] group-hover:text-white">
                  <FiPhoneCall size={15} />
                </span>
                <span className="text-white/80 group-hover:text-white transition-colors">
                  {data.phone}
                </span>
              </a>

              <a
                href={data.emailHref}
                className="group flex items-center gap-3"
              >
                <span className="w-9 h-9 rounded-full bg-white/10 text-[var(--color-accent)] flex items-center justify-center shrink-0 transition-colors group-hover:bg-[var(--color-accent)] group-hover:text-white">
                  <FiMail size={15} />
                </span>
                <span className="text-white/80 group-hover:text-white transition-colors break-all">
                  {data.email}
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Social Bar */}
        <div className="mt-10 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-white/75 text-center sm:text-left">
            {data.copyright} | {data.poweredByPrefix}{' '}
            <a
              href={data.poweredByHref}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-white hover:text-[var(--color-accent)] underline underline-offset-2 transition-colors"
            >
              {data.poweredByLabel}
            </a>
          </p>

          <div className="flex items-center gap-3">
            <span className="text-sm text-white/75">{data.followLabel}</span>
            <div className="flex items-center gap-2">
              {data.socialLinks.map((social, idx) => (
                <a
                  key={`${social.id}-${idx}`}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                  className="w-8 h-8 rounded-full bg-white/10 text-white flex items-center justify-center hover:bg-[var(--color-accent)] transition-colors"
                >
                  <SocialIcon platform={social.platform} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
