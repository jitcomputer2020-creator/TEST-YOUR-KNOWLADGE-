import React, { useState } from 'react';
import {
  Code2,
  FileText,
  Globe,
  LayoutGrid,
  Palette,
  Presentation,
  Wrench,
} from 'lucide-react';
import { WebAppIconKey } from '../types/assessment';

interface WebAppIconProps {
  iconKey: WebAppIconKey;
  customImageUrl?: string;
  name: string;
}

export const WEB_APP_ICON_THEMES: Record<
  WebAppIconKey,
  { badgeGradient: string; categoryText: string }
> = {
  'video-editor': {
    badgeGradient: 'from-indigo-600 via-blue-600 to-cyan-500 shadow-blue-600/30',
    categoryText: 'text-indigo-700',
  },
  'cartoon-studio': {
    badgeGradient: 'from-violet-600 via-blue-600 to-indigo-700 shadow-violet-600/35',
    categoryText: 'text-violet-700',
  },
  'marketing-studio': {
    badgeGradient: 'from-amber-500 via-orange-500 to-rose-600 shadow-[0_0_22px_rgba(245,158,11,0.45)]',
    categoryText: 'text-amber-300',
  },
  'bg-remover': {
    badgeGradient: 'from-[#10B981] to-[#0D9488] shadow-emerald-600/35',
    categoryText: 'text-emerald-700',
  },
  'cyber-cafe': {
    badgeGradient:
      'from-cyan-500 via-blue-600 to-emerald-500 shadow-[0_0_20px_rgba(6,182,212,0.4)]',
    categoryText: 'text-cyan-700',
  },
  'code-studio': {
    badgeGradient: 'from-slate-800 via-blue-800 to-blue-600 shadow-blue-900/25',
    categoryText: 'text-blue-700',
  },
  'design-canvas': {
    badgeGradient: 'from-blue-600 via-indigo-600 to-violet-600 shadow-indigo-600/30',
    categoryText: 'text-indigo-700',
  },
  'cloud-docs': {
    badgeGradient: 'from-sky-600 to-blue-700 shadow-sky-600/25',
    categoryText: 'text-sky-700',
  },
  presentation: {
    badgeGradient: 'from-amber-500 to-orange-600 shadow-amber-500/25',
    categoryText: 'text-amber-700',
  },
  'utility-tools': {
    badgeGradient: 'from-teal-600 to-emerald-600 shadow-teal-600/25',
    categoryText: 'text-teal-700',
  },
  'globe-app': {
    badgeGradient: 'from-cyan-600 to-blue-700 shadow-cyan-600/25',
    categoryText: 'text-cyan-700',
  },
  'app-grid': {
    badgeGradient: 'from-[#0B1E47] to-[#1D4ED8] shadow-blue-900/25',
    categoryText: 'text-blue-700',
  },
};

function renderVectorAppLogo(iconKey: WebAppIconKey) {
  if (iconKey === 'video-editor') {
    return (
      <svg viewBox="0 0 36 36" className="w-8 h-8" fill="none" aria-hidden="true">
        {/* Outer sleek filmstrip / studio frame */}
        <rect
          x="4"
          y="7"
          width="28"
          height="19"
          rx="3.5"
          fill="rgba(255,255,255,0.14)"
          stroke="white"
          strokeWidth="1.9"
        />
        {/* Filmstrip side perforations */}
        <path
          d="M7.5 10.5V12.5M7.5 15.5V17.5M7.5 20.5V22.5M28.5 10.5V12.5M28.5 15.5V17.5M28.5 20.5V22.5"
          stroke="rgba(255,255,255,0.72)"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        {/* Center play triangle */}
        <path
          d="M15.6 12.6L22.2 16.5L15.6 20.4V12.6Z"
          fill="white"
          stroke="white"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        {/* Multi-track timeline bar below frame */}
        <rect x="6" y="29" width="24" height="3" rx="1.5" fill="rgba(255,255,255,0.32)" />
        <rect x="6" y="29" width="14" height="3" rx="1.5" fill="#FDE047" />
        {/* Playhead cut marker */}
        <path d="M20 27.5V33.5" stroke="white" strokeWidth="1.6" strokeLinecap="round" />
        {/* Magic sparkle accent */}
        <path
          d="M29.5 3.5L30.2 5.4L32.1 6.1L30.2 6.8L29.5 8.7L28.8 6.8L26.9 6.1L28.8 5.4L29.5 3.5Z"
          fill="#FDE047"
        />
      </svg>
    );
  }

  if (iconKey === 'cartoon-studio') {
    return (
      <svg viewBox="0 0 36 36" className="w-9 h-9" fill="none" aria-hidden="true">
        <defs>
          <linearGradient id="cubeTop" x1="8" y1="6" x2="26" y2="15" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#93C5FD" />
            <stop offset="100%" stopColor="#38BDF8" />
          </linearGradient>
          <linearGradient id="cubeLeft" x1="6" y1="12" x2="17" y2="28" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#C4B5FD" />
            <stop offset="100%" stopColor="#7C3AED" />
          </linearGradient>
          <linearGradient id="cubeRight" x1="17" y1="12" x2="27" y2="27" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#60A5FA" />
            <stop offset="100%" stopColor="#2563EB" />
          </linearGradient>
          <linearGradient id="starGold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FEF08A" />
            <stop offset="100%" stopColor="#F59E0B" />
          </linearGradient>
        </defs>

        {/* Subtle glossy stage ring behind 3D cube */}
        <ellipse
          cx="16.5"
          cy="28"
          rx="10.5"
          ry="2.5"
          fill="rgba(255,255,255,0.22)"
        />

        {/* 3D Isometric Studio Cube */}
        <path
          d="M16.5 6.8L25.5 11.8L16.5 16.8L7.5 11.8L16.5 6.8Z"
          fill="url(#cubeTop)"
          stroke="rgba(255,255,255,0.9)"
          strokeWidth="1.1"
          strokeLinejoin="round"
        />
        <path
          d="M7.5 11.8L16.5 16.8V26.6L7.5 21.6V11.8Z"
          fill="url(#cubeLeft)"
          stroke="rgba(255,255,255,0.85)"
          strokeWidth="1.1"
          strokeLinejoin="round"
        />
        <path
          d="M25.5 11.8L16.5 16.8V26.6L25.5 21.6V11.8Z"
          fill="url(#cubeRight)"
          stroke="rgba(255,255,255,0.85)"
          strokeWidth="1.1"
          strokeLinejoin="round"
        />
        {/* Glossy highlight bevel on cube */}
        <path
          d="M16.5 8.1L22.8 11.6L16.5 15.1"
          stroke="rgba(255,255,255,0.55)"
          strokeWidth="1"
          strokeLinecap="round"
        />

        {/* Mini Film Clapperboard Overlay (bottom-right) */}
        <g transform="translate(18.5, 19.5)">
          <rect
            x="0"
            y="3.5"
            width="13"
            height="9.2"
            rx="1.8"
            fill="#0F172A"
            stroke="white"
            strokeWidth="1.2"
          />
          <path
            d="M0 3.5L12.5 0.6L13.2 3.2L0.6 5.6Z"
            fill="#FBBF24"
            stroke="white"
            strokeWidth="1"
            strokeLinejoin="round"
          />
          <path
            d="M3.2 2.9L4.6 4.7M7.2 2.0L8.6 3.8"
            stroke="#0F172A"
            strokeWidth="1.1"
            strokeLinecap="round"
          />
          {/* Play icon inside clapperboard */}
          <path d="M5.2 6.4L8.8 8.2L5.2 10V6.4Z" fill="#38BDF8" />
        </g>

        {/* Sparkling Animation Stars */}
        <path
          d="M29.8 4.2L30.6 6.5L32.9 7.3L30.6 8.1L29.8 10.4L29 8.1L26.7 7.3L29 6.5L29.8 4.2Z"
          fill="url(#starGold)"
        />
        <path
          d="M5.2 5.2L5.7 6.6L7.1 7.1L5.7 7.6L5.2 9L4.7 7.6L3.3 7.1L4.7 6.6L5.2 5.2Z"
          fill="#FDE047"
        />
        <circle cx="29.5" cy="14" r="1.1" fill="#FEF08A" />
      </svg>
    );
  }

  if (iconKey === 'marketing-studio') {
    return (
      <svg viewBox="0 0 36 36" className="w-9 h-9" fill="none" aria-hidden="true">
        {/* Rising Growth Chart Bars & Trend Arrow */}
        <rect x="6" y="25" width="3.5" height="6" rx="1" fill="rgba(255,255,255,0.45)" />
        <rect x="11.5" y="22" width="3.5" height="9" rx="1" fill="rgba(255,255,255,0.65)" />
        <rect x="17" y="18.5" width="3.5" height="12.5" rx="1" fill="rgba(254,240,138,0.9)" />
        <path
          d="M6.5 22.5L13 18.5L18.5 14.5L27.5 8.5"
          stroke="#FEF08A"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M23.5 8.2H27.8V12.5"
          stroke="#FEF08A"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Modern Megaphone Emblem */}
        <path
          d="M11 13.5L23.5 8.8V21.2L11 16.5V13.5Z"
          fill="white"
          stroke="rgba(15,23,42,0.22)"
          strokeWidth="0.9"
          strokeLinejoin="round"
        />
        <path
          d="M8.5 13.5H11V16.5H8.5C7.67 16.5 7 15.83 7 15C7 14.17 7.67 13.5 8.5 13.5Z"
          fill="#FDE047"
        />
        <path
          d="M12.5 17.2L14 21.8C14.2 22.4 13.7 23 13.1 23H11.8C11.3 23 10.9 22.7 10.7 22.2L9.5 16.8"
          fill="rgba(255,255,255,0.92)"
        />
        {/* Sound / Broadcast Waves */}
        <path
          d="M26.2 12.2C27.5 13.3 27.5 16.7 26.2 17.8"
          stroke="white"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
        <path
          d="M28.8 10.4C30.8 12.6 30.8 17.4 28.8 19.6"
          stroke="rgba(255,255,255,0.75)"
          strokeWidth="1.6"
          strokeLinecap="round"
        />

        {/* AI Sparkle Star */}
        <path
          d="M30 23.2L30.8 25.5L33.1 26.3L30.8 27.1L30 29.4L29.2 27.1L26.9 26.3L29.2 25.5L30 23.2Z"
          fill="#FEF08A"
        />
        <circle cx="7.5" cy="8.5" r="1.1" fill="#FEF08A" />
      </svg>
    );
  }

  if (iconKey === 'bg-remover') {
    return (
      <svg viewBox="0 0 36 36" className="w-9 h-9" fill="none" aria-hidden="true">
        <defs>
          <clipPath id="bgRemFrameClip">
            <rect x="4.5" y="6.5" width="27" height="23" rx="4" />
          </clipPath>
        </defs>

        {/* Rounded Studio Canvas Frame */}
        <g clipPath="url(#bgRemFrameClip)">
          {/* Left solid backdrop half */}
          <rect x="4.5" y="6.5" width="13.5" height="23" fill="rgba(255,255,255,0.16)" />
          {/* Right transparent checkerboard split */}
          <rect x="18" y="6.5" width="13.5" height="23" fill="rgba(255,255,255,0.08)" />
          <path
            d="M18 6.5H22.5V11H18V6.5ZM27 6.5H31.5V11H27V6.5ZM22.5 11H27V15.5H22.5V11ZM18 15.5H22.5V20H18V15.5ZM27 15.5H31.5V20H27V15.5ZM22.5 20H27V24.5H22.5V20ZM18 24.5H22.5V29.5H18V24.5ZM27 24.5H31.5V29.5H27V24.5Z"
            fill="rgba(255,255,255,0.34)"
          />
          {/* Crisp vertical split line */}
          <path d="M18 6.5V29.5" stroke="rgba(255,255,255,0.75)" strokeWidth="1.2" strokeDasharray="2.2 1.8" />
        </g>

        {/* Outer studio frame outline */}
        <rect
          x="4.5"
          y="6.5"
          width="27"
          height="23"
          rx="4"
          stroke="rgba(255,255,255,0.9)"
          strokeWidth="1.5"
        />

        {/* Crisp Portrait / Subject Cutout Silhouette */}
        <circle
          cx="18"
          cy="14.6"
          r="3.6"
          fill="white"
          stroke="rgba(13,148,136,0.35)"
          strokeWidth="0.9"
        />
        <path
          d="M11.6 26.8C11.6 22.8 14.5 20.1 18 20.1C21.5 20.1 24.4 22.8 24.4 26.8V28.5H11.6V26.8Z"
          fill="white"
          stroke="rgba(13,148,136,0.35)"
          strokeWidth="0.9"
          strokeLinejoin="round"
        />

        {/* Magic Cutout Sparkle Stars */}
        <path
          d="M28.5 4L29.3 6.2L31.5 7L29.3 7.8L28.5 10L27.7 7.8L25.5 7L27.7 6.2L28.5 4Z"
          fill="#FEF08A"
        />
        <path
          d="M7.5 10L8 11.4L9.4 11.9L8 12.4L7.5 13.8L7 12.4L5.6 11.9L7 11.4L7.5 10Z"
          fill="#CCFBF1"
        />
        <circle cx="27.2" cy="24.5" r="1.2" fill="#FEF08A" />
      </svg>
    );
  }

  if (iconKey === 'cyber-cafe') {
    return (
      <svg viewBox="0 0 36 36" className="w-9 h-9" fill="none" aria-hidden="true">
        {/* Sleek Computer Monitor Frame */}
        <rect
          x="4.5"
          y="6.5"
          width="27"
          height="18.5"
          rx="3.2"
          fill="rgba(255,255,255,0.16)"
          stroke="white"
          strokeWidth="1.7"
        />
        {/* Monitor Stand */}
        <path d="M18 25V29.5" stroke="white" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M12.5 29.8H23.5" stroke="#A7F3D0" strokeWidth="2" strokeLinecap="round" />

        {/* Glowing Globe Inside Screen */}
        <circle
          cx="18"
          cy="15.7"
          r="5.8"
          fill="rgba(255,255,255,0.14)"
          stroke="#ECFEFF"
          strokeWidth="1.4"
        />
        <ellipse
          cx="18"
          cy="15.7"
          rx="2.6"
          ry="5.8"
          stroke="#A7F3D0"
          strokeWidth="1.15"
        />
        <path d="M12.3 15.7H23.7" stroke="#A7F3D0" strokeWidth="1.15" />

        {/* Digital Document / PDF Corner Badge */}
        <rect
          x="24.5"
          y="17.5"
          width="7.5"
          height="9"
          rx="1.6"
          fill="#0F172A"
          stroke="#67E8F9"
          strokeWidth="1.2"
        />
        <path
          d="M26.5 20.5H30M26.5 22.8H29.2"
          stroke="#6EE7B7"
          strokeWidth="1.2"
          strokeLinecap="round"
        />

        {/* Digital Signal Sparkle */}
        <path
          d="M29.8 3.6L30.5 5.4L32.3 6.1L30.5 6.8L29.8 8.6L29.1 6.8L27.3 6.1L29.1 5.4L29.8 3.6Z"
          fill="#A7F3D0"
        />
      </svg>
    );
  }

  switch (iconKey) {
    case 'code-studio':
      return <Code2 className="w-7 h-7 text-white" aria-hidden="true" />;
    case 'design-canvas':
      return <Palette className="w-7 h-7 text-white" aria-hidden="true" />;
    case 'cloud-docs':
      return <FileText className="w-7 h-7 text-white" aria-hidden="true" />;
    case 'presentation':
      return <Presentation className="w-7 h-7 text-white" aria-hidden="true" />;
    case 'utility-tools':
      return <Wrench className="w-7 h-7 text-white" aria-hidden="true" />;
    case 'globe-app':
      return <Globe className="w-7 h-7 text-white" aria-hidden="true" />;
    case 'app-grid':
    default:
      return <LayoutGrid className="w-7 h-7 text-white" aria-hidden="true" />;
  }
}

export const WebAppIcon: React.FC<WebAppIconProps> = ({ iconKey, customImageUrl, name }) => {
  const [imgFailed, setImgFailed] = useState(false);
  const theme = WEB_APP_ICON_THEMES[iconKey] ?? WEB_APP_ICON_THEMES['app-grid'];

  if (customImageUrl && !imgFailed) {
    return (
      <div className="w-14 h-14 rounded-2xl overflow-hidden border border-slate-200 bg-slate-100 shadow-md shrink-0">
        <img
          src={customImageUrl}
          alt={name}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover"
        />
      </div>
    );
  }

  return (
    <div
      className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${theme.badgeGradient} shadow-lg flex items-center justify-center shrink-0 ring-1 ring-white/25 transition-transform duration-200 group-hover:scale-105`}
    >
      {renderVectorAppLogo(iconKey)}
    </div>
  );
};
