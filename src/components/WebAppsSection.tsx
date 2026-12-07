import React from 'react';
import { ArrowUpRight, LayoutGrid, Play } from 'lucide-react';
import { WebAppCardItem } from '../types/assessment';
import { WEB_APP_ICON_THEMES, WebAppIcon } from './WebAppIcon';

interface WebAppsSectionProps {
  webApps: WebAppCardItem[];
}

export const WebAppsSection: React.FC<WebAppsSectionProps> = ({ webApps }) => {
  const gridColsClass =
    webApps.length === 1
      ? 'grid-cols-1 max-w-md'
      : webApps.length === 2
        ? 'grid-cols-1 md:grid-cols-2'
        : webApps.length === 4
          ? 'grid-cols-1 md:grid-cols-2 xl:grid-cols-4'
          : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3';

  return (
    <section
      id="web-apps"
      aria-labelledby="web-apps-heading"
      className="bg-slate-50 border-t border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 mb-8 border-b border-slate-200">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-md bg-blue-50 border border-blue-200 text-xs font-semibold tracking-wider text-[#1D4ED8] mb-3">
              <LayoutGrid className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>PRODUCTIVITY &amp; CREATIVE TOOLS</span>
            </div>

            <h2
              id="web-apps-heading"
              className="font-display font-extrabold text-2xl sm:text-3xl lg:text-4xl text-[#0B1E47] tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              JIT Web Apps
            </h2>

            <p className="mt-2 text-sm sm:text-base text-slate-600 max-w-2xl">
              Launch powerful browser-based creative studios and student productivity applications
              built for JIT learners.
            </p>
          </div>

          <div className="font-mono text-xs font-semibold tabular-nums text-blue-700 shrink-0">
            {webApps.length} {webApps.length === 1 ? 'Web App' : 'Web Apps'}
          </div>
        </div>

        {/* Web Apps Grid */}
        {webApps.length === 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-600">
            No web apps are currently listed. Add apps anytime from the Admin Panel.
          </div>
        ) : (
          <div className={`grid ${gridColsClass} gap-6 items-stretch`}>
            {webApps.map((app, index) => {
              const theme =
                WEB_APP_ICON_THEMES[app.iconKey] ?? WEB_APP_ICON_THEMES['app-grid'];
              const paddedNum = String(index + 1).padStart(2, '0');
              const isCartoonStudio = app.iconKey === 'cartoon-studio';
              const isMarketingStudio = app.iconKey === 'marketing-studio';
              const isBgRemover = app.iconKey === 'bg-remover';
              const isCyberCafe = app.iconKey === 'cyber-cafe';

              if (isMarketingStudio) {
                return (
                  <a
                    key={app.id}
                    href={app.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${app.name} in a new tab`}
                    className="group relative h-full flex flex-col justify-between p-6 bg-slate-900/90 backdrop-blur-md border border-amber-500/30 hover:border-amber-400/80 rounded-2xl shadow-lg hover:shadow-amber-500/20 transition-all duration-300 hover:-translate-y-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-4 mb-5">
                        <WebAppIcon
                          iconKey={app.iconKey}
                          customImageUrl={app.customImageUrl}
                          name={app.name}
                        />
                        <div className="flex items-center gap-2 shrink-0">
                          {app.badgeTag && (
                            <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold tracking-wider bg-gradient-to-r from-amber-400 via-orange-500 to-rose-500 text-slate-950 shadow-[0_0_16px_rgba(245,158,11,0.45)]">
                              {app.badgeTag}
                            </span>
                          )}
                          <span className="font-mono text-xs font-semibold tabular-nums text-amber-300/70">
                            #{paddedNum}
                          </span>
                        </div>
                      </div>

                      <div className="text-xs font-semibold tracking-wide mb-1.5 text-amber-300">
                        {app.category || 'Marketing Automation'} <span aria-hidden="true">·</span>{' '}
                        Browser Studio
                      </div>

                      <h3 className="font-display font-bold text-xl text-white tracking-tight leading-snug group-hover:text-amber-200 transition-colors">
                        {app.name}
                      </h3>

                      <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">
                        {app.description}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-white/10">
                      <span className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-gradient-to-r from-amber-500 via-orange-500 to-rose-600 group-hover:from-amber-400 group-hover:via-orange-400 group-hover:to-rose-500 text-slate-950 font-display font-bold text-sm shadow-md shadow-amber-500/20 transition-all whitespace-nowrap">
                        <span>{app.ctaLabel || 'Launch App'}</span>
                        <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                      </span>
                    </div>
                  </a>
                );
              }

              return (
                <article
                  key={app.id}
                  className={`game-card-hover group relative h-full flex flex-col justify-between rounded-2xl p-6 bg-white border overflow-hidden shadow-[0_6px_20px_-6px_rgba(11,30,71,0.08)] ${
                    isCyberCafe
                      ? 'border-cyan-200/90 hover:border-cyan-400/85 hover:shadow-[0_20px_42px_-10px_rgba(6,182,212,0.26)]'
                      : isBgRemover
                        ? 'border-emerald-200/90 hover:border-emerald-400/85 hover:shadow-[0_20px_42px_-10px_rgba(16,185,129,0.25)]'
                        : isCartoonStudio
                          ? 'border-slate-200 hover:border-violet-400/75 hover:shadow-[0_20px_42px_-10px_rgba(109,40,217,0.24)]'
                          : 'border-slate-200 hover:border-blue-400/75 hover:shadow-[0_20px_42px_-10px_rgba(29,78,216,0.22)]'
                  }`}
                >
                  {isBgRemover && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#10B981] to-[#0D9488]"
                    />
                  )}
                  {isCyberCafe && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-cyan-500 via-blue-600 to-emerald-500"
                    />
                  )}

                  <div>
                    <div className="flex items-start justify-between gap-3 mb-5">
                      <div
                        className={
                          isCyberCafe
                            ? 'p-0.5 rounded-[18px] bg-gradient-to-br from-cyan-400/50 via-blue-400/40 to-emerald-400/50 backdrop-blur-sm'
                            : undefined
                        }
                      >
                        <WebAppIcon
                          iconKey={app.iconKey}
                          customImageUrl={app.customImageUrl}
                          name={app.name}
                        />
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        {app.badgeTag && (
                          <span
                            className={`inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold tracking-wide text-white ${
                              isCyberCafe
                                ? 'bg-gradient-to-r from-cyan-600 via-blue-600 to-emerald-600 shadow-[0_0_14px_rgba(6,182,212,0.38)]'
                                : isBgRemover
                                  ? 'bg-gradient-to-r from-[#10B981] to-[#0D9488] shadow-[0_0_14px_rgba(16,185,129,0.38)]'
                                  : 'bg-gradient-to-r from-violet-600 to-blue-600 shadow-[0_0_14px_rgba(124,58,237,0.4)]'
                            }`}
                          >
                            {app.badgeTag}
                          </span>
                        )}
                        <span className="font-mono text-xs font-semibold tabular-nums text-slate-400">
                          #{paddedNum}
                        </span>
                      </div>
                    </div>

                    <div className={`text-xs font-semibold tracking-wide mb-1.5 ${theme.categoryText}`}>
                      {app.category || 'Web App'} <span aria-hidden="true">•</span> Browser Studio
                    </div>

                    <h3 className="font-display font-bold text-xl text-[#0B1E47] tracking-tight leading-snug">
                      {app.name}
                    </h3>

                    <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                      {app.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100">
                    <a
                      href={app.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-white font-display font-semibold text-sm shadow-sm transition-all whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${
                        isCyberCafe
                          ? 'bg-gradient-to-r from-cyan-600 via-blue-600 to-emerald-600 hover:from-cyan-700 hover:via-blue-700 hover:to-emerald-700 shadow-cyan-600/20 focus-visible:ring-cyan-600'
                          : isBgRemover
                            ? 'bg-gradient-to-r from-[#10B981] to-[#0D9488] hover:from-[#059669] hover:to-[#0F766E] shadow-emerald-600/20 focus-visible:ring-emerald-600'
                            : isCartoonStudio
                              ? 'bg-gradient-to-r from-violet-600 via-indigo-600 to-blue-600 hover:from-violet-700 hover:via-indigo-700 hover:to-blue-700 focus-visible:ring-blue-600'
                              : 'bg-gradient-to-r from-[#0B1E47] to-[#1D4ED8] hover:from-[#102A63] hover:to-[#1E40AF] focus-visible:ring-blue-600'
                      }`}
                    >
                      <Play className="w-3.5 h-3.5 fill-current shrink-0" aria-hidden="true" />
                      <span>{app.ctaLabel || 'Open App'}</span>
                      <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
