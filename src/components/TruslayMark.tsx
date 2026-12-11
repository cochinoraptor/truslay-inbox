import { useId } from "react";

export function TruslayMark({ className, title }: { className?: string; title?: string }) {
  const uid = useId().replace(/:/g, "");
  const check = `check-${uid}`;
  const white = `white-${uid}`;
  const eye = `eye-${uid}`;
  const glow = `glow-${uid}`;

  return (
    <svg
      viewBox="0 0 200 200"
      className={className}
      role={title ? "img" : "presentation"}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <defs>
        <linearGradient id={check} x1="28" y1="36" x2="168" y2="170" gradientUnits="userSpaceOnUse">
          <stop offset="0" stopColor="#6AA2FF" />
          <stop offset="0.42" stopColor="#2F6BFF" />
          <stop offset="1" stopColor="#1A4FE0" />
        </linearGradient>
        <linearGradient id={white} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#E4EAF3" />
        </linearGradient>
        <radialGradient id={eye} cx="0.42" cy="0.38" r="0.62">
          <stop offset="0" stopColor="#F5FEFF" />
          <stop offset="0.42" stopColor="#3AD8FF" />
          <stop offset="1" stopColor="#0094E8" />
        </radialGradient>
        <filter id={glow} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="1.4" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <path
        d="M38 98 L100 160 L172 40"
        fill="none"
        stroke={`url(#${check})`}
        strokeWidth="32"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <ellipse cx="100" cy="146" rx="18" ry="4.5" fill="#071a4a" opacity="0.45" />

      <g>
        <polygon points="100,16 103.2,26.2 113.6,28.4 103.2,30.6 100,40.8 96.8,30.6 86.4,28.4 96.8,26.2" fill="#2F6BFF" />
        <polygon points="76,24 77.2,27.4 80.8,28.4 77.2,29.4 76,32.8 74.8,29.4 71.2,28.4 74.8,27.4" fill="#3D7CFF" />
        <polygon points="124,22 125,25 128.2,25.8 125,26.6 124,29.6 123,26.6 119.8,25.8 123,25" fill="#3D7CFF" />
        <path d="M100 40.5 V56" stroke="#2F6BFF" strokeWidth="4.2" strokeLinecap="round" />

        <rect x="66" y="70" width="12" height="22" rx="6" fill={`url(#${white})`} />
        <rect x="122" y="70" width="12" height="22" rx="6" fill={`url(#${white})`} />
        <rect x="72" y="56" width="56" height="48" rx="16" fill={`url(#${white})`} />
        <rect x="80" y="64" width="40" height="30" rx="11" fill="#07122E" />
        <path d="M86 72.5c2.2-2.6 5.2-2.6 7.4 0" stroke="#49D7FF" strokeWidth="1.7" strokeLinecap="round" fill="none" />
        <path d="M106.6 72.5c2.2-2.6 5.2-2.6 7.4 0" stroke="#49D7FF" strokeWidth="1.7" strokeLinecap="round" fill="none" />
        <g filter={`url(#${glow})`}>
          <circle cx="92" cy="82" r="5.2" fill={`url(#${eye})`} />
          <circle cx="108" cy="82" r="5.2" fill={`url(#${eye})`} />
        </g>
        <circle cx="90.6" cy="80.4" r="1.5" fill="#F7FEFF" />
        <circle cx="106.6" cy="80.4" r="1.5" fill="#F7FEFF" />

        <ellipse cx="82" cy="118" rx="9" ry="6.5" fill={`url(#${white})`} transform="rotate(-18 82 118)" />
        <ellipse cx="118" cy="118" rx="9" ry="6.5" fill={`url(#${white})`} transform="rotate(18 118 118)" />
        <ellipse cx="100" cy="118" rx="20" ry="17" fill={`url(#${white})`} />
        <circle cx="100" cy="118" r="6.2" fill="#2F6BFF" />
        <circle cx="98.4" cy="116.2" r="2" fill="#8AD8FF" />
        <rect x="88" y="132" width="11" height="9" rx="4.5" fill={`url(#${white})`} />
        <rect x="101" y="132" width="11" height="9" rx="4.5" fill={`url(#${white})`} />
      </g>
    </svg>
  );
}
