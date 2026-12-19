// src/components/auth/WhiteLabelShowcaseSvg.tsx
'use client';

import React, { useId } from 'react';

interface WhiteLabelShowcaseSvgProps {
  primaryColor: string;
  accentColor?: string;
  className?: string;
}

/**
 * Luxury geometric crest & architectural compass illustration for high-tier
 * white-label tenant login screens. Automatically re-tints per school palette.
 */
export const WhiteLabelShowcaseSvg: React.FC<WhiteLabelShowcaseSvgProps> = ({
  primaryColor,
  accentColor = '#D97706',
  className = '',
}) => {
  const uid = useId().replace(/:/g, '');
  const glowId = `wl-glow-${uid}`;
  const shieldGradId = `wl-shield-${uid}`;
  const ringGradId = `wl-ring-${uid}`;

  return (
    <svg
      viewBox="0 0 640 640"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={glowId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={accentColor} stopOpacity="0.28" />
          <stop offset="55%" stopColor={primaryColor} stopOpacity="0.14" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </radialGradient>

        <linearGradient id={shieldGradId} x1="200" y1="150" x2="440" y2="470" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.22" />
          <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.06" />
          <stop offset="100%" stopColor={accentColor} stopOpacity="0.18" />
        </linearGradient>

        <linearGradient id={ringGradId} x1="80" y1="80" x2="560" y2="560" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.35" />
          <stop offset="50%" stopColor={accentColor} stopOpacity="0.45" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.12" />
        </linearGradient>
      </defs>

      {/* Soft Ambient Radial Glow */}
      <circle cx="320" cy="320" r="270" fill={`url(#${glowId})`} />

      {/* Outer Architectural Guilloche Rings */}
      <circle cx="320" cy="320" r="268" stroke="#FFFFFF" strokeOpacity="0.09" strokeWidth="1" />
      <circle
        cx="320"
        cy="320"
        r="242"
        stroke={`url(#${ringGradId})`}
        strokeWidth="1.25"
        strokeDasharray="6 8"
      />
      <circle cx="320" cy="320" r="210" stroke="#FFFFFF" strokeOpacity="0.14" strokeWidth="1" />
      <circle cx="320" cy="320" r="176" stroke={accentColor} strokeOpacity="0.25" strokeWidth="1" />

      {/* Cardinal Axis Hairlines */}
      <line x1="320" y1="28" x2="320" y2="112" stroke="#FFFFFF" strokeOpacity="0.22" strokeWidth="1" />
      <line x1="320" y1="528" x2="320" y2="612" stroke="#FFFFFF" strokeOpacity="0.22" strokeWidth="1" />
      <line x1="28" y1="320" x2="112" y2="320" stroke="#FFFFFF" strokeOpacity="0.22" strokeWidth="1" />
      <line x1="528" y1="320" x2="612" y2="320" stroke="#FFFFFF" strokeOpacity="0.22" strokeWidth="1" />

      {/* Diamond Anchor Nodes */}
      <path d="M320 42L326 48L320 54L314 48Z" fill={accentColor} fillOpacity="0.85" />
      <path d="M320 586L326 592L320 598L314 592Z" fill={accentColor} fillOpacity="0.85" />
      <path d="M48 314L54 320L48 326L42 320Z" fill="#FFFFFF" fillOpacity="0.55" />
      <path d="M592 314L598 320L592 326L586 320Z" fill="#FFFFFF" fillOpacity="0.55" />

      {/* Subtle Corner Architectural Framing Marks */}
      <path d="M72 108V72H108" stroke="#FFFFFF" strokeOpacity="0.22" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M568 108V72H532" stroke="#FFFFFF" strokeOpacity="0.22" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M72 532V568H108" stroke="#FFFFFF" strokeOpacity="0.22" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M568 532V568H532" stroke="#FFFFFF" strokeOpacity="0.22" strokeWidth="1.5" strokeLinecap="round" />

      {/* Minimalist Laurels Flanking the Shield */}
      <g stroke="#FFFFFF" strokeOpacity="0.3" strokeWidth="1.75" strokeLinecap="round">
        <path d="M180 398C152 364 148 308 168 264" />
        <path d="M160 356L144 344M154 328L137 319M157 298L142 292M170 382L152 378" />
        <path d="M460 398C488 364 492 308 472 264" />
        <path d="M480 356L496 344M486 328L503 319M483 298L498 292M470 382L488 378" />
      </g>

      {/* Outer Institutional Crest Shield */}
      <path
        d="M320 154L430 194V306C430 382 383 442 320 468C257 442 210 382 210 306V194L320 154Z"
        fill={`url(#${shieldGradId})`}
        stroke="#FFFFFF"
        strokeOpacity="0.55"
        strokeWidth="2"
        strokeLinejoin="round"
      />

      {/* Inner Shield Trim */}
      <path
        d="M320 174L412 208V304C412 368 373 418 320 442C267 418 228 368 228 304V208L320 174Z"
        stroke={accentColor}
        strokeOpacity="0.72"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />

      {/* Center Heraldic Cross Divider */}
      <line x1="320" y1="194" x2="320" y2="416" stroke="#FFFFFF" strokeOpacity="0.16" strokeWidth="1" />
      <line x1="242" y1="296" x2="398" y2="296" stroke="#FFFFFF" strokeOpacity="0.16" strokeWidth="1" />

      {/* Top Star / Torch Emblem */}
      <path
        d="M320 212L326.5 230H345L330 241L335.5 259L320 248L304.5 259L310 241L295 230H313.5L320 212Z"
        fill={accentColor}
        fillOpacity="0.92"
      />

      {/* Open Academic Book Silhouette */}
      <g stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path
          d="M258 318C280 318 302 325 320 338C338 325 360 318 382 318V376C360 376 338 382 320 396C302 382 280 376 258 376V318Z"
          fill="#FFFFFF"
          fillOpacity="0.14"
        />
        <line x1="320" y1="338" x2="320" y2="396" strokeOpacity="0.8" />
        <path d="M273 336C286 336 298 340 308 347" strokeOpacity="0.55" strokeWidth="1.5" />
        <path d="M273 352C286 352 298 356 308 363" strokeOpacity="0.55" strokeWidth="1.5" />
        <path d="M367 336C354 336 342 340 332 347" strokeOpacity="0.55" strokeWidth="1.5" />
        <path d="M367 352C354 352 342 356 332 363" strokeOpacity="0.55" strokeWidth="1.5" />
      </g>

      {/* Bottom Foundation Accent Bar */}
      <rect x="276" y="492" width="88" height="3" rx="1.5" fill={accentColor} fillOpacity="0.7" />
      <circle cx="262" cy="493.5" r="2.5" fill="#FFFFFF" fillOpacity="0.55" />
      <circle cx="378" cy="493.5" r="2.5" fill="#FFFFFF" fillOpacity="0.55" />
    </svg>
  );
};

interface SchoolCrestFallbackProps {
  color?: string;
  className?: string;
}

/**
 * Clean inline fallback crest rendered when a tenant's logoUrl is missing or fails to load.
 */
export const SchoolCrestFallback: React.FC<SchoolCrestFallbackProps> = ({
  color = '#1E3A8A',
  className = 'w-9 h-9',
}) => (
  <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
    <path
      d="M32 5L54 13.5V31C54 45.2 44.6 56.5 32 60C19.4 56.5 10 45.2 10 31V13.5L32 5Z"
      fill={color}
      fillOpacity="0.12"
      stroke={color}
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
    <path
      d="M32 12L47.5 18V30.5C47.5 41 40.7 49.4 32 52.2C23.3 49.4 16.5 41 16.5 30.5V18L32 12Z"
      stroke={color}
      strokeWidth="1.5"
      strokeOpacity="0.65"
    />
    <path d="M21 29L32 22.5L43 29L32 35.5L21 29Z" fill={color} />
    <path d="M24 33.5V39.5C24 41.8 27.6 43.5 32 43.5C36.4 43.5 40 41.8 40 39.5V33.5" stroke={color} strokeWidth="2" strokeLinecap="round" />
  </svg>
);