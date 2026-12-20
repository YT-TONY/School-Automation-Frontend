// src/app/(intro_site)/admissions/page.tsx
'use client';

import React, { useState, useRef } from 'react';
import Link from 'next/link';
import { useSchoolTheme, DEFAULT_INTRO_CONFIG } from '@/hooks/useSchoolTheme';
import { IntroNavbar } from '@/components/intro/IntroNavbar';
import { IntroFooter } from '@/components/intro/IntroFooter';
import { SchoolCrestLoader } from '@/components/ui/SchoolCrestLoader';
import { FeesCalculator } from '@/components/intro/FeesCalculator';
import { AssessmentBookingForm } from '@/components/intro/AssessmentBookingForm';
import { Card } from '@/components/ui/Card';
import { getMotifPatternSvg } from '@/utils/motifEngine';
import { formatNaira } from '@/utils/formatters';
import {
  FileCheck2,
  ClipboardList,
  CheckCircle2,
  Sparkles,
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
      <div className="min-h-screen bg-white flex items-center justify-center">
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
  const accentColor = branding.accentColor || '#D97706';
  const patternSvg = getMotifPatternSvg(branding.motif || 'collegiate-stripe', '#FFFFFF');

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-slate-900">
      <IntroNavbar branding={branding} palette={palette} introConfig={config} />

      {/* Admissions Hero Banner */}
      <section
        className="relative overflow-hidden py-14 sm:py-20 px-4 sm:px-6"
        style={{ backgroundColor: primaryColor, color: textOnPrimary }}
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-[0.09] pointer-events-none"
          style={{
            backgroundImage: `url("${patternSvg}")`,
            backgroundRepeat: 'repeat',
            backgroundSize: '40px 40px',
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/15 backdrop-blur-xs text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" style={{ color: accentColor }} />
            <span>
              {admissionsConfig.isOpen
                ? `${admissionsConfig.academicSession} Admissions Now Open`
                : `${admissionsConfig.academicSession} Admissions`}
            </span>
          </div>
          <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight">
            Admissions, Fees & Entrance Assessment
          </h1>
          <p className="text-xs sm:text-sm opacity-90 max-w-2xl leading-relaxed">
            Explore our transparent termly fee breakdown, review entry requirements, and schedule an
            entrance screening appointment for your ward.
          </p>
        </div>
      </section>

      {/* Main Admissions Workspace */}
      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8 w-full min-w-0">
        {/* Existing Families / Portal Access Card */}
        <div className="bg-white border border-slate-200/80 rounded-2xl p-5 sm:p-6 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <p
              className="text-[11px] font-bold uppercase tracking-wider"
              style={{ color: primaryColor }}
            >
              Already Enrolled?
            </p>
            <h2 className="font-serif text-lg sm:text-xl font-bold text-slate-900">
              Access the Parent, Student & Staff Portal
            </h2>
            <p className="text-xs text-slate-500 max-w-xl">
              Sign in to view published results, settle school fees, and download official receipts.
            </p>
          </div>

          <Link
            href="/login"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-xs font-bold tracking-wide shrink-0 shadow-xs hover:brightness-95 transition-all"
            style={{ backgroundColor: primaryColor, color: textOnPrimary }}
          >
            <LogIn className="w-4 h-4" />
            <span>Go to Portal Login</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Dynamic Admission Process Steps */}
        <Card className="p-6 sm:p-8 space-y-6 bg-white border border-slate-200/80">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <div>
              <span
                className="text-xs font-bold uppercase tracking-wider flex items-center gap-1.5"
                style={{ color: primaryColor }}
              >
                <ClipboardList className="w-3.5 h-3.5" /> Step-by-Step Guide
              </span>
              <h2 className="font-serif text-2xl font-bold text-slate-900 mt-1">
                Admission Procedure
              </h2>
            </div>
            <span
              className="text-xs font-semibold px-3 py-1.5 rounded-full border self-start sm:self-auto"
              style={{
                backgroundColor: palette.primarySubtle,
                color: primaryColor,
                borderColor: palette.primaryBorder,
              }}
            >
              Application Fee: {formatNaira(admissionsConfig.applicationFormFee)}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {admissionsConfig.steps.map((step) => (
              <div
                key={step.stepNumber}
                className="p-4 sm:p-5 rounded-2xl bg-slate-50/80 border border-slate-200/70 space-y-2"
              >
                <div className="flex items-center justify-between">
                  <span
                    className="h-7 w-7 rounded-lg text-xs font-extrabold flex items-center justify-center"
                    style={{ backgroundColor: primaryColor, color: textOnPrimary }}
                  >
                    {step.stepNumber}
                  </span>
                  {step.timeline && (
                    <span className="text-[11px] font-semibold text-slate-500 bg-white px-2.5 py-0.5 rounded-full border border-slate-200/70">
                      {step.timeline}
                    </span>
                  )}
                </div>
                <h3 className="text-sm font-bold text-slate-900">{step.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>

          {/* Dynamic Eligibility & Required Credentials */}
          <div className="pt-4 border-t border-slate-100 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
              <FileCheck2 className="w-4 h-4" style={{ color: primaryColor }} />
              <span>Eligibility & Required Documents</span>
            </h3>
            <p className="text-xs text-slate-600 leading-relaxed bg-slate-50 p-3.5 rounded-xl border border-slate-200/60">
              {admissionsConfig.ageAndEligibilityNote}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
              {admissionsConfig.requiredDocuments.map((doc, idx) => (
                <div key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{doc}</span>
                </div>
              ))}
            </div>
          </div>
        </Card>

        {/* Interactive School Fees Calculator */}
        <FeesCalculator
          schoolName={branding.schoolName}
          admissionsConfig={admissionsConfig}
          minimumPaymentPercentage={minimumPaymentPercentage}
          onProceedToBook={handleProceedToBook}
        />

        {/* Assessment & Interview Scheduling Form */}
        <div ref={bookingSectionRef} id="assessment-booking" className="scroll-mt-24">
          <AssessmentBookingForm
            key={selectedQuote ? `${selectedQuote.classId}-${selectedQuote.residency}` : 'default'}
            schoolName={branding.schoolName}
            admissionsConfig={admissionsConfig}
            selectedQuote={selectedQuote}
          />
        </div>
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