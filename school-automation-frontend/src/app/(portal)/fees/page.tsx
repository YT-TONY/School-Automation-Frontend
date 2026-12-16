'use client';

import React from 'react';
import Link from 'next/link';
import { AlertCircle, ArrowRight, CreditCard, ReceiptText } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';

const FEE_ROLES = ['SCHOOL_ADMIN', 'PRINCIPAL', 'VICE_PRINCIPAL_ADMIN', 'PARENT', 'STUDENT'];

export default function FeesPage() {
  const { user } = useAuth();

  if (!user || !FEE_ROLES.includes(user.role)) {
    return (
      <section className="rounded-xl border border-slate-200 bg-white p-8 text-center">
        <AlertCircle className="mx-auto h-6 w-6 text-slate-400" />
        <h2 className="mt-3 text-base font-bold">This page is not available for your account</h2>
        <Link href="/dashboard" className="mt-4 inline-flex text-xs font-bold text-primary hover:underline">Return to dashboard</Link>
      </section>
    );
  }

  return (
    <div className="space-y-6">
      <section>
        <p className="text-xs font-bold uppercase tracking-wider text-primary">School finance</p>
        <h2 className="mt-1 text-2xl font-bold tracking-tight">Fees & Payments</h2>
        <p className="mt-1 text-xs text-slate-500">Tuition statements, payment status, and receipts for your school.</p>
      </section>

      <div role="status" className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50 p-4 text-amber-900">
        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
        <div>
          <p className="text-xs font-bold">Tuition billing is not connected yet</p>
          <p className="mt-1 text-xs leading-5 text-amber-800">
            The current frontend has no invoice, tuition balance, or fee-payment API. No balances or payment confirmations are being simulated.
          </p>
        </div>
      </div>

      <section className="grid gap-5 lg:grid-cols-2">
        <article className="rounded-xl border border-slate-200 bg-white p-6">
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 text-slate-600"><ReceiptText className="h-5 w-5" /></span>
          <h3 className="mt-4 text-base font-bold">Fee statements</h3>
          <p className="mt-2 text-xs leading-5 text-slate-500">
            Invoices and payment history will appear here after the school billing service is integrated.
          </p>
          <div className="mt-5 rounded-lg border border-dashed border-slate-300 bg-slate-50 p-5 text-center text-xs text-slate-500">
            No fee statements available
          </div>
        </article>

        <article className="rounded-xl border border-slate-200 bg-white p-6">
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primarySubtle text-primary"><CreditCard className="h-5 w-5" /></span>
          <h3 className="mt-4 text-base font-bold">Result PIN payments</h3>
          <p className="mt-2 text-xs leading-5 text-slate-500">
            The existing payment integration supports purchasing result-checking PINs. It does not settle tuition invoices.
          </p>
          <Link href="/buy-pin" className="mt-5 inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-xs font-bold text-white hover:opacity-90">
            Purchase a result PIN <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </article>
      </section>
    </div>
  );
}
