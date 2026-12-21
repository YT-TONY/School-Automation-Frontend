// src/app/(public_gate)/check-result/page.tsx
'use client';

import React, { Suspense, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useSchoolTheme } from '@/hooks/useSchoolTheme';
import { Tier1GateShell } from '@/components/public-gate/Tier1GateShell';
import { SchoolCrestFallback } from '@/components/auth/WhiteLabelShowcaseSvg';
import { SchoolCrestLoader } from '@/components/ui/SchoolCrestLoader';
import {
  tier1PinService,
  Tier1ResultSheet,
} from '@/services/tier1PinService';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CreditCard,
  Download,
  Hash,
  KeyRound,
  Loader2,
  Printer,
  RotateCcw,
  ShieldAlert,
  User,
} from 'lucide-react';

const SESSIONS = ['2026/2027', '2025/2026', '2024/2025'];
const TERMS = ['First Term', 'Second Term', 'Third Term'];

function formatPinInput(raw: string): string {
  const clean = raw.replace(/[^a-zA-Z0-9]/g, '').toUpperCase().slice(0, 12);
  return clean.match(/.{1,4}/g)?.join('-') || clean;
}

function gradeTone(grade: string): string {
  const g = (grade || '').toUpperCase();
  if (g.startsWith('A')) return 'bg-emerald-50 text-emerald-700 border-emerald-200';
  if (g.startsWith('B') || g.startsWith('C')) return 'bg-blue-50 text-blue-700 border-blue-200';
  if (g.startsWith('D') || g.startsWith('E')) return 'bg-amber-50 text-amber-700 border-amber-200';
  return 'bg-rose-50 text-rose-700 border-rose-200';
}

function CheckResultContent() {
  const searchParams = useSearchParams();
  const { branding, palette, isLoading: themeLoading } = useSchoolTheme();

  const initialPin = formatPinInput(searchParams.get('pin') || '');
  const initialSerial = (searchParams.get('serial') || '').toUpperCase();

  const [admissionNumber, setAdmissionNumber] = useState('');
  const [session, setSession] = useState('2025/2026');
  const [term, setTerm] = useState('First Term');
  const [serialNumber, setSerialNumber] = useState(initialSerial);
  const [pinCode, setPinCode] = useState(initialPin);

  const [isVerifying, setIsVerifying] = useState(false);
  const [isDownloadingPdf, setIsDownloadingPdf] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [feeHoldMessage, setFeeHoldMessage] = useState<string | null>(null);
  const [hasError, setHasError] = useState(false);
  const [resultSheet, setResultSheet] = useState<Tier1ResultSheet | null>(null);
  const [failedLogoUrl, setFailedLogoUrl] = useState<string | null>(null);

  const admRef = useRef<HTMLDivElement | null>(null);
  const pinRef = useRef<HTMLDivElement | null>(null);

  const primaryColor = palette.primary || branding.primaryColor || '#1E3A8A';
  const textOnPrimary = palette.textOnPrimary || '#FFFFFF';
  const schoolName = branding.schoolName || 'School Portal';
  const hasValidLogo = Boolean(branding.logoUrl && failedLogoUrl !== branding.logoUrl);

  const triggerShake = (targets: Array<HTMLDivElement | null>) => {
    targets.forEach((el) => {
      if (!el) return;
      el.classList.remove('nx-shake');
      void el.offsetWidth;
      el.classList.add('nx-shake');
    });
  };

  const clearErrors = () => {
    if (hasError) setHasError(false);
    if (errorMessage) setErrorMessage(null);
    if (feeHoldMessage) setFeeHoldMessage(null);
  };

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    clearErrors();

    const rawPin = pinCode.replace(/[-\s]/g, '');
    if (!admissionNumber.trim()) {
      setErrorMessage('Enter the student admission number.');
      setHasError(true);
      triggerShake([admRef.current]);
      return;
    }

    if (rawPin.length < 10) {
      setErrorMessage('Enter the complete 12-digit scratch card PIN.');
      setHasError(true);
      triggerShake([pinRef.current]);
      return;
    }

    setIsVerifying(true);
    try {
      const sheet = await tier1PinService.verifyAndViewResult({
        admission_number: admissionNumber,
        pin_code: rawPin,
        session,
        term,
        serial_number: serialNumber,
      });
      setResultSheet(sheet);
    } catch (err: unknown) {
      const error = err as {
        response?: { status?: number; data?: { detail?: string } };
      };
      if (error.response?.status === 402) {
        setFeeHoldMessage(
          error.response.data?.detail ||
            'Result viewing is currently on hold pending fee clearance. Please contact the school bursary office with the student admission number.'
        );
      } else if (!error.response) {
        setErrorMessage(
          'Unable to reach the result server right now. Check your connection and try again.'
        );
      } else {
        setErrorMessage(
          error.response.data?.detail ||
            'Invalid admission number, scratch PIN, or unpublished term result.'
        );
      }
      setHasError(true);
      triggerShake([admRef.current, pinRef.current]);
    } finally {
      setIsVerifying(false);
    }
  };

  const handleDownloadPdf = async () => {
    if (!resultSheet) return;
    setIsDownloadingPdf(true);
    try {
      await tier1PinService.downloadReportCardPdf({
        studentId: resultSheet.student_id,
        admissionNumber: resultSheet.admission_number,
        session: resultSheet.session,
        term: resultSheet.term,
        pinCode,
      });
    } catch {
      setErrorMessage('Unable to generate the PDF report card right now. Try Print instead.');
    } finally {
      setIsDownloadingPdf(false);
    }
  };

  if (themeLoading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <SchoolCrestLoader
          schoolName="Loading Result Gate"
          primaryColor={primaryColor}
          accentColor={palette.accent}
          variant="light"
          message="Preparing verification portal..."
        />
      </div>
    );
  }

  // RESULT SHEET VIEW
  if (resultSheet) {
    return (
      <Tier1GateShell branding={branding} palette={palette} wideContent>
        <div className="space-y-5">
          {/* Action Strip (Hidden on Print) */}
          <div className="flex flex-wrap items-center justify-between gap-3 print:hidden">
            <button
              type="button"
              onClick={() => {
                setResultSheet(null);
                setErrorMessage(null);
              }}
              className="nx-press inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Check another result</span>
            </button>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => window.print()}
                className="nx-press inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-xs font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print</span>
              </button>
              <button
                type="button"
                disabled={isDownloadingPdf}
                onClick={handleDownloadPdf}
                style={{ backgroundColor: primaryColor, color: textOnPrimary }}
                className="nx-press inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold shadow-xs disabled:opacity-60 cursor-pointer"
              >
                {isDownloadingPdf ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Download className="w-3.5 h-3.5" />
                )}
                <span>Download PDF</span>
              </button>
            </div>
          </div>

          {errorMessage && (
            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-center gap-2 print:hidden">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* Official Report Sheet Card */}
          <article className="bg-white rounded-3xl border border-slate-200/80 shadow-sm overflow-hidden print:border-0 print:shadow-none print:rounded-none">
            {/* School Letterhead Header */}
            <div
              className="p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100"
              style={{ backgroundColor: palette.primarySubtle }}
            >
              <div className="flex items-center gap-4">
                <div className="h-14 w-14 rounded-2xl bg-white border border-slate-200/70 flex items-center justify-center shrink-0 p-1.5">
                  {hasValidLogo ? (
                    <Image
                      src={branding.logoUrl}
                      alt={schoolName}
                      width={44}
                      height={44}
                      className="h-11 w-11 object-contain"
                      onError={() => setFailedLogoUrl(branding.logoUrl)}
                      unoptimized
                    />
                  ) : (
                    <SchoolCrestFallback color={primaryColor} className="h-10 w-10" />
                  )}
                </div>
                <div>
                  <h1 className="text-lg sm:text-xl font-bold text-slate-900 uppercase tracking-tight">
                    {schoolName}
                  </h1>
                  {branding.motto && (
                    <p className="text-xs italic text-slate-600">{branding.motto}</p>
                  )}
                  <p className="text-[11px] font-semibold mt-1 uppercase tracking-wider" style={{ color: primaryColor }}>
                    Terminal Academic Report • {resultSheet.term} ({resultSheet.session})
                  </p>
                </div>
              </div>

              {resultSheet.pin_remaining_uses !== null &&
                resultSheet.pin_remaining_uses !== undefined && (
                  <div className="text-left sm:text-right print:hidden">
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-500">
                      PIN Uses Left
                    </p>
                    <p
                      className="text-lg font-bold tabular-nums"
                      style={{ color: primaryColor }}
                    >
                      {resultSheet.pin_remaining_uses}
                    </p>
                  </div>
                )}
            </div>

            {/* Student Biodata & KPI Strip */}
            <div className="p-6 sm:p-8 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 pb-6 border-b border-slate-100">
                <div className="flex items-center gap-4">
                  {resultSheet.photo_url ? (
                    <Image
                      src={resultSheet.photo_url}
                      alt={resultSheet.student_name}
                      width={60}
                      height={60}
                      className="h-15 w-15 rounded-2xl object-cover border border-slate-200"
                      unoptimized
                    />
                  ) : (
                    <div className="h-14 w-14 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-400">
                      <User className="w-6 h-6" />
                    </div>
                  )}
                  <div>
                    <p className="text-base font-bold text-slate-900">{resultSheet.student_name}</p>
                    <p className="text-xs font-mono text-slate-500 mt-0.5">
                      {resultSheet.admission_number}
                      {resultSheet.class_name ? ` • ${resultSheet.class_name}` : ''}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-6">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                      Term Average
                    </p>
                    <p
                      className="text-xl font-bold tabular-nums"
                      style={{ color: primaryColor }}
                    >
                      {Number(resultSheet.term_average).toFixed(1)}%
                    </p>
                  </div>
                  {resultSheet.class_position !== null && (
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                        Position
                      </p>
                      <p className="text-xl font-bold tabular-nums text-slate-900">
                        {resultSheet.class_position}
                        {resultSheet.total_students ? (
                          <span className="text-xs font-medium text-slate-400">
                            {' '}
                            / {resultSheet.total_students}
                          </span>
                        ) : null}
                      </p>
                    </div>
                  )}
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                      Subjects
                    </p>
                    <p className="text-xl font-bold tabular-nums text-slate-900">
                      {resultSheet.results.length}
                    </p>
                  </div>
                </div>
              </div>

              {/* Subject Breakdown Table */}
              <div className="overflow-x-auto -mx-2 px-2">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-slate-200 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                      <th className="py-3 pr-4">Subject</th>
                      <th className="py-3 px-2 text-center tabular-nums">CA</th>
                      <th className="py-3 px-2 text-center tabular-nums">Exam</th>
                      <th className="py-3 px-2 text-center tabular-nums">Total</th>
                      <th className="py-3 px-2 text-center">Grade</th>
                      <th className="py-3 pl-3">Remark</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {resultSheet.results.map((row, idx) => (
                      <tr key={row.subject_id || `${row.subject_name}-${idx}`}>
                        <td className="py-3.5 pr-4 font-semibold text-slate-900">
                          {row.subject_name}
                        </td>
                        <td className="py-3.5 px-2 text-center tabular-nums text-slate-600">
                          {row.ca_score ?? '—'}
                        </td>
                        <td className="py-3.5 px-2 text-center tabular-nums text-slate-600">
                          {row.exam_score ?? '—'}
                        </td>
                        <td className="py-3.5 px-2 text-center tabular-nums font-bold text-slate-900">
                          {row.total_score}
                        </td>
                        <td className="py-3.5 px-2 text-center">
                          <span
                            className={`inline-block min-w-8 px-2 py-0.5 rounded-lg border text-[11px] font-bold ${gradeTone(row.grade)}`}
                          >
                            {row.grade}
                          </span>
                        </td>
                        <td className="py-3.5 pl-3 text-slate-500">
                          {row.remark || row.status || '—'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Remarks */}
              {(resultSheet.form_teacher_remark || resultSheet.principal_remark) && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-100 text-xs">
                  {resultSheet.form_teacher_remark && (
                    <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/60 space-y-1">
                      <p className="font-semibold uppercase tracking-wider text-[10px] text-slate-400">
                        Form Teacher&apos;s Remark
                      </p>
                      <p className="text-slate-700 leading-relaxed">
                        {resultSheet.form_teacher_remark}
                      </p>
                    </div>
                  )}
                  {resultSheet.principal_remark && (
                    <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/60 space-y-1">
                      <p className="font-semibold uppercase tracking-wider text-[10px] text-slate-400">
                        Principal&apos;s Remark
                      </p>
                      <p className="text-slate-700 leading-relaxed">
                        {resultSheet.principal_remark}
                      </p>
                    </div>
                  )}
                </div>
              )}

              <div className="pt-2 flex justify-end print:hidden">
                <button
                  type="button"
                  onClick={() => setResultSheet(null)}
                  className="nx-press inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-900 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Verify another student</span>
                </button>
              </div>
            </div>
          </article>
        </div>
      </Tier1GateShell>
    );
  }

  // VERIFICATION FORM VIEW
  return (
    <Tier1GateShell
      branding={branding}
      palette={palette}
      eyebrow="Result Verification"
      headline={branding.motto || 'Instant Terminal Result Access'}
      subtext="Enter the student admission number, term, and your scratch card voucher code to open and download the official report sheet."
    >
      <div className="space-y-6">
        {/* Centered Crest -> School Name -> Heading */}
        <div className="flex flex-col items-center text-center space-y-3">
          <div
            className="h-18 w-18 rounded-3xl flex items-center justify-center border shadow-xs"
            style={{
              backgroundColor: palette.primarySubtle,
              borderColor: palette.primaryBorder,
            }}
          >
            {hasValidLogo ? (
              <Image
                src={branding.logoUrl}
                alt={schoolName}
                width={48}
                height={48}
                className="h-12 w-12 object-contain"
                onError={() => setFailedLogoUrl(branding.logoUrl)}
                unoptimized
              />
            ) : (
              <SchoolCrestFallback color={primaryColor} className="h-11 w-11" />
            )}
          </div>

          <p className="text-sm font-bold text-slate-900 tracking-tight">{schoolName}</p>

          <div className="pt-0.5">
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Check Result
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Enter student details and your 12-digit scratch card PIN.
            </p>
          </div>
        </div>

        {/* Fee-Clearance Hold Notice (Standalone Tier 1 — directs to Bursary, never Tier 2 /fees) */}
        {feeHoldMessage && (
          <div
            role="alert"
            className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs flex items-start gap-3"
          >
            <ShieldAlert className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="font-bold">Fee Clearance Required</p>
              <p className="text-amber-800/90 leading-relaxed">{feeHoldMessage}</p>
            </div>
          </div>
        )}

        {errorMessage && (
          <div
            role="alert"
            className="nx-shake p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-start gap-2.5"
          >
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-600" />
            <span>{errorMessage}</span>
          </div>
        )}

        <form onSubmit={handleVerify} autoComplete="off" className="space-y-4">
          <div className="space-y-1.5" ref={admRef}>
            <label htmlFor="res-adm" className="block text-xs font-semibold text-slate-700">
              Admission Number
            </label>
            <div className="relative">
              <User className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
              <input
                id="res-adm"
                name="student_adm_ref"
                type="text"
                required
                autoComplete="off"
                data-lpignore="true"
                data-form-type="other"
                placeholder="e.g. STG/2026/048"
                value={admissionNumber}
                onChange={(e) => {
                  setAdmissionNumber(e.target.value.toUpperCase());
                  clearErrors();
                }}
                className={`w-full pl-10 pr-4 py-3.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder:text-slate-400 text-xs sm:text-sm font-medium font-mono outline-none transition-all focus:bg-white focus:border-slate-400 ${
                  hasError ? 'nx-input-error' : ''
                }`}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="space-y-1.5">
              <label htmlFor="res-session" className="block text-xs font-semibold text-slate-700">
                Academic Session
              </label>
              <select
                id="res-session"
                value={session}
                onChange={(e) => setSession(e.target.value)}
                className="w-full px-3.5 py-3.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs sm:text-sm font-medium outline-none focus:bg-white focus:border-slate-400 tabular-nums"
              >
                {SESSIONS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="res-term" className="block text-xs font-semibold text-slate-700">
                Academic Term
              </label>
              <select
                id="res-term"
                value={term}
                onChange={(e) => setTerm(e.target.value)}
                className="w-full px-3.5 py-3.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs sm:text-sm font-medium outline-none focus:bg-white focus:border-slate-400"
              >
                {TERMS.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="res-serial" className="flex items-center justify-between text-xs font-semibold text-slate-700">
              <span>PIN Serial Number</span>
              <span className="text-[11px] font-normal text-slate-400">Optional</span>
            </label>
            <div className="relative">
              <Hash className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
              <input
                id="res-serial"
                name="voucher_serial_code"
                type="text"
                autoComplete="off"
                data-lpignore="true"
                data-form-type="other"
                placeholder="e.g. SN-2026-00419"
                value={serialNumber}
                onChange={(e) => setSerialNumber(e.target.value.toUpperCase())}
                className="w-full pl-10 pr-4 py-3.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder:text-slate-400 text-xs sm:text-sm font-mono font-medium outline-none transition-all focus:bg-white focus:border-slate-400"
              />
            </div>
          </div>

          <div className="space-y-1.5" ref={pinRef}>
            <label htmlFor="res-pin" className="block text-xs font-semibold text-slate-700">
              12-Digit Scratch PIN
            </label>
            <div className="relative">
              <KeyRound className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
              <input
                id="res-pin"
                name="voucher_pin_code"
                type="text"
                required
                autoComplete="one-time-code"
                data-lpignore="true"
                data-form-type="other"
                placeholder="XXXX-XXXX-XXXX"
                value={pinCode}
                onChange={(e) => {
                  setPinCode(formatPinInput(e.target.value));
                  clearErrors();
                }}
                className={`w-full pl-10 pr-4 py-3.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder:text-slate-400 text-xs sm:text-sm font-mono tracking-[0.14em] font-semibold outline-none transition-all focus:bg-white focus:border-slate-400 ${
                  hasError ? 'nx-input-error' : ''
                }`}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={isVerifying}
            style={{
              backgroundColor: primaryColor,
              color: textOnPrimary,
              boxShadow: `0 10px 24px -10px ${primaryColor}99`,
            }}
            className="nx-login-press group w-full py-3.5 rounded-xl text-xs sm:text-sm font-bold tracking-wide inline-flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed mt-2 cursor-pointer"
          >
            {isVerifying ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Verifying PIN...</span>
              </>
            ) : (
              <>
                <span>Verify &amp; View Result</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </>
            )}
          </button>
        </form>

        {/* Secondary Action: Buy Scratch PIN Online */}
        <div className="pt-5 border-t border-slate-100 flex items-center justify-between gap-3">
          <div className="text-xs text-slate-500">
            Need a scratch card PIN?
          </div>
          <Link
            href="/buy-pin"
            className="nx-press inline-flex items-center gap-1.5 text-xs font-bold hover:underline"
            style={{ color: primaryColor }}
          >
            <CreditCard className="w-3.5 h-3.5" />
            <span>Buy Scratch PIN Online</span>
          </Link>
        </div>
      </div>
    </Tier1GateShell>
  );
}

export default function CheckResultPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-white flex items-center justify-center">
          <SchoolCrestLoader schoolName="Loading Result Gate" variant="light" />
        </div>
      }
    >
      <CheckResultContent />
    </Suspense>
  );
}