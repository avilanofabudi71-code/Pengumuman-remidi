import React from 'react';

interface Smpn4LogoProps {
  className?: string;
}

export const Smpn4Logo: React.FC<Smpn4LogoProps> = ({ className = 'w-12 h-12' }) => {
  return (
    <svg
      viewBox="0 0 120 132"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Logo SMPN 4 Jember"
    >
      {/* Outer Shield Base */}
      <path
        d="M60 6L110 20V64C110 95.5 88.5 117.5 60 126C31.5 117.5 10 95.5 10 64V20L60 6Z"
        fill="#143A6E"
        stroke="#D4A017"
        strokeWidth="4.5"
        strokeLinejoin="round"
      />
      {/* Inner Gold Hairline Shield */}
      <path
        d="M60 13.5L102.5 25.5V63.5C102.5 90.5 84 109.8 60 117.8C36 109.8 17.5 90.5 17.5 63.5V25.5L60 13.5Z"
        fill="#194785"
        stroke="#FACC15"
        strokeWidth="1.5"
        strokeOpacity="0.7"
        strokeLinejoin="round"
      />

      {/* Top Ribbon Text Banner */}
      <path
        d="M23 28.5C35 24 85 24 97 28.5V42.5C85 38.5 35 38.5 23 42.5V28.5Z"
        fill="#FFFFFF"
      />
      <text
        x="60"
        y="37"
        textAnchor="middle"
        fill="#143A6E"
        fontSize="11.5"
        fontWeight="800"
        fontFamily="Plus Jakarta Sans, sans-serif"
        letterSpacing="0.8"
      >
        SMPN 4
      </text>

      {/* 5-Pointed Star */}
      <path
        d="M60 44L62.6 50.8L69.8 51.1L64.1 55.6L66.1 62.6L60 58.6L53.9 62.6L55.9 55.6L50.2 51.1L57.4 50.8L60 44Z"
        fill="#FACC15"
      />

      {/* Torch / Flame & Pillar */}
      <path
        d="M60 59.5C63 63 64 66.5 61.5 69.5C61 70 59 70 58.5 69.5C56 66.5 57 63 60 59.5Z"
        fill="#FDE047"
      />
      <rect x="57.5" y="70" width="5" height="16" rx="1.5" fill="#FACC15" />

      {/* Open Book */}
      <path
        d="M32 76C42 74 52 76.5 60 82C68 76.5 78 74 88 76V93C78 91 68 93.5 60 99C52 93.5 42 91 32 93V76Z"
        fill="#FFFFFF"
        stroke="#0F294D"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <line x1="60" y1="82" x2="60" y2="99" stroke="#143A6E" strokeWidth="1.8" />
      <line x1="38" y1="82" x2="54" y2="85" stroke="#94A3B8" strokeWidth="1.4" strokeLinecap="round" />
      <line x1="38" y1="87" x2="54" y2="90" stroke="#94A3B8" strokeWidth="1.4" strokeLinecap="round" />
      <line x1="82" y1="82" x2="66" y2="85" stroke="#94A3B8" strokeWidth="1.4" strokeLinecap="round" />
      <line x1="82" y1="87" x2="66" y2="90" stroke="#94A3B8" strokeWidth="1.4" strokeLinecap="round" />

      {/* Laurel / Padi Kapas Curves */}
      <path
        d="M27 52C24 66 26 84 36 96"
        stroke="#FACC15"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeDasharray="3 4"
      />
      <path
        d="M93 52C96 66 94 84 84 96"
        stroke="#FACC15"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeDasharray="3 4"
      />

      {/* Bottom Banner */}
      <path
        d="M29 101H91L85 112.5C77 115.5 68 117 60 117C52 117 43 115.5 35 112.5L29 101Z"
        fill="#D4A017"
      />
      <text
        x="60"
        y="112.2"
        textAnchor="middle"
        fill="#0F294D"
        fontSize="10.2"
        fontWeight="800"
        fontFamily="Plus Jakarta Sans, sans-serif"
        letterSpacing="1.2"
      >
        JEMBER
      </text>
    </svg>
  );
};
