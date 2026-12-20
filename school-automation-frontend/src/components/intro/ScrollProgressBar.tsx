// src/components/intro/ScrollProgressBar.tsx
'use client';

import React, { useEffect, useRef } from 'react';

interface ScrollProgressBarProps {
  primaryColor: string;
  accentColor: string;
}

export const ScrollProgressBar: React.FC<ScrollProgressBarProps> = ({
  primaryColor,
  accentColor,
}) => {
  const barRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${progress})`;
      }
      rafId = 0;
    };

    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div aria-hidden="true" className="w-full h-0.5 bg-transparent overflow-hidden">
      <div
        ref={barRef}
        className="h-full w-full origin-left will-change-transform"
        style={{
          transform: 'scaleX(0)',
          background: `linear-gradient(90deg, ${primaryColor} 0%, ${accentColor} 100%)`,
        }}
      />
    </div>
  );
};