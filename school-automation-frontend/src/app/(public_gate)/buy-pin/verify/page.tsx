// src/app/(public_gate)/buy-pin/verify/page.tsx
'use client';

import React, { Suspense, useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useSchoolTheme } from '@/hooks/useSchoolTheme';
import { Tier1GateShell } from '@/components/public-gate/Tier1GateShell';
import { SchoolCrestLoader } from '@/components/ui/SchoolCrestLoader';
import {
  tier1PinService,
  Tier1VerifyPaymentResponse,
} from '@/services/tier1PinService';
import { formatNaira } from '@/utils/formatters';
import {
  AlertCircle,
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Download,
  Loader2,
  Printer,
  RefreshCw,
} from 'lucide-react';

function formatPinDisplay(pin: string): string {
  const clean = pin.replace(/[^a-zA-Z0-9]/g, '').toUpperCase();
  return clean.match(/.{1,4}/g)?.join('-') || pin;
}

function VerifyPinContent() {
  const searchParams = useSearchParams();
  const { branding, palette, isLoading: themeLoading } = useSchoolTheme();

  const [reference, setReference] = useState<string>('');
  const [stage, setStage] = useState<'confirming' | 'generating' | 'done' | 'pending' | 'failed'>(
    'confirming'
  );
  const [payment, setPayment] = useState<Tier1VerifyPaymentResponse | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [isDownloadingReceipt, setIsDownloadingReceipt] = useState(false);

  const primaryColor = palette.primary || branding.primaryColor || '#1E3A8A';
  const textOnPrimary = palette.textOnPrimary || '#FFFFFF';

  const runVerification = useCallback(async (ref: string) => {
    if (!ref) {
      setStage('failed');
      setErrorMessage('No payment reference was found in the URL.');
      return;
    }

    setStage('confirming');
    setErrorMessage(null);

    try {
      const data = await tier1PinService.verifyPayment(ref);
      const normalized = (data.status || '').toUpperCase();

      if (normalized === 'SUCCESS' || normalized === 'PAID' || normalized === 'COMPLETED') {
        setStage('generating');
        window.setTimeout(() => {
          setPayment(data);
          setStage('done');
        }, 550);
      } else if (normalized === 'PENDING' || normalized === 'PROCESSING') {
        setPayment(data);
        setStage('pending');
      } else {
        setPayment(data);
        setStage('failed');
        setErrorMessage('Payment was not completed or could not be confirmed.');
      }
    } catch (err: unknown) {
      const error = err as { response?: { data?: { detail?: string } } };
      setStage('failed');
      setErrorMessage(
        error.response?.data?.detail ||
          'Unable to verify this payment reference right now. Please retry shortly.'
      );
    }
  }, []);

  useEffect(() => {
    const queryRef = searchParams.get('reference') || searchParams.get('trxref') || '';
    const storedRef =
      typeof window !== 'undefined'
        ? window.sessionStorage.getItem('nixora_last_pin_ref') || ''
        : '';
    const resolved = queryRef || storedRef;

    const raf = window.requestAnimationFrame(() => {
      setReference(resolved);
      void runVerification(resolved);
    });

    return () => window.cancelAnimationFrame(raf);
  }, [searchParams, runVerification]);

  const copyText = (value: string, key: string) => {
    navigator.clipboard?.writeText(value);
    setCopiedKey(key);
    window.setTimeout(() => setCopiedKey(null), 2000);
  };

  const handleDownloadReceipt = async () => {
    if (!reference) return;
    setIsDownloadingReceipt(true);
    try {
      await tier1PinService.downloadReceiptPdf(reference);
    } catch {
      setErrorMessage('Receipt PDF is not ready yet. Please try again in a moment.');
    } finally {
      setIsDownloadingReceipt(false);
    }
  };

  if (themeLoading || stage === 'confirming' || stage === 'generating') {
    const stepText =
      stage === 'generating'
        ? 'Activating your 12-digit scratch PIN...'
        : 'Confirming payment with Paystack...';

    return (
      <div className="min-h-screen bg-white flex flex-col items-center justify-center p-6 gap-8">
        <SchoolCrestLoader
          schoolName={branding.schoolName || 'School Portal'}
          logoUrl={branding.logoUrl}
          primaryColor={primaryColor}
          accentColor={palette.accent}
          variant="light"
          message={stepText}
          subMessage={reference ? `Ref: ${reference}` : 'Do not close this tab'}
        />

        {/* 3-Step Visual Progress Strip */}
        <div className="w-full max-w-xs space-y-2.5 text-xs">
          <div className="flex items-center justify-between text-slate-700 font-medium">
            <span>1. Confirming payment</span>
            {stage === 'generating' ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            ) : (
              <Loader2 className="w-4 h-4 animate-spin" style={{ color: primaryColor }} />
            )}
          </div>
          <div
            className={`flex items-center justify-between font-medium ${
              stage === 'generating' ? 'text-slate-700' : 'text-slate-400'
            }`}
          >
            <span>2. Generating voucher PIN</span>
            {stage === 'generating' ? (
              <Loader2 className="w-4 h-4 animate-spin" style={{ color: primaryColor }} />
            ) : (
              <span className="h-2 w-2 rounded-full bg-slate-200 mr-1" />
            )}
          </div>
          <div className="flex items-center justify-between text-slate-400 font-medium">
            <span>3. Preparing receipt</span>
            <span className="h-2 w-2 rounded-full bg-slate-200 mr-1" />
          </div>
        </div>
      </div>
    );
  }

  // PENDING SETTLEMENT STATE
  if (stage === 'pending') {
    return (
      <Tier1GateShell
        branding={branding}
        palette={palette}
        eyebrow="Payment Processing"
        headline="Almost There"
        subtext="Paystack is still finalizing your transfer. Click refresh in a few seconds to retrieve your PIN."
      >
        <div className="space-y-6 text-center">
          <div className="h-16 w-16 rounded-3xl bg-amber-50 border border-amber-200 flex items-center justify-center mx-auto text-amber-600">
            <Clock className="w-8 h-8" />
          </div>
          <div className="space-y-1.5">
            <h1 className="text-2xl font-extrabold text-slate-900">Payment Pending</h1>
            <p className="text-xs sm:text-sm text-slate-500">
              Bank transfers typically confirm within 1–2 minutes.
            </p>
            <p className="text-xs font-mono text-slate-400 pt-1">Ref: {reference}</p>
          </div>
          <button
            type="button"
            onClick={() => void runVerification(reference)}
            style={{ backgroundColor: primaryColor, color: textOnPrimary }}
            className="nx-login-press w-full py-3.5 rounded-xl text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Check Status Again</span>
          </button>
          <Link
            href="/check-result"
            className="block text-xs font-semibold text-slate-500 hover:text-slate-800"
          >
            Go to Result Checker
          </Link>
        </div>
      </Tier1GateShell>
    );
  }

  // FAILED STATE
  if (stage === 'failed') {
    return (
      <Tier1GateShell
        branding={branding}
        palette={palette}
        eyebrow="Verification Issue"
        headline="Could Not Confirm PIN"
        subtext="If your bank account was debited, keep your payment reference handy and retry or contact the school bursary."
      >
        <div className="space-y-6 text-center">
          <div className="h-16 w-16 rounded-3xl bg-rose-50 border border-rose-200 flex items-center justify-center mx-auto text-rose-600">
            <AlertCircle className="w-8 h-8" />
          </div>
          <div className="space-y-1.5">
            <h1 className="text-2xl font-extrabold text-slate-900">Verification Incomplete</h1>
            <p className="text-xs sm:text-sm text-slate-600">{errorMessage}</p>
            {reference && (
              <div className="pt-2 inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-xs font-mono text-slate-700">
                <span>{reference}</span>
                <button
                  type="button"
                  onClick={() => copyText(reference, 'ref')}
                  className="text-slate-500 hover:text-slate-900 cursor-pointer"
                >
                  {copiedKey === 'ref' ? (
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
            )}
          </div>
          <div className="space-y-2.5">
            {reference && (
              <button
                type="button"
                onClick={() => void runVerification(reference)}
                style={{ backgroundColor: primaryColor, color: textOnPrimary }}
                className="nx-login-press w-full py-3.5 rounded-xl text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <RefreshCw className="w-4 h-4" />
                <span>Retry Verification</span>
              </button>
            )}
            <Link
              href="/buy-pin"
              className="nx-press w-full py-3 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 inline-flex items-center justify-center hover:bg-slate-50"
            >
              Return to Buy PIN
            </Link>
          </div>
        </div>
      </Tier1GateShell>
    );
  }

  // SUCCESS / FULFILLED VOUCHER VIEW
  const pins = payment?.pins || [];
  const totalPaid = payment?.total_charged ?? payment?.amount_total;

  return (
    <Tier1GateShell branding={branding} palette={palette} wideContent>
      <div className="space-y-6">
        <div className="bg-white rounded-3xl border border-slate-200/80 shadow-sm p-6 sm:p-10 space-y-6 print:border-0 print:shadow-none">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-6">
            <div className="flex items-start gap-3.5">
              <div className="h-12 w-12 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 shrink-0">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
                  Payment Confirmed — PIN Ready
                </h1>
                <p className="text-xs text-slate-500 mt-1 tabular-nums">
                  Ref: <span className="font-mono text-slate-700">{reference}</span>
                  {totalPaid ? ` • Paid ${formatNaira(totalPaid)}` : ''}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 print:hidden">
              <button
                type="button"
                onClick={() => window.print()}
                className="nx-press px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 inline-flex items-center gap-1.5 hover:bg-slate-50 cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print</span>
              </button>
              <button
                type="button"
                disabled={isDownloadingReceipt}
                onClick={handleDownloadReceipt}
                className="nx-press px-4 py-2.5 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 inline-flex items-center gap-1.5 hover:bg-slate-50 disabled:opacity-60 cursor-pointer"
              >
                {isDownloadingReceipt ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : (
                  <Download className="w-3.5 h-3.5" />
                )}
                <span>PDF Receipt</span>
              </button>
            </div>
          </div>

          {errorMessage && (
            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs print:hidden">
              {errorMessage}
            </div>
          )}

          {/* Voucher Cards */}
          {pins.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {pins.map((voucher, idx) => {
                const formatted = formatPinDisplay(voucher.pin_code);
                const copyId = `pin-${idx}`;
                const checkHref = `/check-result?pin=${encodeURIComponent(
                  voucher.pin_code
                )}${
                  voucher.serial_number
                    ? `&serial=${encodeURIComponent(voucher.serial_number)}`
                    : ''
                }`;

                return (
                  <div
                    key={voucher.pin_code}
                    className="rounded-2xl border p-5 space-y-4"
                    style={{
                      backgroundColor: palette.primarySubtle,
                      borderColor: palette.primaryBorder,
                    }}
                  >
                    <div className="flex items-center justify-between text-[11px]">
                      <span
                        className="font-bold uppercase tracking-wider"
                        style={{ color: primaryColor }}
                      >
                        Voucher #{idx + 1}
                      </span>
                      <span className="font-medium text-slate-500 tabular-nums">
                        Max {voucher.max_uses ?? 5} uses
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-2 bg-white rounded-xl border border-slate-200/80 px-4 py-3">
                      <span className="font-mono text-base sm:text-lg font-extrabold tracking-[0.12em] text-slate-900">
                        {formatted}
                      </span>
                      <button
                        type="button"
                        onClick={() => copyText(voucher.pin_code, copyId)}
                        className="nx-press p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 cursor-pointer print:hidden"
                        aria-label="Copy PIN"
                      >
                        {copiedKey === copyId ? (
                          <Check className="w-4 h-4 text-emerald-600" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                      </button>
                    </div>

                    {voucher.serial_number && (
                      <p className="text-[11px] font-mono text-slate-600">
                        Serial: <span className="font-semibold">{voucher.serial_number}</span>
                      </p>
                    )}

                    <Link
                      href={checkHref}
                      style={{ backgroundColor: primaryColor, color: textOnPrimary }}
                      className="nx-login-press w-full py-2.5 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5 print:hidden"
                    >
                      <span>Use PIN to Check Result</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </Link>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="rounded-2xl bg-slate-50 border border-slate-200 p-6 text-xs sm:text-sm text-slate-600 text-center space-y-2">
              <p>
                Your payment succeeded and your receipt is ready. If your voucher code does not
                appear here yet, it is likely being sent to your email or refresh momentarily.
              </p>
            </div>
          )}

          <div className="pt-2 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-500 print:hidden">
            <p>Save or print this page before closing — keep your PIN private.</p>
            <Link href="/check-result" className="font-bold hover:underline" style={{ color: primaryColor }}>
              Open Result Checker
            </Link>
          </div>
        </div>
      </div>
    </Tier1GateShell>
  );
}

export default function VerifyPinPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-white flex items-center justify-center">
          <SchoolCrestLoader schoolName="Verifying Payment" variant="light" />
        </div>
      }
    >
      <VerifyPinContent />
    </Suspense>
  );
}