// src/app/(public_gate)/buy-pin/page.tsx
'use client';

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useSchoolTheme } from '@/hooks/useSchoolTheme';
import { Tier1GateShell } from '@/components/public-gate/Tier1GateShell';
import { SchoolCrestFallback } from '@/components/auth/WhiteLabelShowcaseSvg';
import { SchoolCrestLoader } from '@/components/ui/SchoolCrestLoader';
import { tier1PinService } from '@/services/tier1PinService';
import { formatNaira } from '@/utils/formatters';
import {
  AlertCircle,
  ArrowLeft,
  CreditCard,
  Loader2,
  Mail,
  Minus,
  Phone,
  Plus,
  ShieldCheck,
} from 'lucide-react';

const UNIT_PIN_PRICE = 1500; // Fallback estimate — final settlement confirmed by Paystack backend
const TIER1_PLATFORM_FEE = 500;
const QUICK_QUANTITIES = [1, 2, 3, 5];

export default function BuyPinPage() {
  const { branding, palette, isLoading: themeLoading } = useSchoolTheme();

  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [quantity, setQuantity] = useState(1);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [invalidField, setInvalidField] = useState<'email' | 'phone' | 'server' | null>(null);
  const [failedLogoUrl, setFailedLogoUrl] = useState<string | null>(null);

  const emailRef = useRef<HTMLDivElement | null>(null);
  const phoneRef = useRef<HTMLDivElement | null>(null);

  const primaryColor = palette.primary || branding.primaryColor || '#1E3A8A';
  const textOnPrimary = palette.textOnPrimary || '#FFFFFF';
  const schoolName = branding.schoolName || 'School Portal';
  const hasValidLogo = Boolean(branding.logoUrl && failedLogoUrl !== branding.logoUrl);

  const subtotal = UNIT_PIN_PRICE * quantity;
  const totalEstimated = subtotal + TIER1_PLATFORM_FEE;

  const triggerShake = (el: HTMLDivElement | null) => {
    if (!el) return;
    el.classList.remove('nx-shake');
    void el.offsetWidth;
    el.classList.add('nx-shake');
  };

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setInvalidField(null);

    const emailTrimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrimmed)) {
      setErrorMessage('Enter a valid email address so your receipt can be delivered.');
      setInvalidField('email');
      triggerShake(emailRef.current);
      return;
    }

    const digitsOnly = phone.replace(/\D/g, '');
    if (digitsOnly.length < 10 || digitsOnly.length > 14) {
      setErrorMessage('Enter a valid phone number (e.g. 0803 123 4567).');
      setInvalidField('phone');
      triggerShake(phoneRef.current);
      return;
    }

    setIsSubmitting(true);
    try {
      const init = await tier1PinService.buyPinsOnline({
        quantity,
        payer_email: emailTrimmed,
        payer_phone: phone.trim(),
      });

      if (init.reference && typeof window !== 'undefined') {
        window.sessionStorage.setItem('nixora_last_pin_ref', init.reference);
      }

      if (init.authorization_url) {
        window.location.assign(init.authorization_url);
        return;
      }

      setErrorMessage('Checkout started without a payment URL. Please try again.');
      setInvalidField('server');
      setIsSubmitting(false);
    } catch (err: unknown) {
      const error = err as { response?: { data?: { detail?: string } } };
      if (!error.response) {
        setErrorMessage(
          'Unable to reach the payment server. Confirm the backend is running and try again.'
        );
      } else {
        setErrorMessage(
          error.response.data?.detail ||
            'Could not initialize Paystack checkout. Please try again.'
        );
      }
      setInvalidField('server');
      setIsSubmitting(false);
    }
  };

  if (themeLoading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <SchoolCrestLoader
          schoolName="Loading Checkout"
          primaryColor={primaryColor}
          accentColor={palette.accent}
          variant="light"
          message="Preparing PIN store..."
        />
      </div>
    );
  }

  return (
    <Tier1GateShell
      branding={branding}
      palette={palette}
      eyebrow="Online Scratch PIN"
      headline="Instant Voucher Activation"
      subtext="Pay securely via card, bank transfer, or USSD. Your 12-digit PIN displays immediately once payment is confirmed."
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
              Buy Scratch PIN
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Each voucher unlocks result viewing up to 5 times.
            </p>
          </div>
        </div>

        {errorMessage && (
          <div
            role="alert"
            className="nx-shake p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs flex items-start gap-2.5"
          >
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-600" />
            <span>{errorMessage}</span>
          </div>
        )}

        <form onSubmit={handleCheckout} noValidate className="space-y-4">
          <div className="space-y-1.5" ref={emailRef}>
            <label htmlFor="pin-email" className="block text-xs font-semibold text-slate-700">
              Email Address (For Receipt)
            </label>
            <div className="relative">
              <Mail className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
              <input
                id="pin-email"
                type="email"
                required
                placeholder="parent@example.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (invalidField === 'email') {
                    setInvalidField(null);
                    setErrorMessage(null);
                  }
                }}
                className={`w-full pl-10 pr-4 py-3.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder:text-slate-400 text-xs sm:text-sm font-medium outline-none transition-all focus:bg-white focus:border-slate-400 ${
                  invalidField === 'email' ? 'nx-input-error' : ''
                }`}
              />
            </div>
          </div>

          <div className="space-y-1.5" ref={phoneRef}>
            <label htmlFor="pin-phone" className="block text-xs font-semibold text-slate-700">
              Phone Number
            </label>
            <div className="relative">
              <Phone className="absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
              <input
                id="pin-phone"
                type="tel"
                required
                placeholder="0803 123 4567"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  if (invalidField === 'phone') {
                    setInvalidField(null);
                    setErrorMessage(null);
                  }
                }}
                className={`w-full pl-10 pr-4 py-3.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder:text-slate-400 text-xs sm:text-sm font-medium tabular-nums outline-none transition-all focus:bg-white focus:border-slate-400 ${
                  invalidField === 'phone' ? 'nx-input-error' : ''
                }`}
              />
            </div>
          </div>

          {/* Quantity Stepper */}
          <div className="space-y-2">
            <label className="block text-xs font-semibold text-slate-700">Voucher Quantity</label>
            <div className="flex items-center justify-between gap-3">
              <div className="inline-flex items-center gap-1 bg-slate-50 border border-slate-200 rounded-xl p-1">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="nx-press h-9 w-9 rounded-lg flex items-center justify-center text-slate-700 hover:bg-white cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-9 text-center text-sm font-bold tabular-nums text-slate-900">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                  aria-label="Increase quantity"
                  className="nx-press h-9 w-9 rounded-lg flex items-center justify-center text-slate-700 hover:bg-white cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <div className="flex items-center gap-1.5">
                {QUICK_QUANTITIES.map((q) => {
                  const active = quantity === q;
                  return (
                    <button
                      key={q}
                      type="button"
                      onClick={() => setQuantity(q)}
                      className="nx-press h-10 w-10 rounded-xl border text-xs font-bold tabular-nums cursor-pointer"
                      style={
                        active
                          ? {
                              backgroundColor: palette.primarySubtle,
                              borderColor: primaryColor,
                              color: primaryColor,
                            }
                          : {
                              backgroundColor: '#FFFFFF',
                              borderColor: '#E2E8F0',
                              color: '#475569',
                            }
                      }
                    >
                      {q}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Transparent Order Summary */}
          <div className="rounded-2xl bg-slate-50 border border-slate-200/80 p-4 space-y-2 text-xs">
            <div className="flex items-center justify-between text-slate-600">
              <span>
                {quantity} {quantity === 1 ? 'Scratch PIN' : 'Scratch PINs'} ({formatNaira(UNIT_PIN_PRICE)} each)
              </span>
              <span className="font-semibold tabular-nums text-slate-900">
                {formatNaira(subtotal)}
              </span>
            </div>
            <div className="flex items-center justify-between text-slate-600">
              <span>Platform Processing Fee</span>
              <span className="font-semibold tabular-nums text-slate-900">
                {formatNaira(TIER1_PLATFORM_FEE)}
              </span>
            </div>
            <div className="pt-2.5 mt-1 border-t border-slate-200 flex items-center justify-between">
              <span className="font-bold text-slate-900">Estimated Total</span>
              <span
                className="text-lg font-extrabold tabular-nums"
                style={{ color: primaryColor }}
              >
                {formatNaira(totalEstimated)}
              </span>
            </div>
            <p className="text-[10px] text-slate-400">
              Final charge is confirmed on the secure Paystack checkout screen.
            </p>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            style={{
              backgroundColor: primaryColor,
              color: textOnPrimary,
              boxShadow: `0 10px 24px -10px ${primaryColor}99`,
            }}
            className="nx-login-press w-full py-3.5 rounded-xl text-xs sm:text-sm font-bold tracking-wide inline-flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed cursor-pointer"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Redirecting to Paystack...</span>
              </>
            ) : (
              <>
                <CreditCard className="w-4 h-4" />
                <span className="tabular-nums">Pay {formatNaira(totalEstimated)} with Paystack</span>
              </>
            )}
          </button>

          <p className="flex items-center justify-center gap-1.5 text-[11px] text-slate-400 pt-1">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
            <span>Secured by Paystack • Card, Transfer &amp; USSD</span>
          </p>
        </form>

        <div className="pt-5 border-t border-slate-100 text-center">
          <Link
            href="/check-result"
            className="nx-press inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Return to Result Checker</span>
          </Link>
        </div>
      </div>
    </Tier1GateShell>
  );
}