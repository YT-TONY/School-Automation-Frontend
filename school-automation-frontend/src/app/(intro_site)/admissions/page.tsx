// src/app/(intro_site)/admissions/page.tsx
'use client';

import React, { useState, useRef } from 'react';
import Link from 'next/link';
import { useSchoolTheme, DEFAULT_INTRO_CONFIG } from '@/hooks/useSchoolTheme';
import { IntroNavbar } from '@/components/intro/IntroNavbar';
import { IntroFooter } from '@/components/intro/IntroFooter';
import { ScrollReveal } from '@/components/intro/ScrollReveal';
import { SchoolCrestLoader } from '@/components/ui/SchoolCrestLoader';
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

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#FBFBFD] flex items-center justify-center">
        <SchoolCrestLoader
          schoolName={branding.schoolName || 'School Portal'}
          logoUrl={branding.logoUrl}
          primaryColor={palette.primary}
          accentColor={branding.accentColor}
          variant="light"
          message="Loading admissions..."
        />
      </div>
    );
  }

  const config = introConfig || DEFAULT_INTRO_CONFIG;
  const primaryColor = palette.primary || branding.primaryColor;
  const textOnPrimary = palette.textOnPrimary || '#FFFFFF';
  const patternSvg = getMotifPatternSvg(branding.motif || 'collegiate-stripe', '#FFFFFF');

  return (
    <div className="min-h-screen flex flex-col bg-[#FBFBFD] text-slate-900">
      <IntroNavbar branding={branding} palette={palette} introConfig={config} />

      {/* Floating Rounded Hero Header (No Star / No Pill) */}
      <section className="max-w-7xl w-full mx-auto px-4 sm:px-6 pt-6 sm:pt-8">
        <div
          className="relative rounded-[28px] sm:rounded-[34px] overflow-hidden px-7 sm:px-12 lg:px-16 py-14 sm:py-20 shadow-[0_24px_56px_-24px_rgba(15,23,42,0.34)]"
          style={{ backgroundColor: primaryColor, color: textOnPrimary }}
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
            <p className="text-xs font-semibold uppercase tracking-widest opacity-80 tabular-nums">
              {admissionsConfig.isOpen
                ? `${admissionsConfig.academicSession} Admissions Open`
                : `${admissionsConfig.academicSession} Admissions`}
            </p>
            <h1 className="font-sans text-3xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.08]">
              Admissions, Fees & Assessment
            </h1>
            <p className="text-xs sm:text-base opacity-88 leading-relaxed">
              Review transparent termly fees, check entry requirements, and schedule an entrance
              screening appointment for your ward.
            </p>
          </div>
        </div>
      </section>

      {/* Main Workspace */}
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8 w-full min-w-0">
        {/* Existing Families / Portal Login Card */}
        <ScrollReveal>
          <div className="bg-white/90 backdrop-blur-xl border border-slate-200/70 rounded-3xl p-6 sm:p-7 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <p
                className="text-[11px] font-semibold uppercase tracking-wider"
                style={{ color: primaryColor }}
              >
                Already Enrolled?
              </p>
              <h2 className="font-sans text-lg sm:text-xl font-semibold tracking-tight text-slate-900">
                Access the Parent, Student & Staff Portal
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 max-w-xl">
                Sign in to view published results, settle school fees, and download official receipts.
              </p>
            </div>

            <Link
              href="/login"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl text-xs font-semibold tracking-wide shrink-0 shadow-xs transition-all duration-200 hover:-translate-y-0.5"
              style={{ backgroundColor: primaryColor, color: textOnPrimary }}
            >
              <LogIn className="w-4 h-4" />
              <span>Go to Portal Login</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </ScrollReveal>

        {/* Clean Step-by-Step Procedure (Tabular Numbers, Zero Pill Clutter) */}
        <ScrollReveal delayMs={60}>
          <section className="rounded-3xl bg-white border border-slate-200/70 shadow-xs p-6 sm:p-8 space-y-7">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-slate-100 pb-5">
              <div>
                <p
                  className="text-xs font-semibold uppercase tracking-wider flex items-center gap-1.5"
                  style={{ color: primaryColor }}
                >
                  <ClipboardList className="w-3.5 h-3.5" /> Step-by-Step Guide
                </p>
                <h2 className="font-sans text-2xl font-semibold tracking-tight text-slate-900 mt-1">
                  Admission Procedure
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-slate-500 tabular-nums">
                Application Fee:{' '}
                <span className="font-semibold text-slate-900">
                  {formatNaira(admissionsConfig.applicationFormFee)}
                </span>
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {admissionsConfig.steps.map((step) => (
                <div
                  key={step.stepNumber}
                  className="p-5 sm:p-6 rounded-2xl bg-[#F8FAFC] border border-slate-200/60 space-y-2.5"
                >
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className="h-8 w-8 rounded-xl text-xs font-semibold tabular-nums flex items-center justify-center"
                      style={{ backgroundColor: primaryColor, color: textOnPrimary }}
                    >
                      {String(step.stepNumber).padStart(2, '0')}
                    </span>
                    {step.timeline && (
                      <span className="text-[11px] font-medium text-slate-500">
                        {step.timeline}
                      </span>
                    )}
                  </div>
                  <h3 className="font-sans text-sm font-semibold text-slate-900 tracking-tight">
                    {step.title}
                  </h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{step.description}</p>
                </div>
              ))}
            </div>

            <div className="pt-5 border-t border-slate-100 space-y-3">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                <FileCheck2 className="w-4 h-4" style={{ color: primaryColor }} />
                <span>Eligibility & Required Documents</span>
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed bg-[#F8FAFC] p-4 rounded-2xl border border-slate-200/60">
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
        <ScrollReveal delayMs={80}>
          <FeesCalculator
            schoolName={branding.schoolName}
            admissionsConfig={admissionsConfig}
            minimumPaymentPercentage={minimumPaymentPercentage}
            onProceedToBook={handleProceedToBook}
          />
        </ScrollReveal>

        {/* Assessment & Interview Scheduling Form */}
        <ScrollReveal delayMs={80}>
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