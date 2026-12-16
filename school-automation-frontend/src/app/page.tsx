'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowRight, BookOpen, CheckCircle2, ShieldCheck, Users } from 'lucide-react';
import { useSchoolTheme } from '@/hooks/useSchoolTheme';
import { QuickResultModal } from '@/components/intro/QuickResultModal';

const FALLBACK_IMAGE =
  'https://images.unsplash.com/photo-1580582932707-520aed937b7b?auto=format&fit=crop&q=80&w=1600';

export default function DynamicHomePage() {
  const router = useRouter();
  const { branding, admissionsConfig, isLoading, isTier1 } = useSchoolTheme();
  const [isQuickResultOpen, setIsQuickResultOpen] = useState(false);
  const [showConfiguredSample, setShowConfiguredSample] = useState(false);

  useEffect(() => {
    if (!isLoading && !branding.hasIntroWebsite) {
      router.replace(isTier1 ? '/check-result' : '/login');
    }
  }, [isLoading, branding.hasIntroWebsite, isTier1, router]);

  if (isLoading || !branding.hasIntroWebsite) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="w-7 h-7 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const intro = branding.introConfig || {
    heroTitle: 'A Welcoming Place to Learn, Grow, and Belong',
    heroSubtitle:
      'Share your school’s introduction, learning approach, and commitment to working in partnership with families.',
    heroImage: FALLBACK_IMAGE,
    overviewStory: {
      title: 'A community built around learning',
      body: 'Introduce your school’s story, teaching philosophy, and student experience to prospective families.',
      storyImage: FALLBACK_IMAGE,
    },
    featureCards: [],
    contactEmail: '',
    contactPhone: '',
    address: '',
  };
  const samplePreview = process.env.NODE_ENV === 'development' && showConfiguredSample;
  const schoolName = samplePreview ? 'Greenfield Academy, Abuja' : branding.schoolName;
  const motto = samplePreview ? 'Knowledge, Integrity, Service' : branding.motto;
  const heroTitle = samplePreview ? 'Preparing Thoughtful Learners for a Changing World' : intro.heroTitle;
  const heroSubtitle = samplePreview
    ? 'A welcoming learning community focused on strong foundations, student wellbeing, and partnership with families.'
    : intro.heroSubtitle;
  const storyTitle = samplePreview ? 'Why families choose our community' : intro.overviewStory.title;
  const storyBody = samplePreview
    ? 'Families choose our school for attentive teaching, a supportive learning environment, and clear communication between home and school.'
    : intro.overviewStory.body;
  const address = samplePreview ? '14 Nile Street, Maitama, Abuja, Nigeria' : intro.address;
  const email = samplePreview ? 'admissions@example.edu.ng' : intro.contactEmail;
  const phone = samplePreview ? '+234 800 000 0000' : intro.contactPhone;
  const configuredFeatures = intro.featureCards?.length
    ? intro.featureCards
    : [
        { title: 'Academic learning', description: 'Explore the learning programmes and academic approach offered by the school.' },
        { title: 'Student development', description: 'Discover the activities and opportunities that support student growth.' },
        { title: 'School community', description: 'Learn how the school works in partnership with students and families.' },
        { title: 'Our values', description: 'Read about the principles that shape everyday life in the school.' },
      ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {process.env.NODE_ENV === 'development' && (
        <div className="border-b border-slate-200 bg-slate-100 px-4 py-2">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 text-xs">
            <span className="text-slate-600">White-label school website • Development preview</span>
            <div className="flex items-center gap-2" aria-label="Template preview state">
              <button
                type="button"
                onClick={() => setShowConfiguredSample(false)}
                className={`rounded-full px-3 py-1 font-semibold ${!showConfiguredSample ? 'bg-primary text-white' : 'border border-slate-300 bg-white text-slate-600'}`}
              >
                Tenant branding
              </button>
              <button
                type="button"
                onClick={() => setShowConfiguredSample(true)}
                className={`rounded-full px-3 py-1 font-semibold ${showConfiguredSample ? 'bg-primary text-white' : 'border border-slate-300 bg-white text-slate-600'}`}
              >
                Sample branding
              </button>
            </div>
          </div>
        </div>
      )}

      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 px-4 backdrop-blur sm:px-6">
        <div className="mx-auto flex min-h-20 max-w-6xl items-center justify-between gap-4">
          <Link href="/" className="flex min-w-0 items-center gap-3" aria-label={`${schoolName} home`}>
            <Image
              src={branding.logoUrl || '/watermarks/default_crest_watermark.svg'}
              alt={`${schoolName} crest`}
              width={44}
              height={44}
              className="h-11 w-11 shrink-0 rounded-md border border-slate-200 object-contain p-1"
              unoptimized
            />
            <span className="min-w-0">
              <span className="block truncate text-sm font-bold tracking-tight sm:text-base">{schoolName}</span>
              <span className="block truncate text-xs text-slate-500">{motto}</span>
            </span>
          </Link>
          <nav className="hidden items-center gap-5 text-xs font-semibold text-slate-600 lg:flex" aria-label="School navigation">
            <a href="#home" className="hover:text-primary">Home</a>
            <a href="#about" className="hover:text-primary">About</a>
            <a href="#admissions" className="hover:text-primary">Admissions</a>
            <a href="#news" className="hover:text-primary">News & Events</a>
            <a href="#contact" className="hover:text-primary">Contact</a>
          </nav>
          <Link href="/login" className="shrink-0 rounded-lg bg-primary px-4 py-2.5 text-xs font-bold text-white transition hover:opacity-90">
            Portal Login
          </Link>
        </div>
      </header>

      <main id="home">
        <section className="border-b border-slate-200 bg-white px-4 py-12 sm:px-6 sm:py-16">
          <div className="mx-auto grid max-w-6xl items-center gap-9 lg:grid-cols-2">
            <div>
              <span className="inline-flex rounded-full bg-primarySubtle px-3 py-1 text-[11px] font-bold text-primary">
                {admissionsConfig.academicSession} Academic Session
              </span>
              <h1 className="mt-5 max-w-xl text-3xl font-bold leading-tight tracking-tight sm:text-5xl">
                {heroTitle}
              </h1>
              <p className="mt-4 max-w-xl text-sm leading-7 text-slate-600">{heroSubtitle}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link href="/admissions" className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-xs font-bold text-white hover:opacity-90">
                  Explore Admissions <ArrowRight className="h-4 w-4" />
                </Link>
                <Link href="/login" className="rounded-lg border border-slate-300 bg-white px-5 py-3 text-xs font-bold text-slate-700 hover:bg-slate-50">
                  Portal Login
                </Link>
              </div>
            </div>
            <div className="relative h-64 overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 sm:h-80">
              <Image
                src={intro.heroImage || FALLBACK_IMAGE}
                alt={`${schoolName} campus`}
                fill
                className="object-cover"
                priority
                unoptimized
              />
            </div>
          </div>
        </section>

        <section aria-label="Quick portal services" className="px-4 py-8 sm:px-6">
          <div className="mx-auto grid max-w-6xl gap-4 md:grid-cols-3">
            <Link href="/login" className="flex gap-4 rounded-xl border border-slate-200 bg-white p-5 transition hover:border-primary">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primarySubtle text-primary"><Users className="h-5 w-5" /></span>
              <span><span className="block text-sm font-bold">Portal login</span><span className="mt-1 block text-xs leading-5 text-slate-500">Sign in for students, parents, teachers, and school staff.</span></span>
            </Link>
            <button type="button" onClick={() => setIsQuickResultOpen(true)} className="flex gap-4 rounded-xl border border-slate-200 bg-white p-5 text-left transition hover:border-primary">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-indigo-50 text-indigo-700"><CheckCircle2 className="h-5 w-5" /></span>
              <span><span className="block text-sm font-bold">Check term results</span><span className="mt-1 block text-xs leading-5 text-slate-500">Verify and view an academic report using a result PIN.</span></span>
            </button>
            <Link href="/buy-pin" className="flex gap-4 rounded-xl border border-slate-200 bg-white p-5 transition hover:border-primary">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-50 text-amber-700"><BookOpen className="h-5 w-5" /></span>
              <span><span className="block text-sm font-bold">Purchase result PIN</span><span className="mt-1 block text-xs leading-5 text-slate-500">Purchase a result-checking PIN through the available payment flow.</span></span>
            </Link>
          </div>
        </section>

        <section id="about" className="border-y border-slate-200 bg-white px-4 py-12 sm:px-6 sm:py-14">
          <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-2">
            <div className="relative h-64 overflow-hidden rounded-2xl bg-slate-100 sm:h-72">
              <Image src={intro.overviewStory.storyImage || FALLBACK_IMAGE} alt={`${schoolName} learning community`} fill className="object-cover" unoptimized />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-primary">About our school</p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">{storyTitle}</h2>
              <p className="mt-4 text-sm leading-7 text-slate-600">{storyBody}</p>
              <Link href="/admissions" className="mt-5 inline-flex items-center gap-2 text-xs font-bold text-primary hover:underline">
                Read our admissions guide <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>

        <section className="px-4 py-12 sm:px-6 sm:py-14">
          <div className="mx-auto max-w-6xl">
            <p className="text-xs font-bold uppercase tracking-wider text-primary">Campus & learning</p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight">Highlights across academics and student life</h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {configuredFeatures.slice(0, 4).map((feature, index) => {
                const FeatureIcon = [BookOpen, Users, ShieldCheck, CheckCircle2][index];
                return (
                  <article key={`${feature.title}-${index}`} className="rounded-xl border border-slate-200 bg-white p-5">
                    <FeatureIcon className="h-5 w-5 text-primary" />
                    <h3 className="mt-4 text-sm font-bold">{feature.title}</h3>
                    <p className="mt-2 text-xs leading-5 text-slate-600">{feature.description}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section id="admissions" className="border-y border-amber-200 bg-amber-50/60 px-4 py-12 sm:px-6 sm:py-14">
          <div className="mx-auto grid max-w-6xl items-center gap-6 lg:grid-cols-5">
            <div className="lg:col-span-3">
              <p className="text-xs font-bold uppercase tracking-wider text-primary">Admissions</p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight">Simple steps to join the next intake</h2>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">
                Review admission requirements, estimate fees, and book an entrance assessment through the admissions page.
              </p>
              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                {admissionsConfig.steps.slice(0, 3).map((step) => (
                  <div key={step.stepNumber} className="rounded-xl border border-amber-200 bg-white p-4">
                    <span className="text-[11px] font-bold text-primary">STEP {step.stepNumber}</span>
                    <h3 className="mt-1 text-xs font-bold">{step.title}</h3>
                    <p className="mt-2 text-[11px] leading-5 text-slate-600">{step.description}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 lg:col-span-2">
              <h3 className="text-lg font-bold">Ready to apply?</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">Explore the admission process or contact the school for guidance.</p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link href="/admissions" className="rounded-lg bg-primary px-4 py-2.5 text-xs font-bold text-white hover:opacity-90">Start application</Link>
                <Link href="/contact" className="rounded-lg border border-slate-300 px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50">Contact admissions</Link>
              </div>
            </div>
          </div>
        </section>

        <section id="news" className="px-4 py-12 sm:px-6 sm:py-14">
          <div className="mx-auto max-w-6xl">
            <p className="text-xs font-bold uppercase tracking-wider text-primary">Community updates</p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight">News & upcoming events</h2>
            <div className="mt-6 rounded-xl border border-dashed border-slate-300 bg-white px-6 py-10 text-center">
              <CheckCircle2 className="mx-auto h-7 w-7 text-slate-400" />
              <h3 className="mt-3 text-sm font-bold">No announcements published yet</h3>
              <p className="mx-auto mt-2 max-w-md text-xs leading-5 text-slate-500">
                School announcements and upcoming events will appear here when they are published by the school.
              </p>
            </div>
          </div>
        </section>

        <section id="contact" className="bg-white px-4 py-10 sm:px-6">
          <div className="mx-auto flex max-w-6xl flex-col justify-between gap-5 rounded-2xl bg-primary p-6 text-white sm:p-8 lg:flex-row lg:items-center">
            <div>
              <h2 className="text-xl font-bold sm:text-2xl">Visit our campus or speak with admissions</h2>
              <p className="mt-2 text-xs leading-6 text-white/80">{[address, email, phone].filter(Boolean).join(' • ') || 'Contact details will be provided by your school.'}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              {email && <a href={`mailto:${email}`} className="rounded-lg bg-white px-4 py-2.5 text-xs font-bold text-slate-900 hover:bg-slate-100">Contact admissions</a>}
              {phone && <a href={`tel:${phone.replace(/[^\d+]/g, '')}`} className="rounded-lg border border-white/40 px-4 py-2.5 text-xs font-bold text-white hover:bg-white/10">Call the school</a>}
              {!email && !phone && <Link href="/contact" className="rounded-lg bg-white px-4 py-2.5 text-xs font-bold text-slate-900">Contact the school</Link>}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white px-4 py-9 sm:px-6">
        <div className="mx-auto grid max-w-6xl gap-8 sm:grid-cols-3">
          <div>
            <p className="font-bold">{schoolName}</p>
            <p className="mt-2 text-xs leading-5 text-slate-500">{address || motto}</p>
          </div>
          <div className="space-y-2 text-xs">
            <p className="font-bold">Portal services</p>
            <Link href="/login" className="block text-slate-500 hover:text-primary">Portal login</Link>
            <button type="button" onClick={() => setIsQuickResultOpen(true)} className="block text-left text-slate-500 hover:text-primary">Check term results</button>
            <Link href="/buy-pin" className="block text-slate-500 hover:text-primary">Purchase result PIN</Link>
          </div>
          <div className="space-y-2 text-xs">
            <p className="font-bold">School information</p>
            <a href="#about" className="block text-slate-500 hover:text-primary">About us</a>
            <Link href="/admissions" className="block text-slate-500 hover:text-primary">Admissions</Link>
            <a href="#contact" className="block text-slate-500 hover:text-primary">Contact & visit</a>
          </div>
        </div>
        <div className="mx-auto mt-7 max-w-6xl border-t border-slate-200 pt-5 text-[11px] text-slate-500">
          © {new Date().getFullYear()} {schoolName}. All rights reserved.
        </div>
      </footer>

      <QuickResultModal isOpen={isQuickResultOpen} onClose={() => setIsQuickResultOpen(false)} />
    </div>
  );
}
