// src/app/(intro_site)/events/page.tsx
'use client';

import React, { useMemo, useState } from 'react';
import Image from 'next/image';
import { useSearchParams } from 'next/navigation';
import { useSchoolTheme, DEFAULT_INTRO_CONFIG } from '@/hooks/useSchoolTheme';
import { IntroNavbar } from '@/components/intro/IntroNavbar';
import { IntroFooter } from '@/components/intro/IntroFooter';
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

export default function SchoolEventsPage() {
  const searchParams = useSearchParams();
  const { branding, palette, introConfig } = useSchoolTheme();
  const config = introConfig || DEFAULT_INTRO_CONFIG;
  const allEvents = useMemo(() => config.events || [], [config.events]);

  const [category, setCategory] = useState<'ALL' | SchoolEventCategory>('ALL');
  const [timeframe, setTimeframe] = useState<'ALL' | 'UPCOMING' | 'PAST'>('ALL');
  const [search, setSearch] = useState('');
  const [manualSelectedSlug, setManualSelectedSlug] = useState<string | null>(null);
  const [dismissedQuerySlug, setDismissedQuerySlug] = useState<string | null>(null);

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
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-slate-900">
      <IntroNavbar branding={branding} palette={palette} introConfig={config} />

      {/* Page Hero Banner */}
      <section
        className="py-14 sm:py-20 px-4 sm:px-6"
        style={{
          backgroundColor: palette.primary,
          color: palette.textOnPrimary || '#FFFFFF',
        }}
      >
        <div className="max-w-7xl mx-auto space-y-3">
          <p className="text-xs font-bold uppercase tracking-widest opacity-80">
            School Calendar & Highlights
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight">
            Events, News & Campus Galleries
          </h1>
          <p className="text-xs sm:text-sm opacity-85 max-w-2xl leading-relaxed">
            Stay up to date with upcoming assemblies, sports festivals, cultural showcases, and
            recaps from across our school community.
          </p>
        </div>
      </section>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-10 space-y-8">
        {/* Search & Filter Controls */}
        <div className="bg-white border border-slate-200/80 p-4 sm:p-5 space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3.5 top-2.5 h-4 w-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search events, venues, or news..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-3 py-2 text-xs border border-slate-200 rounded-lg outline-none focus:border-slate-400"
              />
            </div>

            <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-lg self-start md:self-auto text-xs font-semibold">
              {(['ALL', 'UPCOMING', 'PAST'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setTimeframe(tab)}
                  className="px-3 py-1.5 rounded-md transition-colors cursor-pointer"
                  style={{
                    backgroundColor: timeframe === tab ? '#FFFFFF' : 'transparent',
                    color: timeframe === tab ? palette.primary : '#475569',
                  }}
                >
                  {tab === 'ALL' ? 'All' : tab === 'UPCOMING' ? 'Upcoming' : 'Past Recaps'}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const active = category === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className="px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wide border transition-colors cursor-pointer"
                  style={{
                    backgroundColor: active ? palette.primary : '#FFFFFF',
                    color: active ? palette.textOnPrimary || '#FFFFFF' : '#475569',
                    borderColor: active ? palette.primary : '#E2E8F0',
                  }}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Event Grid */}
        {filteredEvents.length === 0 ? (
          <div className="bg-white border border-slate-200 p-12 text-center text-sm text-slate-500">
            No events match the selected filters yet.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredEvents.map((evt) => (
              <article
                key={evt.id}
                onClick={() => setManualSelectedSlug(evt.slug)}
                className="group bg-white border border-slate-200/80 hover:border-slate-300 overflow-hidden cursor-pointer transition-all hover:shadow-md flex flex-col"
              >
                <div className="relative h-52 w-full bg-slate-100 overflow-hidden">
                  <Image
                    src={evt.coverImage}
                    alt={evt.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                    unoptimized
                  />
                  <span
                    className="absolute top-3 left-3 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full"
                    style={{
                      backgroundColor: palette.primary,
                      color: palette.textOnPrimary || '#FFFFFF',
                    }}
                  >
                    {evt.category}
                  </span>
                  {evt.galleryImages && evt.galleryImages.length > 0 && (
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-1 rounded-md bg-slate-950/70 text-white">
                      <Images className="w-3 h-3" /> {evt.galleryImages.length} Photos
                    </span>
                  )}
                </div>

                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <p className="text-[11px] font-semibold text-slate-500 inline-flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5" style={{ color: palette.primary }} />
                      {formatDate(evt.dateIso)}
                    </p>
                    <h2 className="font-serif text-xl font-bold text-slate-900 leading-snug group-hover:underline">
                      {evt.title}
                    </h2>
                    <p className="text-xs text-slate-600 leading-relaxed">{evt.summary}</p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-slate-500">
                    {evt.timeWindow && (
                      <span className="inline-flex items-center gap-1">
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
            ))}
          </div>
        )}
      </main>

      {/* Event Details & Photo Gallery Modal */}
      {selectedEvent && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={closeModal}
        >
          <div
            className="bg-white max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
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
                className="absolute top-4 right-4 h-9 w-9 rounded-full bg-slate-950/60 text-white flex items-center justify-center hover:bg-slate-950/80 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 sm:p-8 space-y-5">
              <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
                <span
                  className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full"
                  style={{
                    backgroundColor: palette.primarySubtle,
                    color: palette.primary,
                  }}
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

              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-slate-900">
                {selectedEvent.title}
              </h2>

              <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-line">
                {selectedEvent.body}
              </p>

              {selectedEvent.galleryImages && selectedEvent.galleryImages.length > 0 && (
                <div className="pt-4 border-t border-slate-100 space-y-3">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-700">
                    Event Photo Gallery
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {selectedEvent.galleryImages.map((img, i) => (
                      <div key={`${img}-${i}`} className="relative h-48 bg-slate-100 overflow-hidden">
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