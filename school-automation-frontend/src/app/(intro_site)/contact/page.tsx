// src/app/(intro_site)/contact/page.tsx
'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useSchoolTheme, DEFAULT_INTRO_CONFIG } from '@/hooks/useSchoolTheme';
import { IntroNavbar } from '@/components/intro/IntroNavbar';
import { IntroFooter } from '@/components/intro/IntroFooter';
import { ScrollReveal } from '@/components/intro/ScrollReveal';
import { PageSkeleton } from '@/components/intro/PageSkeleton';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Navigation,
  Send,
  CheckCircle2,
  User,
} from 'lucide-react';

export default function ContactPage() {
  const { branding, palette, introConfig, isLoading } = useSchoolTheme();

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Admissions Inquiry');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (isLoading) return <PageSkeleton />;

  const config = introConfig || DEFAULT_INTRO_CONFIG;
  const primaryColor = palette.primary || branding.primaryColor;
  const textOnPrimary = palette.textOnPrimary || '#FFFFFF';
  const contactPhone = config.contactPhone || '';
  const contactEmail = config.contactEmail || '';

  const mapQuery = encodeURIComponent(
    `${branding.schoolName || ''} ${config.address || 'Nigeria'}`.trim()
  );
  const mapSrc =
    config.mapEmbedUrl ||
    `https://maps.google.com/maps?q=${mapQuery}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${mapQuery}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FBFBFD] text-slate-900">
      <IntroNavbar branding={branding} palette={palette} introConfig={config} />

      <main className="flex-1 w-full max-w-[1540px] mx-auto px-5 sm:px-8 lg:px-12 pt-5 pb-16 sm:pb-24 space-y-8 sm:space-y-10">
        {/* Breadcrumb Trail */}
        <nav
          aria-label="Breadcrumb"
          className="text-[11px] font-medium flex items-center gap-1.5"
          style={{ color: palette.mutedText }}
        >
          <Link href="/" className="hover:underline">
            Home
          </Link>
          <span>/</span>
          <span className="text-slate-900">Contact</span>
        </nav>

        {/* Top Row: "Get In Touch" + Brand-Tinted Info Cards */}
        <ScrollReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-center space-y-3 py-2">
              <p
                className="text-[11px] font-semibold uppercase tracking-widest"
                style={{ color: palette.eyebrow }}
              >
                Contact & Directions
              </p>
              <h1 className="font-sans text-4xl sm:text-5xl font-semibold tracking-[-0.03em] text-slate-900 leading-[1.06]">
                Get In{' '}
                <span style={{ color: palette.eyebrow }}>Touch</span>
              </h1>
              <p
                className="text-sm leading-relaxed max-w-md"
                style={{ color: palette.mutedText }}
              >
                Have questions about admissions, campus visits, or student welfare? Reach our
                administrative team directly — we are glad to help.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="nx-surface p-6 space-y-3">
                <div
                  className="h-10 w-10 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: palette.primarySubtle, color: palette.eyebrow }}
                >
                  <MapPin className="w-5 h-5" />
                </div>
                <h2 className="text-sm font-semibold text-slate-900">Our Address</h2>
                <p className="text-xs sm:text-sm leading-relaxed" style={{ color: palette.mutedText }}>
                  {config.address}
                </p>
              </div>

              <div className="nx-surface p-6 space-y-3">
                <div
                  className="h-10 w-10 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: palette.primarySubtle, color: palette.eyebrow }}
                >
                  <Phone className="w-5 h-5" />
                </div>
                <h2 className="text-sm font-semibold text-slate-900">Our Contact Info</h2>
                <div className="space-y-1 text-xs sm:text-sm" style={{ color: palette.mutedText }}>
                  {contactPhone && (
                    <a
                      href={`tel:${contactPhone.replace(/\s+/g, '')}`}
                      className="block hover:text-slate-900 tabular-nums"
                    >
                      {contactPhone}
                    </a>
                  )}
                  {contactEmail && (
                    <a
                      href={`mailto:${contactEmail}`}
                      className="block hover:text-slate-900 break-all"
                    >
                      {contactEmail}
                    </a>
                  )}
                  {config.officeHours && (
                    <p className="text-xs opacity-80 pt-1 inline-flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" /> {config.officeHours}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Full-Width Rounded Interactive Map + Floating Directions Button */}
        <ScrollReveal delayMs={70}>
          <div className="relative h-80 sm:h-105 w-full rounded-[28px] sm:rounded-[34px] overflow-hidden border border-slate-200/80 shadow-[0_22px_50px_-24px_rgba(15,23,42,0.18)] bg-slate-100">
            <iframe
              title={`${branding.schoolName} Location Map`}
              src={mapSrc}
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />

            <a
              href={directionsUrl}
              target="_blank"
              rel="noreferrer"
              className="nx-press absolute bottom-5 left-5 inline-flex items-center gap-2 px-5 py-3 rounded-2xl text-xs sm:text-sm font-semibold shadow-lg backdrop-blur-xl"
              style={{
                backgroundColor: primaryColor,
                color: textOnPrimary,
              }}
            >
              <Navigation className="w-4 h-4" />
              <span>Get Directions</span>
            </a>
          </div>
        </ScrollReveal>

        {/* Inquiry Form Section */}
        <ScrollReveal delayMs={90}>
          <section className="nx-surface p-7 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-3">
              <p
                className="text-xs font-semibold uppercase tracking-widest"
                style={{ color: palette.eyebrow }}
              >
                Send an Inquiry
              </p>
              <h2 className="font-sans text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">
                Speak With Admissions
              </h2>
              <p
                className="text-xs sm:text-sm leading-relaxed max-w-sm"
                style={{ color: palette.mutedText }}
              >
                Interested in touring the campus, transferring a ward, or confirming fee schedules?
                Leave a message and our office will respond promptly.
              </p>
            </div>

            <div className="lg:col-span-7">
              {submitted ? (
                <div className="rounded-2xl bg-emerald-50/85 border border-emerald-200/70 p-8 text-center space-y-3">
                  <CheckCircle2 className="w-10 h-10 text-emerald-600 mx-auto" />
                  <h3 className="font-sans text-lg font-semibold text-slate-900">
                    Inquiry Received
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto">
                    Thank you, {fullName}. Our administrative desk at {branding.schoolName} will
                    contact you via {email || phone}.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFullName('');
                      setEmail('');
                      setPhone('');
                      setMessage('');
                    }}
                    className="nx-press mt-2 px-5 py-2.5 rounded-2xl text-xs font-semibold cursor-pointer"
                    style={{ backgroundColor: primaryColor, color: textOnPrimary }}
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="contact-name" className="text-xs font-semibold text-slate-700">
                        Full Name
                      </label>
                      <div className="relative">
                        <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                        <input
                          id="contact-name"
                          type="text"
                          required
                          placeholder="Enter your full name"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          className="w-full pl-10 pr-4 py-3 rounded-2xl bg-[#F8FAFC] border border-slate-200/80 text-xs sm:text-sm outline-none focus:bg-white focus:border-slate-400 transition-colors"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="contact-subject" className="text-xs font-semibold text-slate-700">
                        Topic
                      </label>
                      <select
                        id="contact-subject"
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        className="w-full px-4 py-3 rounded-2xl bg-[#F8FAFC] border border-slate-200/80 text-xs sm:text-sm outline-none focus:bg-white focus:border-slate-400 transition-colors"
                      >
                        <option>Admissions Inquiry</option>
                        <option>Campus Visit & Tour</option>
                        <option>Tuition & Bursary</option>
                        <option>Boarding & Welfare</option>
                        <option>General Feedback</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="contact-email" className="text-xs font-semibold text-slate-700">
                        Email Address
                      </label>
                      <div className="relative">
                        <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                        <input
                          id="contact-email"
                          type="email"
                          required
                          placeholder="parent@example.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full pl-10 pr-4 py-3 rounded-2xl bg-[#F8FAFC] border border-slate-200/80 text-xs sm:text-sm outline-none focus:bg-white focus:border-slate-400 transition-colors"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="contact-phone" className="text-xs font-semibold text-slate-700">
                        Phone Number
                      </label>
                      <div className="relative">
                        <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                        <input
                          id="contact-phone"
                          type="tel"
                          required
                          placeholder="0803 123 4567"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="w-full pl-10 pr-4 py-3 rounded-2xl bg-[#F8FAFC] border border-slate-200/80 text-xs sm:text-sm outline-none focus:bg-white focus:border-slate-400 transition-colors tabular-nums"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="contact-message" className="text-xs font-semibold text-slate-700">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      placeholder="Write your question about admissions, fees, or campus visits..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full px-4 py-3 rounded-2xl bg-[#F8FAFC] border border-slate-200/80 text-xs sm:text-sm outline-none focus:bg-white focus:border-slate-400 transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="nx-press w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl text-xs sm:text-sm font-semibold shadow-sm cursor-pointer"
                    style={{ backgroundColor: primaryColor, color: textOnPrimary }}
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Message</span>
                  </button>
                </form>
              )}
            </div>
          </section>
        </ScrollReveal>
      </main>

      <IntroFooter
        branding={branding}
        palette={palette}
        introConfig={config}
        showCtaBanner={false}
      />
    </div>
  );
}