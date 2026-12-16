import { useId } from 'react';

export function SahayakLogo({ size = 28, className = '' }) {
  const uid = useId();
  const bgGradId = `sahayakBg-${uid}`;
  const sparkGradId = `sahayakSpark-${uid}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Sahayak AI Logo"
      style={{ display: 'inline-block', verticalAlign: 'middle', flexShrink: 0 }}
    >
      <defs>
        <linearGradient id={bgGradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#15803d" />
          <stop offset="100%" stopColor="#16a34a" />
        </linearGradient>
        <linearGradient id={sparkGradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fef08a" />
          <stop offset="100%" stopColor="#facc15" />
        </linearGradient>
      </defs>

      {/* Rounded Emerald Squircle */}
      <rect width="32" height="32" rx="9" fill={`url(#${bgGradId})`} />

      {/* Supportive Helping Arc for Citizens */}
      <path
        d="M7 22.8C8.6 19 12 17.2 16 17.2C20 17.2 23.4 19 25 22.8"
        stroke="#ffffff"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <circle cx="16" cy="22.8" r="1.6" fill="#dcfce7" />

      {/* AI Guidance Spark / Beacon Star */}
      <path
        d="M16 4.8L17.3 9.4C17.5 10 18 10.5 18.6 10.7L23.2 12L18.6 13.3C18 13.5 17.5 14 17.3 14.6L16 19.2L14.7 14.6C14.5 14 14 13.5 13.4 13.3L8.8 12L13.4 10.7C14 10.5 14.5 10 14.7 9.4L16 4.8Z"
        fill={`url(#${sparkGradId})`}
      />
    </svg>
  );
}

export default SahayakLogo;
