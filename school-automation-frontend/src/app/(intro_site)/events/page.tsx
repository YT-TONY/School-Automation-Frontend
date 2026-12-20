// src/app/(intro_site)/events/page.tsx
'use client';

import React, { Suspense, useMemo, useState } from 'react';
import Image from 'next/image';
import { useSearchParams } from 'next/navigation';
import { useSchoolTheme, DEFAULT_INTRO_CONFIG } from '@/hooks/useSchoolTheme';
import { IntroNavbar } from '@/components/intro/IntroNavbar';
import { IntroFooter } from '@/components/intro/IntroFooter';
import { ScrollReveal } from '@/components/intro/ScrollReveal';
import { SchoolCrestLoader } from '@/components/ui/SchoolCrestLoader';
import { SchoolEvent, SchoolEventCategory } from '@/types/theme';
import { Calendar, Clock, MapPin, Search, X, Images } from 'lucide-react';

const CATEGORIES: Array<'ALL' | SchoolEventCategory> = [
  'ALL',
  'ACADEMIC',
  'SPORTS',
  'CULTURAL',
  'PTA',
  'CEREMONY',
  'EXCURSION',
  'NEWS',
];

function formatDate(iso: string) {
  const parsed = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return iso;
  return parsed.toLocaleDateString('en-NG', {
    weekday: 'short',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

function SchoolEventsContent() {
  const searchParams = useSearchParams();
  const { branding, palette, introConfig } = useSchoolTheme();
  const config = introConfig || DEFAULT_INTRO_CONFIG;
  const allEvents = useMemo(() => config.events || [], [config.events]);

  const [category, setCategory] = useState<'ALL' | SchoolEventCategory>('ALL');
  const [timeframe, setTimeframe] = useState<'ALL' | 'UPCOMING' | 'PAST'>('ALL');
  const [search, setSearch] = useState('');
  const [manualSelectedSlug, setManualSelectedSlug] = useState<string | null>(null);
  const [dismissedQuerySlug, setDismissedQuerySlug] = useState<string | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const querySlug = searchParams.get('event');
  const activeSlug =
    manualSelectedSlug || (querySlug && querySlug !== dismissedQuerySlug ? querySlug : null);

  const selectedEvent: SchoolEvent | null = useMemo(() => {
    if (!activeSlug) return null;
    return allEvents.find((e) => e.slug === activeSlug) || null;
  }, [allEvents, activeSlug]);

  const todayIso = useMemo(() => new Date().toISOString().slice(0, 10), []);

  const filteredEvents = useMemo(() => {
    const q = search.trim().toLowerCase();
    return allEvents
      .filter((evt) => {
        if (category !== 'ALL' && evt.category !== category) return false;
        if (timeframe === 'UPCOMING' && evt.dateIso < todayIso) return false;
        if (timeframe === 'PAST' && evt.dateIso >= todayIso) return false;
        if (
          q &&
          !evt.title.toLowerCase().includes(q) &&
          !evt.summary.toLowerCase().includes(q) &&
          !(evt.venue || '').toLowerCase().includes(q)
        ) {
          return false;
        }
        return true;
      })
      .sort((a, b) => b.dateIso.localeCompare(a.dateIso));
  }, [allEvents, category, timeframe, search, todayIso]);

  const closeModal = () => {
    setManualSelectedSlug(null);
    if (querySlug) setDismissedQuerySlug(querySlug);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FBFBFD] text-slate-900">
      <IntroNavbar branding={branding} palette={palette} introConfig={config} />

      {/* Floating Rounded Header */}
      <section className="max-w-7xl w-full mx-auto px-4 sm:px-6 pt-6 sm:pt-8">
        <div
          className="rounded-[28px] sm:rounded-[34px] px-7 sm:px-12 lg:px-16 py-14 sm:py-20 shadow-[0_24px_56px_-24px_rgba(15,23,42,0.34)] space-y-3"
          style={{
            backgroundColor: palette.primary,
            color: palette.textOnPrimary || '#FFFFFF',
          }}
        >
          <p className="text-xs font-semibold uppercase tracking-widest opacity-80">
            School Calendar & Highlights
          </p>
          <h1 className="font-sans text-3xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.08]">
            Events, News & Galleries
          </h1>
          <p className="text-xs sm:text-base opacity-88 max-w-2xl leading-relaxed">
            Upcoming assemblies, sports festivals, cultural showcases, and recaps from across our
            school community.
          </p>
        </div>
      </section>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-10 space-y-8">
        {/* Glass Filter Bar */}
        <div className="rounded-3xl bg-white/90 backdrop-blur-xl border border-slate-200/70 p-4 sm:p-5 space-y-4 shadow-xs">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3.5 top-2.5 h-4 w-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search events, venues, or news..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-3.5 py-2.5 text-xs bg-[#F8FAFC] border border-slate-200/80 rounded-2xl outline-none focus:bg-white focus:border-slate-400"
              />
            </div>

            <div className="inline-flex items-center gap-1 bg-slate-100/90 p-1 rounded-2xl self-start md:self-auto text-xs font-medium">
              {(['ALL', 'UPCOMING', 'PAST'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setTimeframe(tab)}
                  className="px-3.5 py-1.5 rounded-xl transition-all cursor-pointer"
                  style={{
                    backgroundColor: timeframe === tab ? '#FFFFFF' : 'transparent',
                    color: timeframe === tab ? '#0F172A' : '#64748B',
                    boxShadow:
                      timeframe === tab ? '0 2px 6px rgba(15, 23, 42, 0.08)' : 'none',
                  }}
                >
                  {tab === 'ALL' ? 'All' : tab === 'UPCOMING' ? 'Upcoming' : 'Past'}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-4 border-t border-slate-100 pt-3">
            {CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className="text-[11px] font-semibold uppercase tracking-wider pb-1 border-b-2 transition-colors cursor-pointer"
                  style={{
                    color: active ? palette.primary : '#64748B',
                    borderColor: active ? palette.primary : 'transparent',
                  }}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Event Cards */}
        {filteredEvents.length === 0 ? (
          <div className="rounded-3xl bg-white border border-slate-200/70 p-12 text-center text-sm text-slate-500">
            No events match the selected filters yet.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredEvents.map((evt, idx) => (
              <ScrollReveal key={evt.id} delayMs={Math.min(idx, 5) * 60}>
                <article
                  onClick={() => setManualSelectedSlug(evt.slug)}
                  className="group rounded-3xl bg-white border border-slate-200/70 overflow-hidden cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_44px_-20px_rgba(15,23,42,0.18)] flex flex-col h-full"
                >
                  <div className="relative h-52 w-full bg-slate-100 overflow-hidden">
                    {!failedImages[evt.id] ? (
                      <Image
                        src={evt.coverImage}
                        alt={evt.title}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [evt.id]: true }))
                        }
                        unoptimized
                      />
                    ) : (
                      <div
                        className="absolute inset-0"
                        style={{ backgroundColor: palette.primarySubtle }}
                      />
                    )}

                    {evt.galleryImages && evt.galleryImages.length > 0 && (
                      <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 text-[10px] font-medium px-2.5 py-1 rounded-xl bg-slate-950/55 backdrop-blur-md text-white tabular-nums">
                        <Images className="w-3 h-3" /> {evt.galleryImages.length} Photos
                      </span>
                    )}
                  </div>

                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2 text-[11px]">
                        <span
                          className="font-semibold uppercase tracking-wider"
                          style={{ color: palette.primary }}
                        >
                          {evt.category}
                        </span>
                        <span className="text-slate-500 font-medium tabular-nums inline-flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {formatDate(evt.dateIso)}
                        </span>
                      </div>
                      <h2 className="font-sans text-lg font-semibold text-slate-900 leading-snug tracking-tight group-hover:underline">
                        {evt.title}
                      </h2>
                      <p className="text-xs text-slate-600 leading-relaxed">{evt.summary}</p>
                    </div>

                    <div className="pt-3 border-t border-slate-100 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-slate-500">
                      {evt.timeWindow && (
                        <span className="inline-flex items-center gap-1 tabular-nums">
                          <Clock className="w-3 h-3" /> {evt.timeWindow}
                        </span>
                      )}
                      {evt.venue && (
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="w-3 h-3" /> {evt.venue}
                        </span>
                      )}
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        )}
      </main>

      {/* Frosted Modal for Event Recap & Photos */}
      {selectedEvent && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={closeModal}
        >
          <div
            className="bg-white rounded-[30px] max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-64 sm:h-72 w-full bg-slate-900">
              <Image
                src={selectedEvent.coverImage}
                alt={selectedEvent.title}
                fill
                className="object-cover"
                unoptimized
              />
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close event details"
                className="absolute top-4 right-4 h-9 w-9 rounded-full bg-white/25 backdrop-blur-xl text-white flex items-center justify-center hover:bg-white/35 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-5">
              <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 tabular-nums">
                <span
                  className="font-semibold uppercase tracking-wider"
                  style={{ color: palette.primary }}
                >
                  {selectedEvent.category}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" /> {formatDate(selectedEvent.dateIso)}
                </span>
                {selectedEvent.timeWindow && (
                  <span className="inline-flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" /> {selectedEvent.timeWindow}
                  </span>
                )}
                {selectedEvent.venue && (
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" /> {selectedEvent.venue}
                  </span>
                )}
              </div>

              <h2 className="font-sans text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900">
                {selectedEvent.title}
              </h2>

              <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-line">
                {selectedEvent.body}
              </p>

              {selectedEvent.galleryImages && selectedEvent.galleryImages.length > 0 && (
                <div className="pt-4 border-t border-slate-100 space-y-3">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-700">
                    Event Photo Gallery
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {selectedEvent.galleryImages.map((img, i) => (
                      <div
                        key={`${img}-${i}`}
                        className="relative h-48 rounded-2xl bg-slate-100 overflow-hidden"
                      >
                        <Image
                          src={img}
                          alt={`${selectedEvent.title} photo ${i + 1}`}
                          fill
                          className="object-cover"
                          unoptimized
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      <IntroFooter branding={branding} palette={palette} introConfig={config} />
    </div>
  );
}

export default function SchoolEventsPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#FBFBFD] flex items-center justify-center">
          <SchoolCrestLoader schoolName="Loading events..." variant="light" />
        </div>
      }
    >
      <SchoolEventsContent />
    </Suspense>
  );
}