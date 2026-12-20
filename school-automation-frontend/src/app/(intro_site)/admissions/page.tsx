// src/app/(intro_site)/admissions/page.tsx
'use client';

import React, { useState, useRef } from 'react';
import Link from 'next/link';
import { useSchoolTheme, DEFAULT_INTRO_CONFIG } from '@/hooks/useSchoolTheme';
import { IntroNavbar } from '@/components/intro/IntroNavbar';
import { IntroFooter } from '@/components/intro/IntroFooter';
import { ScrollReveal } from '@/components/intro/ScrollReveal';
import { PageSkeleton } from '@/components/intro/PageSkeleton';
import { FeesCalculator } from '@/components/intro/FeesCalculator';
import { AssessmentBookingForm } from '@/components/intro/AssessmentBookingForm';
import { getMotifPatternSvg } from '@/utils/motifEngine';
import { formatNaira } from '@/utils/formatters';
import {
  FileCheck2,
  ClipboardList,
  CheckCircle2,
  LogIn,
  ChevronRight,
} from 'lucide-react';

export default function AdmissionsPage() {
  const {
    branding,
    palette,
    introConfig,
    admissionsConfig,
    minimumPaymentPercentage,
    isLoading,
  } = useSchoolTheme();

  const [selectedQuote, setSelectedQuote] = useState<{
    classId: string;
    className: string;
    residency: 'DAY' | 'BOARDING';
    estimatedTotal: number;
  } | null>(null);

  const bookingSectionRef = useRef<HTMLDivElement | null>(null);

  const handleProceedToBook = (selection: {
    classId: string;
    className: string;
    residency: 'DAY' | 'BOARDING';
    estimatedTotal: number;
  }) => {
    setSelectedQuote(selection);
    bookingSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  if (isLoading) return <PageSkeleton />;

  const config = introConfig || DEFAULT_INTRO_CONFIG;
  const primaryColor = palette.primary || branding.primaryColor;
  const textOnPrimary = palette.textOnPrimary || '#FFFFFF';
  const heroHeadlineColor = branding.headlineColor || textOnPrimary;
  const heroAccentColor = branding.headlineAccentColor || palette.accentText;
  const patternSvg = getMotifPatternSvg(branding.motif || 'collegiate-stripe', '#FFFFFF');

  return (
    <div className="min-h-screen flex flex-col bg-[#FBFBFD] text-slate-900">
      <IntroNavbar branding={branding} palette={palette} introConfig={config} />

      <main className="flex-1 w-full max-w-[1540px] mx-auto px-5 sm:px-8 lg:px-12 pt-5 pb-14 space-y-8 min-w-0">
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
          <span className="text-slate-900">Admissions</span>
        </nav>

        {/* Floating Rounded Hero Header */}
        <ScrollReveal>
          <section
            className="relative rounded-[28px] sm:rounded-[34px] overflow-hidden px-7 sm:px-12 lg:px-16 py-12 sm:py-18 shadow-[0_24px_56px_-24px_rgba(15,23,42,0.34)]"
            style={{
              background: `linear-gradient(135deg, ${primaryColor} 0%, ${palette.primaryHover} 100%)`,
              color: textOnPrimary,
            }}
          >
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-[0.08] pointer-events-none"
              style={{
                backgroundImage: `url("${patternSvg}")`,
                backgroundRepeat: 'repeat',
                backgroundSize: '40px 40px',
              }}
            />
            <div className="relative z-10 max-w-2xl space-y-3">
              <p className="text-[11px] font-semibold uppercase tracking-widest opacity-80 tabular-nums">
                {admissionsConfig.isOpen
                  ? `${admissionsConfig.academicSession} Admissions Open`
                  : `${admissionsConfig.academicSession} Admissions`}
              </p>
              <h1
                className="font-sans text-3xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.08]"
                style={{ color: heroHeadlineColor }}
              >
                Admissions, Fees &{' '}
                <span style={{ color: heroAccentColor }}>Assessment</span>
              </h1>
              <p className="text-xs sm:text-base opacity-88 leading-relaxed">
                Review transparent termly fees, check entry requirements, and schedule an entrance
                screening appointment for your ward.
              </p>
            </div>
          </section>
        </ScrollReveal>

        {/* Existing Families / Portal Login Card */}
        <ScrollReveal delayMs={50}>
          <div className="nx-surface p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <p
                className="text-[11px] font-semibold uppercase tracking-wider"
                style={{ color: palette.eyebrow }}
              >
                Already Enrolled?
              </p>
              <h2 className="font-sans text-lg sm:text-xl font-semibold tracking-tight text-slate-900">
                Access the Parent, Student & Staff Portal
              </h2>
              <p className="text-xs sm:text-sm max-w-xl" style={{ color: palette.mutedText }}>
                Sign in to view published results, settle school fees, and download official receipts.
              </p>
            </div>

            <Link
              href="/login"
              className="nx-press inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl text-xs font-semibold tracking-wide shrink-0 shadow-xs"
              style={{ backgroundColor: primaryColor, color: textOnPrimary }}
            >
              <LogIn className="w-4 h-4" />
              <span>Go to Portal Login</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </ScrollReveal>

        {/* Step-by-Step Procedure */}
        <ScrollReveal delayMs={60}>
          <section className="nx-surface p-6 sm:p-8 space-y-7">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-slate-100 pb-5">
              <div>
                <p
                  className="text-xs font-semibold uppercase tracking-wider flex items-center gap-1.5"
                  style={{ color: palette.eyebrow }}
                >
                  <ClipboardList className="w-3.5 h-3.5" /> Step-by-Step Guide
                </p>
                <h2 className="font-sans text-2xl font-semibold tracking-tight text-slate-900 mt-1">
                  Admission Procedure
                </h2>
              </div>
              <p className="text-xs sm:text-sm tabular-nums" style={{ color: palette.mutedText }}>
                Application Fee:{' '}
                <span className="font-semibold text-slate-900">
                  {formatNaira(admissionsConfig.applicationFormFee)}
                </span>
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {admissionsConfig.steps.map((step) => (
                <div
                  key={step.stepNumber}
                  className="p-5 sm:p-6 rounded-2xl bg-[#F8FAFC]/90 border border-slate-200/60 space-y-2.5"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className="h-8 w-8 rounded-xl text-xs font-semibold tabular-nums flex items-center justify-center"
                      style={{ backgroundColor: primaryColor, color: textOnPrimary }}
                    >
                      {String(step.stepNumber).padStart(2, '0')}
                    </span>
                    {step.timeline && (
                      <span
                        className="text-[11px] font-medium"
                        style={{ color: palette.mutedText }}
                      >
                        {step.timeline}
                      </span>
                    )}
                  </div>
                  <h3 className="font-sans text-sm font-semibold text-slate-900 tracking-tight">
                    {step.title}
                  </h3>
                  <p className="text-xs leading-relaxed" style={{ color: palette.mutedText }}>
                    {step.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-5 border-t border-slate-100 space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                <FileCheck2 className="w-4 h-4" style={{ color: palette.eyebrow }} />
                <span>Eligibility & Required Documents</span>
              </h3>
              <p
                className="text-xs sm:text-sm leading-relaxed bg-[#F8FAFC]/90 p-4 rounded-2xl border border-slate-200/60"
                style={{ color: palette.bodyText }}
              >
                {admissionsConfig.ageAndEligibilityNote}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {admissionsConfig.requiredDocuments.map((doc, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs text-slate-700">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{doc}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </ScrollReveal>

        {/* Interactive School Fees Calculator */}
        <ScrollReveal delayMs={70}>
          <FeesCalculator
            schoolName={branding.schoolName}
            admissionsConfig={admissionsConfig}
            minimumPaymentPercentage={minimumPaymentPercentage}
            onProceedToBook={handleProceedToBook}
          />
        </ScrollReveal>

        {/* Assessment & Interview Scheduling Form */}
        <ScrollReveal delayMs={70}>
          <div ref={bookingSectionRef} id="assessment-booking" className="scroll-mt-24">
            <AssessmentBookingForm
              key={selectedQuote ? `${selectedQuote.classId}-${selectedQuote.residency}` : 'default'}
              schoolName={branding.schoolName}
              admissionsConfig={admissionsConfig}
              selectedQuote={selectedQuote}
            />
          </div>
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