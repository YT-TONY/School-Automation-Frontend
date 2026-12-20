// src/app/(intro_site)/contact/page.tsx
'use client';

import React, { useState } from 'react';
import { useSchoolTheme, DEFAULT_INTRO_CONFIG } from '@/hooks/useSchoolTheme';
import { IntroNavbar } from '@/components/intro/IntroNavbar';
import { IntroFooter } from '@/components/intro/IntroFooter';
import { ScrollReveal } from '@/components/intro/ScrollReveal';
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
  const { branding, palette, introConfig } = useSchoolTheme();
  const config = introConfig || DEFAULT_INTRO_CONFIG;

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Admissions Inquiry');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const primaryColor = palette.primary || branding.primaryColor;
  const textOnPrimary = palette.textOnPrimary || '#FFFFFF';

  const mapQuery = encodeURIComponent(
    `${branding.schoolName || ''} ${config.address || 'Nigeria'}`.trim()
  );
  const mapSrc =
    (config as { mapEmbedUrl?: string }).mapEmbedUrl ||
    `https://maps.google.com/maps?q=${mapQuery}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${mapQuery}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FBFBFD] text-slate-900">
      <IntroNavbar branding={branding} palette={palette} introConfig={config} />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 pt-12 sm:pt-16 pb-16 sm:pb-24 space-y-10 sm:space-y-12">
        {/* Top Row: "Get In Touch" + Inline Address & Contact Info */}
        <ScrollReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <div className="lg:col-span-5 space-y-3">
              <h1 className="font-sans text-4xl sm:text-5xl font-semibold tracking-[-0.03em] text-slate-900">
                Get In Touch
              </h1>
              <p className="text-sm text-slate-500 leading-relaxed max-w-md">
                Have questions about admissions, campus visits, or student welfare? Reach our
                administrative team directly — we are glad to help.
              </p>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 lg:justify-items-end">
              <div className="space-y-2.5 w-full max-w-xs">
                <div
                  className="h-10 w-10 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: palette.primarySubtle, color: primaryColor }}
                >
                  <MapPin className="w-5 h-5" />
                </div>
                <h2 className="text-sm font-semibold text-slate-900">Our Address</h2>
                <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                  {config.address}
                </p>
              </div>

              <div className="space-y-2.5 w-full max-w-xs">
                <div
                  className="h-10 w-10 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: palette.primarySubtle, color: primaryColor }}
                >
                  <Phone className="w-5 h-5" />
                </div>
                <h2 className="text-sm font-semibold text-slate-900">Our Contact Info</h2>
                <div className="space-y-1 text-xs sm:text-sm text-slate-500">
                  <a
                    href={`tel:${config.contactPhone.replace(/\s+/g, '')}`}
                    className="block hover:text-slate-900 tabular-nums"
                  >
                    {config.contactPhone}
                  </a>
                  <a
                    href={`mailto:${config.contactEmail}`}
                    className="block hover:text-slate-900 break-all"
                  >
                    {config.contactEmail}
                  </a>
                  {config.officeHours && (
                    <p className="text-xs text-slate-400 pt-1 inline-flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5" /> {config.officeHours}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Full-Width Rounded Interactive Map + Floating Glass Directions Button */}
        <ScrollReveal delayMs={80}>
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
              className="absolute bottom-5 left-5 inline-flex items-center gap-2 px-5 py-3 rounded-2xl text-xs sm:text-sm font-semibold shadow-lg backdrop-blur-xl transition-transform duration-200 hover:-translate-y-0.5"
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

        {/* Inquiry Form Section (Matching Reference Bottom Grid) */}
        <ScrollReveal delayMs={100}>
          <section className="rounded-4xl bg-white border border-slate-200/70 shadow-xs p-7 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-3">
              <p
                className="text-xs font-semibold uppercase tracking-widest"
                style={{ color: primaryColor }}
              >
                Send an Inquiry
              </p>
              <h2 className="font-sans text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">
                Speak With Admissions
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 leading-relaxed max-w-sm">
                Interested in touring the campus, transferring a ward, or confirming fee schedules?
                Leave a message and our office will respond promptly.
              </p>
            </div>

            <div className="lg:col-span-7">
              {submitted ? (
                <div className="rounded-2xl bg-emerald-50/80 border border-emerald-200/70 p-8 text-center space-y-3">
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
                    className="mt-2 px-5 py-2.5 rounded-2xl text-xs font-semibold cursor-pointer"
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
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl text-xs sm:text-sm font-semibold shadow-sm transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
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