'use client';

import { useState, type FormEvent } from 'react';
import Image from 'next/image';
import {
  FiArrowRight,
  FiCalendar,
  FiCheckCircle,
  FiMail,
  FiMapPin,
  FiMessageSquare,
  FiPhone,
  FiPhoneCall,
  FiUser,
} from 'react-icons/fi';
import { IvfCentreContactData } from '@/types/templates.types';

interface ContactProps {
  data: IvfCentreContactData;
}

export function Contact({ data }: ContactProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  function handleReset() {
    setName('');
    setEmail('');
    setPhone('');
    setPreferredDate('');
    setMessage('');
    setSubmitted(false);
  }

  return (
    <section
      id="contact"
      className="w-full bg-[var(--color-bg-main)] py-8 lg:py-14 overflow-hidden"
    >
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
        {/* Centered Header */}
        <div className="text-center max-w-2xl mx-auto mb-8 lg:mb-10">
          <div className="flex items-center justify-center gap-3">
            <span
              aria-hidden="true"
              className="h-[1.5px] w-8 bg-[var(--color-accent)] shrink-0"
            />
            <span className="text-xs sm:text-sm font-semibold tracking-[0.14em] uppercase text-[var(--color-primary)]">
              {data.eyebrow}
            </span>
            <span
              aria-hidden="true"
              className="h-[1.5px] w-8 bg-[var(--color-accent)] shrink-0"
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

        {/* 3-Column Content Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8">
          {/* Left Doctor Image with Soft Peach Curved Corner Accents */}
          <div className="lg:col-span-4 relative flex justify-center">
            <div className="relative w-full max-w-[380px] lg:max-w-none">
              <div
                aria-hidden="true"
                className="absolute -top-4 -left-4 h-44 w-44 rounded-tl-[84px] rounded-tr-[40px] rounded-bl-[40px] bg-[#fbd5cc]/85"
              />
              <div
                aria-hidden="true"
                className="absolute -bottom-4 -right-4 h-40 w-40 rounded-br-[84px] rounded-tr-[40px] rounded-bl-[40px] bg-[#fbd5cc]/75"
              />
              <div className="relative aspect-[4/4.3] w-full rounded-tl-[72px] rounded-tr-3xl rounded-br-[72px] rounded-bl-3xl overflow-hidden border-[6px] border-white shadow-lg bg-[var(--color-bg-soft)]">
                <Image
                  src={data.image}
                  alt={data.imageAlt}
                  width={1000}
                  height={1080}
                  unoptimized
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Middle Contact Info Stack */}
          <div className="lg:col-span-3 divide-y divide-[var(--color-border)]">
            <div className="flex items-start gap-4 pb-5">
              <div className="w-12 h-12 rounded-xl bg-[var(--color-bg-soft)] text-[var(--color-primary-deep)] flex items-center justify-center shrink-0">
                <FiMapPin size={22} />
              </div>
              <div className="min-w-0">
                <h3 className="text-base font-bold text-[var(--color-heading)]">
                  {data.addressLabel}
                </h3>
                <p className="mt-1 text-sm text-[var(--color-text)] leading-relaxed">
                  {data.address}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4 py-5">
              <div className="w-12 h-12 rounded-xl bg-[var(--color-bg-soft)] text-[var(--color-primary-deep)] flex items-center justify-center shrink-0">
                <FiPhoneCall size={22} />
              </div>
              <div className="min-w-0">
                <h3 className="text-base font-bold text-[var(--color-heading)]">
                  {data.callLabel}
                </h3>
                <a
                  href={data.phoneHref}
                  className="mt-1 inline-block text-sm text-[var(--color-text)] hover:text-[var(--color-primary)] transition-colors"
                >
                  {data.phone}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4 pt-5">
              <div className="w-12 h-12 rounded-xl bg-[var(--color-bg-soft)] text-[var(--color-primary-deep)] flex items-center justify-center shrink-0">
                <FiMail size={22} />
              </div>
              <div className="min-w-0">
                <h3 className="text-base font-bold text-[var(--color-heading)]">
                  {data.emailLabel}
                </h3>
                <a
                  href={data.emailHref}
                  className="mt-1 inline-block text-sm text-[var(--color-text)] hover:text-[var(--color-primary)] transition-colors break-all"
                >
                  {data.email}
                </a>
              </div>
            </div>
          </div>

          {/* Right Form Card */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-[var(--color-bg-soft)] p-6 sm:p-8 shadow-sm border border-[var(--color-border)]/70">
              {submitted ? (
                <div className="py-10 text-center space-y-4">
                  <div className="w-14 h-14 mx-auto rounded-full bg-[var(--color-primary)]/10 text-[var(--color-primary)] flex items-center justify-center">
                    <FiCheckCircle size={30} />
                  </div>
                  <h3 className="text-xl font-bold text-[var(--color-heading)]">
                    {data.successTitle}
                  </h3>
                  <p className="text-sm text-[var(--color-text)] max-w-sm mx-auto leading-relaxed">
                    {data.successMessage}
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex items-center gap-2 rounded-xl bg-[var(--color-accent)] px-6 py-3 text-sm font-semibold text-white shadow-sm hover:opacity-95 transition-opacity"
                  >
                    {data.resetLabel}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <h3 className="font-display-title text-xl sm:text-2xl font-bold text-[var(--color-heading)]">
                    {data.formTitle}
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <label className="relative block">
                      <span className="sr-only">{data.namePlaceholder}</span>
                      <FiUser
                        size={16}
                        className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)]"
                      />
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder={data.namePlaceholder}
                        className="w-full rounded-xl border border-[var(--color-border)] bg-white py-3 pl-10 pr-3.5 text-sm text-[var(--color-heading)] placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-primary)] focus:outline-none"
                      />
                    </label>

                    <label className="relative block">
                      <span className="sr-only">{data.emailPlaceholder}</span>
                      <FiMail
                        size={16}
                        className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)]"
                      />
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={data.emailPlaceholder}
                        className="w-full rounded-xl border border-[var(--color-border)] bg-white py-3 pl-10 pr-3.5 text-sm text-[var(--color-heading)] placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-primary)] focus:outline-none"
                      />
                    </label>

                    <label className="relative block">
                      <span className="sr-only">{data.phonePlaceholder}</span>
                      <FiPhone
                        size={16}
                        className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)]"
                      />
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder={data.phonePlaceholder}
                        className="w-full rounded-xl border border-[var(--color-border)] bg-white py-3 pl-10 pr-3.5 text-sm text-[var(--color-heading)] placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-primary)] focus:outline-none"
                      />
                    </label>

                    <label className="relative block">
                      <span className="sr-only">{data.datePlaceholder}</span>
                      <FiCalendar
                        size={16}
                        className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)]"
                      />
                      <input
                        type="text"
                        onFocus={(e) => {
                          e.currentTarget.type = 'date';
                        }}
                        onBlur={(e) => {
                          if (!e.currentTarget.value) {
                            e.currentTarget.type = 'text';
                          }
                        }}
                        value={preferredDate}
                        onChange={(e) => setPreferredDate(e.target.value)}
                        placeholder={data.datePlaceholder}
                        className="w-full rounded-xl border border-[var(--color-border)] bg-white py-3 pl-10 pr-3.5 text-sm text-[var(--color-heading)] placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-primary)] focus:outline-none"
                      />
                    </label>
                  </div>

                  <label className="relative block">
                    <span className="sr-only">{data.messagePlaceholder}</span>
                    <FiMessageSquare
                      size={16}
                      className="pointer-events-none absolute left-3.5 top-3.5 text-[var(--color-text-muted)]"
                    />
                    <textarea
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={data.messagePlaceholder}
                      className="w-full rounded-xl border border-[var(--color-border)] bg-white py-3 pl-10 pr-3.5 text-sm text-[var(--color-heading)] placeholder:text-[var(--color-text-muted)] focus:border-[var(--color-primary)] focus:outline-none resize-none"
                    />
                  </label>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--color-accent)] py-3.5 px-6 text-sm sm:text-base font-semibold text-white shadow-sm transition-opacity hover:opacity-95"
                  >
                    <span>{data.submitLabel}</span>
                    <FiArrowRight size={17} />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
