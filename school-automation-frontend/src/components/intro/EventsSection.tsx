// src/components/intro/EventsSection.tsx
'use client';

import React from 'react';
import Link from 'next/link';
import { SchoolEvent, DerivedPalette } from '@/types/theme';
import { ScrollReveal } from '@/components/intro/ScrollReveal';
import { Calendar, MapPin, ChevronRight } from 'lucide-react';

interface EventsSectionProps {
  events: SchoolEvent[];
  palette: DerivedPalette;
}

function formatEventDate(iso: string) {
  const parsed = new Date(`${iso}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return iso;
  return parsed.toLocaleDateString('en-NG', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export const EventsSection: React.FC<EventsSectionProps> = ({ events, palette }) => {
  const displayEvents = events.slice(0, 3);
  if (displayEvents.length === 0) return null;

  return (
    <section className="py-14 sm:py-20 bg-white border-t border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
          <ScrollReveal className="flex">
            <div
              className="w-full rounded-3xl p-7 sm:p-8 flex flex-col justify-between min-h-55 shadow-sm"
              style={{
                backgroundColor: palette.primary,
                color: palette.textOnPrimary || '#FFFFFF',
              }}
            >
              <div className="space-y-2">
                <p className="text-[11px] font-semibold uppercase tracking-widest opacity-75">
                  School Calendar
                </p>
                <h2 className="font-sans text-2xl sm:text-3xl font-semibold tracking-tight leading-tight">
                  News & Events
                </h2>
              </div>

              <Link
                href="/events"
                className="inline-flex items-center gap-1.5 text-xs font-semibold opacity-95 hover:opacity-100 hover:underline pt-6"
              >
                <span>View all events & recaps</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </ScrollReveal>

          {displayEvents.map((evt, idx) => (
            <ScrollReveal key={evt.id} delayMs={(idx + 1) * 80} className="flex">
              <Link
                href={`/events?event=${encodeURIComponent(evt.slug)}`}
                className="group w-full rounded-3xl bg-[#F8FAFC] hover:bg-white border border-slate-200/70 hover:border-slate-300/80 p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_36px_-18px_rgba(15,23,42,0.16)]"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <span
                      className="font-semibold uppercase tracking-wider"
                      style={{ color: palette.primary }}
                    >
                      {evt.category}
                    </span>
                    <span className="font-medium text-slate-500 inline-flex items-center gap-1 tabular-nums">
                      <Calendar className="w-3 h-3" />
                      {formatEventDate(evt.dateIso)}
                    </span>
                  </div>

                  <h3 className="font-sans text-base font-semibold text-slate-900 leading-snug tracking-tight group-hover:underline">
                    {evt.title}
                  </h3>

                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-3">
                    {evt.summary}
                  </p>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-200/70 flex items-center justify-between text-[11px] text-slate-500">
                  <span className="inline-flex items-center gap-1 truncate pr-2">
                    <MapPin className="w-3 h-3 shrink-0" />
                    <span className="truncate">{evt.venue || 'School Campus'}</span>
                  </span>
                  <ChevronRight
                    className="w-4 h-4 shrink-0 transition-transform group-hover:translate-x-0.5"
                    style={{ color: palette.primary }}
                  />
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};