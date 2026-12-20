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
    <section className="py-12 sm:py-16 bg-white border-t border-slate-100">
      <div className="w-full max-w-[1540px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
          <ScrollReveal className="flex">
            <div
              className="w-full rounded-3xl p-7 sm:p-8 flex flex-col justify-between min-h-55 shadow-sm"
              style={{
                background: `linear-gradient(145deg, ${palette.primary} 0%, ${palette.primaryHover} 100%)`,
                color: palette.textOnPrimary || '#FFFFFF',
              }}
            >
              <div className="space-y-2">
                <p className="text-[11px] font-semibold uppercase tracking-widest opacity-80">
                  School Calendar
                </p>
                <h2 className="font-sans text-2xl sm:text-3xl font-semibold tracking-tight leading-tight">
                  News & Events
                </h2>
              </div>

              <Link
                href="/events"
                className="nx-press inline-flex items-center gap-1.5 text-xs font-semibold opacity-95 hover:opacity-100 hover:underline pt-6"
              >
                <span>View all events & recaps</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </ScrollReveal>

          {displayEvents.map((evt, idx) => (
            <ScrollReveal key={evt.id} delayMs={(idx + 1) * 75} className="flex">
              <Link
                href={`/events?event=${encodeURIComponent(evt.slug)}`}
                className="nx-surface nx-press group w-full p-6 flex flex-col justify-between hover:shadow-md"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <span
                      className="font-semibold uppercase tracking-wider"
                      style={{ color: palette.eyebrow }}
                    >
                      {evt.category}
                    </span>
                    <span
                      className="font-medium inline-flex items-center gap-1 tabular-nums"
                      style={{ color: palette.mutedText }}
                    >
                      <Calendar className="w-3 h-3" />
                      {formatEventDate(evt.dateIso)}
                    </span>
                  </div>

                  <h3 className="font-sans text-base font-semibold text-slate-900 leading-snug tracking-tight group-hover:underline">
                    {evt.title}
                  </h3>

                  <p
                    className="text-xs leading-relaxed line-clamp-3"
                    style={{ color: palette.mutedText }}
                  >
                    {evt.summary}
                  </p>
                </div>

                <div
                  className="pt-4 mt-4 border-t border-slate-200/70 flex items-center justify-between text-[11px]"
                  style={{ color: palette.mutedText }}
                >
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