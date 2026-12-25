import React, { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Clock3,
  ShieldCheck,
  TrendingUp,
  Users2,
} from 'lucide-react';
import { DashboardMetrics, Offer } from '../types';
import { authService } from '../services/auth';

interface DashboardScreenProps {
  metrics: DashboardMetrics | null;
  offers: Offer[];
  onNavigateToPlacement: (studentId?: string) => void;
  onNavigateToSchools: () => void;
  onRunEngine: () => void;
}

const GLASS = 'bg-white/75 backdrop-blur-md border border-white/90 shadow-[0_8px_32px_rgba(4,13,120,0.08)]';
const GLASS_WELL = 'bg-[#F1F4F3]/65 border border-[#BDC9C6]/60 rounded-lg';
const PRIMARY = '#040d78';
const ACCENT = '#3273c2';
const TEAL = '#005C55';
const SUCCESS = '#116932';
const WARNING = '#9A4507';
const MUTED = '#3E4947';

function shortLabel(name: string, max = 13) {
  if (name.length <= max) return name;
  return `${name.slice(0, max - 1).trimEnd()}…`;
}

function tailLabel(name: string, max = 16) {
  if (name.length <= max) return name;
  return `…${name.slice(-(max - 1)).trimStart()}`;
}

function axisLabel(name: string) {
  const last = name.trim().split(/\s+/).pop() || name;
  return /^\d{2,4}$/.test(last) ? last : tailLabel(name, 10);
}

function pct(value: number, total: number) {
  return total > 0 ? Math.round((value / total) * 1000) / 10 : 0;
}

function HorizontalBarChart({
  items,
  max = 100,
}: {
  items: { label: string; value: number; display: string; color: string; hint?: string }[];
  max?: number;
}) {
  const safeMax = max > 0 ? max : 1;
  return (
    <div className="space-y-4">
      {items.map((item) => (
        <div key={item.label} className="space-y-1.5">
          <div className="flex items-center justify-between gap-3">
            <span className="text-[13px] font-semibold text-[#181C1C]">{item.label}</span>
            <span className="font-mono text-[12px] text-[#3E4947] tabular-nums shrink-0">{item.display}</span>
          </div>
          <div className="w-full h-3 rounded-full bg-[#E5E9E7] overflow-hidden">
            <div
              className="h-full rounded-full transition-all duration-700"
              style={{ width: `${Math.min(100, (item.value / safeMax) * 100)}%`, background: item.color }}
            />
          </div>
          {item.hint ? <div className="text-[11px] text-[#3E4947]">{item.hint}</div> : null}
        </div>
      ))}
    </div>
  );
}

export const DashboardScreen: React.FC<DashboardScreenProps> = ({
  metrics,
  offers,
  onNavigateToPlacement,
  onNavigateToSchools,
}) => {
  const [chartMode, setChartMode] = useState<'filled' | 'approved'>('filled');

  const totalCapacity = offers.reduce((a, b) => a + b.capacity, 0);
  const totalReserved = offers.reduce((a, b) => a + (b.reserved_count || 0), 0);
  const totalApproved = offers.reduce((a, b) => a + (b.approved_count || 0), 0);
  const totalDraft = Math.max(0, totalReserved - totalApproved);
  const totalRemaining = Math.max(0, totalCapacity - totalReserved);
  const user = authService.getCurrentUser();
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';
  const fallbackRate =
    metrics && metrics.total_applicants > 0 ? pct(metrics.fallback_count || 0, metrics.total_applicants) : null;
  const pendingApproval = metrics ? Math.max(0, metrics.assigned_count - metrics.approved_count) : 0;

  const busiest = [...offers].sort(
    (a, b) => pct(b.reserved_count || 0, b.capacity) - pct(a.reserved_count || 0, a.capacity)
  );
  const byDemand = [...offers].sort((a, b) => (b.reserved_count || 0) - (a.reserved_count || 0));
  const chartSchools = busiest.slice(0, 6);
  const valueFor = (offer: Offer) =>
    pct(chartMode === 'filled' ? offer.reserved_count || 0 : offer.approved_count || 0, offer.capacity);
  const peakValue = chartSchools.length ? Math.max(...chartSchools.map(valueFor)) : 0;

  // Oblique 3D bar geometry: flat front, top and side faces (no gradients)
  const baseY = 184;
  const maxH = 150;
  const startX = 52;
  const gap = 86;
  const barWidth = 44;
  const depthX = 12;
  const depthY = -9;
  const target = 85;
  const targetY = baseY - (target / 100) * maxH;
  const BAR_FRONT = TEAL;
  const BAR_TOP = '#80D5CB';
  const BAR_SIDE = '#003B37';

  const seatBars = [
    { label: 'Approved', value: totalApproved, color: SUCCESS },
    { label: 'Waiting for approval', value: totalDraft, color: ACCENT },
    { label: 'Still open', value: totalRemaining, color: '#6E7977' },
  ];

  const preferenceItems = [
    {
      label: 'Got their first choice',
      value: metrics ? metrics.first_choice_rate : 0,
      display: metrics ? `${metrics.first_choice_rate}%` : '—',
      color: TEAL,
      hint: 'Placed in the school they listed first',
    },
    {
      label: 'Got a top-three choice',
      value: metrics ? metrics.top_three_rate : 0,
      display: metrics ? `${metrics.top_three_rate}%` : '—',
      color: ACCENT,
      hint: 'Placed in one of their three listed schools',
    },
    {
      label: 'Matched by AI fallback',
      value: fallbackRate ?? 0,
      display: fallbackRate != null ? `${fallbackRate}%` : '—',
      color: '#80D5CB',
      hint: metrics
        ? `${metrics.fallback_count ?? 0} students got an eligible suggested school`
        : 'Eligible suggested schools, when no choice fits',
    },
  ];

  const kpis = [
    {
      label: 'Placement rate',
      value: metrics ? `${metrics.placement_rate}%` : '—',
      sub: metrics ? `${metrics.assigned_count.toLocaleString()} / ${metrics.total_applicants.toLocaleString()} students placed` : 'Waiting for a first run',
      note: metrics
        ? metrics.violations_count > 0
          ? `${metrics.violations_count} rule violation${metrics.violations_count === 1 ? '' : 's'} to check`
          : 'All rules respected'
        : 'Run placement to see results',
      noteColor: metrics && metrics.violations_count > 0 ? '#BA1A1A' : SUCCESS,
      icon: TrendingUp,
      iconColor: TEAL,
    },
    {
      label: 'Seats filled',
      value: totalCapacity > 0 ? `${pct(totalReserved, totalCapacity)}%` : '—',
      sub: `${totalReserved.toLocaleString()} / ${totalCapacity.toLocaleString()} seats reserved`,
      note: `${totalRemaining.toLocaleString()} seats still open`,
      noteColor: MUTED,
      icon: Users2,
      iconColor: PRIMARY,
    },
    {
      label: 'Waiting for approval',
      value: metrics ? pendingApproval.toLocaleString() : '—',
      sub: metrics ? `${metrics.approved_count.toLocaleString()} approved so far` : 'Waiting for a first run',
      note: metrics ? `${metrics.unassigned_count.toLocaleString()} students unassigned` : 'No proposals yet',
      noteColor: WARNING,
      icon: Clock3,
      iconColor: WARNING,
    },
    {
      label: 'Partner schools',
      value: offers.length > 0 ? offers.length.toLocaleString() : '—',
      sub: `${totalCapacity.toLocaleString()} seats across ${offers.length} schools`,
      note: metrics ? `Run took ${Math.round(metrics.runtime_ms)} ms` : 'Load a cohort to begin',
      noteColor: MUTED,
      icon: CheckCircle2,
      iconColor: TEAL,
    },
  ];

  return (
    <div className="relative min-h-full">
      <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-6">
        {/* Header & controls */}
        <header className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="text-2xl sm:text-[28px] font-bold text-[#181C1C] tracking-tight leading-tight">
                {greeting}, {user?.name || 'officer'}
              </h1>
              {metrics ? (
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#116932]/15 text-[#116932] text-[12px] font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#116932]" aria-hidden="true" />
                  Cohort ready
                </span>
              ) : null}
            </div>
            <p className="text-[13px] text-[#3E4947] max-w-3xl">
              {metrics
                ? `School placements, seat use and approval progress from the latest run (${metrics.mode === 'AI' ? 'AI assisted' : 'standard rules'}). Numbers come from the demo cohort.`
                : 'Load a cohort in Data & Cohort and run placement, and this space will fill in.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              onClick={onNavigateToSchools}
              className="px-4 py-2 rounded-md bg-white/75 backdrop-blur-md border border-[#BDC9C6]/70 text-[13px] font-semibold text-[#181C1C] hover:bg-white transition-colors cursor-pointer"
            >
              View all schools ({offers.length})
            </button>
            <button
              onClick={() => onNavigateToPlacement()}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-md bg-brand text-white text-[13px] font-semibold hover:bg-brand-2 transition-colors shadow-sm cursor-pointer"
            >
              <span>Go to placements</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </header>

        {/* KPI row: deliberately uneven sizes, primary metric leads */}
        <section aria-label="Key placement metrics" className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-start">
          {kpis.map((kpi, index) => {
            const Icon = kpi.icon;
            const spans = [
              'sm:col-span-7 lg:col-span-5',
              'sm:col-span-5 lg:col-span-3',
              'sm:col-span-6 lg:col-span-2',
              'sm:col-span-6 lg:col-span-2',
            ];
            return (
              <article
                key={kpi.label}
                className={`${GLASS} rounded-xl ${spans[index]} ${index === 0 ? 'p-6 gap-5' : 'p-4 gap-3'} flex flex-col`}
              >
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-[13px] font-semibold text-[#3E4947]">{kpi.label}</h2>
                  <Icon className={`${index === 0 ? 'w-6 h-6' : 'w-4 h-4'} shrink-0`} style={{ color: kpi.iconColor }} />
                </div>
                <div className="space-y-1">
                  <p
                    className={`${index === 0 ? 'text-[42px]' : 'text-[28px]'} font-bold text-[#181C1C] tabular-nums leading-none tracking-tight`}
                  >
                    {kpi.value}
                  </p>
                  <p className="text-[12px] text-[#3E4947] tabular-nums">{kpi.sub}</p>
                </div>
                <div className="flex items-center gap-1.5 text-[12px] font-semibold" style={{ color: kpi.noteColor }}>
                  <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: kpi.noteColor }} aria-hidden="true" />
                  <span>{kpi.note}</span>
                </div>
              </article>
            );
          })}
        </section>

        {/* Core analytics row: velocity bar chart + seats distribution */}
        <section aria-label="Placement trends and seat distribution" className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          <article className={`lg:col-span-7 ${GLASS} rounded-xl p-5 sm:p-6 flex flex-col justify-between gap-5`}>
            <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div>
                <h2 className="text-[18px] font-semibold text-[#181C1C]">Placement progress by school</h2>
                <p className="text-[13px] text-[#3E4947] mt-0.5">Seat fill against the 85% target across your busiest schools</p>
              </div>
              <div role="tablist" aria-label="Chart measure" className="inline-flex items-center gap-1 p-1 rounded-full bg-[#F1F4F3]/80 border border-[#BDC9C6]/60 shrink-0">
                <button
                  type="button"
                  role="tab"
                  aria-selected={chartMode === 'filled'}
                  onClick={() => setChartMode('filled')}
                  className={`px-3 py-1 rounded-full text-[12px] font-semibold transition-colors cursor-pointer ${
                    chartMode === 'filled' ? 'bg-white text-brand shadow-sm' : 'text-[#3E4947] hover:text-[#181C1C]'
                  }`}
                >
                  Seats filled
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={chartMode === 'approved'}
                  onClick={() => setChartMode('approved')}
                  className={`px-3 py-1 rounded-full text-[12px] font-semibold transition-colors cursor-pointer ${
                    chartMode === 'approved' ? 'bg-white text-brand shadow-sm' : 'text-[#3E4947] hover:text-[#181C1C]'
                  }`}
                >
                  Approved
                </button>
              </div>
            </header>

            <div className={`${GLASS_WELL} p-4 flex flex-col gap-3`}>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-4">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5" style={{ background: BAR_FRONT }} aria-hidden="true" />
                    <span className="text-[12px] font-semibold text-[#181C1C]">
                      {chartMode === 'filled' ? 'Seats filled %' : 'Approved %'}
                    </span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-4 h-0.5" style={{ background: '#7F4025' }} aria-hidden="true" />
                    <span className="text-[12px] text-[#3E4947]">85% target</span>
                  </span>
                </div>
                <span className="font-mono text-[12px] font-semibold text-brand tabular-nums">
                  Peak: {peakValue.toFixed(1)}%
                </span>
              </div>

              {chartSchools.length > 0 ? (
                <svg
                  viewBox="0 0 600 220"
                  className="w-full h-56 overflow-visible"
                  role="img"
                  aria-label="3D bar chart of school seat fill with 85 percent target line"
                >
                  {[25, 50, 75, 100].map((p) => (
                    <line
                      key={p}
                      x1="36"
                      y1={baseY - (p / 100) * maxH}
                      x2="588"
                      y2={baseY - (p / 100) * maxH}
                      stroke="#BDC9C6"
                      strokeOpacity="0.45"
                      strokeDasharray="3 3"
                    />
                  ))}
                  <line x1="36" y1={baseY} x2="588" y2={baseY} stroke="#BDC9C6" strokeOpacity="0.8" />
                  <line
                    x1={36 + depthX}
                    y1={baseY + depthY}
                    x2="588"
                    y2={baseY + depthY}
                    stroke="#BDC9C6"
                    strokeOpacity="0.45"
                    strokeDasharray="2 4"
                  />
                  {[25, 50, 75, 100].map((p) => (
                    <text key={p} x="0" y={baseY - (p / 100) * maxH + 4} fill={MUTED} fontSize="11" fontFamily="monospace">
                      {p}%
                    </text>
                  ))}
                  <line x1="36" y1={targetY} x2="588" y2={targetY} stroke="#7F4025" strokeWidth="1.5" strokeDasharray="5 4" />

                  {chartSchools.map((offer, i) => {
                    const value = valueFor(offer);
                    const h = Math.max(3, Math.round((value / 100) * maxH));
                    const y = baseY - h;
                    const x = startX + i * gap;
                    return (
                      <g key={offer.offer_id}>
                        <polygon
                          points={`${x + barWidth},${y} ${x + barWidth + depthX},${y + depthY} ${x + barWidth + depthX},${baseY + depthY} ${x + barWidth},${baseY}`}
                          fill={BAR_SIDE}
                        />
                        <polygon
                          points={`${x},${y} ${x + depthX},${y + depthY} ${x + barWidth + depthX},${y + depthY} ${x + barWidth},${y}`}
                          fill={BAR_TOP}
                        />
                        <rect x={x} y={y} width={barWidth} height={h} fill={BAR_FRONT} />
                        <text
                          x={x + barWidth / 2 + depthX / 2}
                          y={y + depthY - 6}
                          textAnchor="middle"
                          fill="#181C1C"
                          fontSize="11"
                          fontWeight="600"
                          fontFamily="monospace"
                        >
                          {value.toFixed(1)}%
                        </text>
                        <text
                          x={x + barWidth / 2}
                          y={baseY + 20}
                          textAnchor="middle"
                          fill={MUTED}
                          fontSize="11"
                          fontFamily="monospace"
                        >
                          {axisLabel(offer.school_name)}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              ) : (
                <div className="text-[13px] text-[#3E4947] py-12 text-center">
                  No schools yet — they will appear here once a cohort is loaded.
                </div>
              )}
            </div>
          </article>

          <article className={`lg:col-span-5 ${GLASS} rounded-xl p-5 sm:p-6 flex flex-col justify-between gap-5`}>
            <header>
              <h2 className="text-[18px] font-semibold text-[#181C1C]">Where the seats went</h2>
              <p className="text-[13px] text-[#3E4947] mt-0.5">How the {totalCapacity.toLocaleString()} available places are being used</p>
            </header>

            <div className="space-y-4">
              {seatBars.map((bar) => {
                const share = pct(bar.value, totalCapacity);
                return (
                  <div key={bar.label} className="space-y-1.5">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-[13px] font-semibold text-[#181C1C]">{bar.label}</span>
                      <span className="font-mono text-[12px] text-[#3E4947] tabular-nums shrink-0">
                        {bar.value.toLocaleString()} · {share}%
                      </span>
                    </div>
                    <div className="w-full h-3 rounded-full bg-[#E5E9E7] overflow-hidden">
                      <div className="h-full rounded-full transition-all duration-700" style={{ width: `${share}%`, background: bar.color }} />
                    </div>
                  </div>
                );
              })}
            </div>

            <footer className="pt-3 border-t border-[#BDC9C6]/50 flex items-center justify-between text-[12px]">
              <span className="text-[#3E4947] tabular-nums">Seats used: {pct(totalReserved, totalCapacity)}%</span>
              <span className="font-semibold text-brand tabular-nums">
                Approved of reserved: {pct(totalApproved, totalReserved)}%
              </span>
            </footer>
          </article>
        </section>

        {/* Bottom row: school benchmarks + top partner schools table */}
        <section aria-label="School benchmarks and demand" className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          <article className={`lg:col-span-5 ${GLASS} rounded-xl p-5 sm:p-6 flex flex-col gap-4`}>
            <header>
              <h2 className="text-[18px] font-semibold text-[#181C1C]">School benchmarks</h2>
              <p className="text-[13px] text-[#3E4947] mt-0.5">Fill rate and approvals by school</p>
            </header>

            <div className="space-y-2.5">
              {busiest.slice(0, 5).map((offer) => {
                const fill = pct(offer.reserved_count || 0, offer.capacity);
                const approved = offer.approved_count || 0;
                return (
                  <div key={offer.offer_id} className="p-3 rounded-lg bg-[#F1F4F3]/70 border border-[#BDC9C6]/40 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <div className="text-[14px] font-semibold text-[#181C1C] truncate">{offer.school_name}</div>
                      <div className="text-[12px] text-[#3E4947] tabular-nums">
                        {offer.reserved_count || 0} / {offer.capacity} seats · {approved} approved
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <div
                        className="text-[13px] font-bold tabular-nums"
                        style={{ color: fill >= 85 ? TEAL : fill < 70 ? WARNING : PRIMARY }}
                      >
                        {fill}%
                      </div>
                      <div className="text-[11px] text-[#3E4947] tabular-nums">{offer.province}</div>
                    </div>
                  </div>
                );
              })}
              {busiest.length === 0 ? (
                <div className="text-[13px] text-[#3E4947] py-8 text-center">No schools to benchmark yet.</div>
              ) : null}
            </div>
          </article>

          <article className={`lg:col-span-7 ${GLASS} rounded-xl p-5 sm:p-6 flex flex-col gap-4`}>
            <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <div>
                <h2 className="text-[18px] font-semibold text-[#181C1C]">Top partner schools</h2>
                <p className="text-[13px] text-[#3E4947] mt-0.5">Schools with the most seats reserved and confirmed</p>
              </div>
              <span className="text-[12px] text-[#3E4947] tabular-nums">{offers.length} active schools</span>
            </header>

            <div className="w-full overflow-x-auto rounded-lg border border-[#BDC9C6]/50">
              <table className="w-full text-left border-collapse">
                <thead className="bg-[#F1F4F3]/80 border-b border-[#BDC9C6]/50">
                  <tr>
                    <th className="px-4 py-2.5 text-[12px] font-semibold text-[#3E4947]">School</th>
                    <th className="px-4 py-2.5 text-[12px] font-semibold text-[#3E4947]">Seats</th>
                    <th className="px-4 py-2.5 text-[12px] font-semibold text-brand">Approved</th>
                    <th className="px-4 py-2.5 text-[12px] font-semibold text-[#3E4947]">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#BDC9C6]/40 bg-white/40">
                  {byDemand.slice(0, 5).map((offer) => {
                    const reserved = offer.reserved_count || 0;
                    const approved = offer.approved_count || 0;
                    const fill = pct(reserved, offer.capacity);
                    const status = reserved >= offer.capacity ? 'Full' : fill >= 85 ? 'Almost full' : 'Open';
                    const badgeStyle =
                      status === 'Full'
                        ? 'bg-[#FFDAD6] text-[#93000A]'
                        : status === 'Almost full'
                          ? 'bg-[#9A4507]/15 text-[#9A4507]'
                          : 'bg-[#C5E6E1] text-[#4A6864]';
                    return (
                      <tr key={offer.offer_id} className="hover:bg-white/70 transition-colors">
                        <td className="px-4 py-3">
                          <div className="text-[14px] font-semibold text-[#181C1C]">{offer.school_name}</div>
                          <div className="text-[12px] text-[#3E4947]">{offer.stage_programme} · {offer.province}</div>
                        </td>
                        <td className="px-4 py-3 text-[13px] text-[#181C1C] tabular-nums">
                          {reserved}/{offer.capacity}
                        </td>
                        <td className="px-4 py-3 font-mono text-[13px] text-[#181C1C] tabular-nums">{approved}</td>
                        <td className="px-4 py-3">
                          <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[12px] font-semibold ${badgeStyle}`}>
                            {status}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                  {byDemand.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="px-4 py-8 text-center text-[13px] text-[#3E4947]">
                        No partner schools yet — load a cohort to see them here.
                      </td>
                    </tr>
                  ) : null}
                </tbody>
              </table>
            </div>
          </article>
        </section>

        {/* Choice alignment + fairness note */}
        <section aria-label="Student choice alignment and safeguards" className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          <article className={`lg:col-span-7 ${GLASS} rounded-xl p-5 sm:p-6 flex flex-col gap-4`}>
            <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
              <div>
                <h2 className="text-[18px] font-semibold text-[#181C1C]">Did students get their choices?</h2>
                <p className="text-[13px] text-[#3E4947] mt-0.5">How close each placement is to what a student asked for</p>
              </div>
              <span className="text-[12px] text-[#3E4947] tabular-nums">
                {metrics ? `${metrics.assigned_count.toLocaleString()} placed` : 'No run yet'}
              </span>
            </header>
            <HorizontalBarChart max={100} items={preferenceItems} />
          </article>

          <article className={`lg:col-span-5 ${GLASS} rounded-xl p-5 sm:p-6 flex flex-col justify-between gap-4`}>
            <div className="flex items-center gap-2.5">
              <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#C5E6E1] text-brand">
                <ShieldCheck className="w-5 h-5" />
              </span>
              <div>
                <h2 className="text-[16px] font-semibold text-[#181C1C]">Fairness checks in place</h2>
                <p className="text-[12px] text-[#3E4947]">Every proposal is checked before it reaches you</p>
              </div>
            </div>
            <p className="text-[13px] text-[#3E4947]">
              Entry requirements, seat limits and one place per student are all respected before an officer approves a seat.
            </p>
            <div className="pt-3 border-t border-[#BDC9C6]/50 flex items-center justify-between gap-3 text-[12px]">
              <span className="inline-flex items-center gap-2 font-semibold text-[#181C1C]">
                <span
                  className={`w-2 h-2 rounded-full ${metrics && metrics.violations_count > 0 ? 'bg-[#BA1A1A]' : 'bg-[#116932]'}`}
                  aria-hidden="true"
                />
                {metrics
                  ? metrics.violations_count > 0
                    ? `${metrics.violations_count} rule violation${metrics.violations_count === 1 ? '' : 's'} to check`
                    : 'No rule violations found'
                  : 'Waiting for a first run'}
              </span>
              {metrics ? <span className="font-mono text-[#3E4947] tabular-nums">{Math.round(metrics.runtime_ms)} ms</span> : null}
            </div>
          </article>
        </section>
      </div>
    </div>
  );
};
