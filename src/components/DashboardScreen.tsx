import React from 'react';
import {
  ArrowRight,
  ShieldCheck,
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

const GLASS = 'bg-white/45 backdrop-blur-xl border border-white/60 shadow-[0_8px_32px_rgba(4,13,120,0.08),0_1px_0_rgba(255,255,255,0.8)_inset]';
const GLASS_SOFT = 'bg-white/35 backdrop-blur-lg border border-white/55 shadow-[0_4px_24px_rgba(4,13,120,0.06),0_1px_0_rgba(255,255,255,0.7)_inset]';

function DonutChart({
  segments,
  size = 180,
  stroke = 22,
  centerLabel,
  centerSub,
}: {
  segments: { value: number; color: string; label: string }[];
  size?: number;
  stroke?: number;
  centerLabel: string;
  centerSub: string;
}) {
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const total = segments.reduce((s, seg) => s + seg.value, 0) || 1;
  let offset = 0;
  return (
    <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="rotate-[-90deg]">
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="rgba(4,13,120,0.08)" strokeWidth={stroke} />
        {segments.map((seg, i) => {
          const dash = (seg.value / total) * circumference;
          const gap = circumference - dash;
          const circle = (
            <circle
              key={i}
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="none"
              stroke={seg.color}
              strokeWidth={stroke}
              strokeDasharray={`${dash} ${gap}`}
              strokeDashoffset={-offset}
              strokeLinecap="butt"
            />
          );
          offset += dash;
          return circle;
        })}
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
        <div className="text-xl font-bold text-brand tabular-nums leading-none">{centerLabel}</div>
        <div className="text-[11px] text-[#64748B] mt-1 leading-tight">{centerSub}</div>
      </div>
    </div>
  );
}

function HorizontalBarChart({
  items,
  max,
}: {
  items: { label: string; value: number; display: string; color: string; hint?: string }[];
  max: number;
}) {
  const safeMax = max > 0 ? max : 1;
  return (
    <div className="space-y-4">
      {items.map((item) => (
        <div key={item.label} className="space-y-1.5">
          <div className="flex items-center justify-between gap-3 text-xs">
            <span className="font-semibold text-brand">{item.label}</span>
            <span className="font-mono text-[#475569] tabular-nums">{item.display}</span>
          </div>
          <div className="h-3 rounded-full bg-white/50 border border-white/70 overflow-hidden backdrop-blur-sm">
            <div
              className="h-full rounded-full transition-all duration-700"
              style={{ width: `${Math.min(100, (item.value / safeMax) * 100)}%`, background: item.color }}
            />
          </div>
          {item.hint ? <div className="text-[11px] text-[#64748B]">{item.hint}</div> : null}
        </div>
      ))}
    </div>
  );
}

function MiniLegend({ items }: { items: { color: string; label: string; value: string }[] }) {
  return (
    <div className="w-full space-y-2.5">
      {items.map((it) => (
        <div key={it.label} className="flex items-center gap-2 text-[11px]">
          <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: it.color }} />
          <span className="text-[#64748B] truncate">{it.label}</span>
          <span className="ml-auto font-bold text-brand tabular-nums shrink-0">{it.value}</span>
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
  const totalCapacity = offers.reduce((a, b) => a + b.capacity, 0);
  const totalReserved = offers.reduce((a, b) => a + (b.reserved_count || 0), 0);
  const totalApproved = offers.reduce((a, b) => a + (b.approved_count || 0), 0);
  const totalDraft = Math.max(0, totalReserved - totalApproved);
  const totalRemaining = Math.max(0, totalCapacity - totalReserved);
  const user = authService.getCurrentUser();
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';
  const fallbackRate =
    metrics && metrics.total_applicants > 0 ? Math.round(((metrics.fallback_count || 0) / metrics.total_applicants) * 1000) / 10 : null;
  const busiest = [...offers].sort(
    (a, b) => (b.reserved_count || 0) / Math.max(b.capacity, 1) - (a.reserved_count || 0) / Math.max(a.capacity, 1)
  );

  const seatSegments = [
    { value: totalApproved, color: '#16a34a', label: 'Approved' },
    { value: totalDraft, color: '#3273c2', label: 'Draft reserved' },
    { value: totalRemaining, color: 'rgba(4,13,120,0.12)', label: 'Remaining' },
  ];

  const outcomeSegments = metrics
    ? [
        { value: metrics.approved_count, color: '#16a34a', label: 'Approved' },
        { value: Math.max(0, metrics.assigned_count - metrics.approved_count), color: '#d97706', label: 'Pending approval' },
        { value: metrics.unassigned_count, color: '#dc2626', label: 'Unassigned' },
      ]
    : [
        { value: 1, color: 'rgba(4,13,120,0.12)', label: 'No data' },
      ];

  const preferenceItems = [
    {
      label: 'Got their first choice',
      value: metrics ? metrics.first_choice_rate : 0,
      display: metrics ? `${metrics.first_choice_rate}%` : '—',
      color: '#3273c2',
      hint: 'Placed in the school they listed first',
    },
    {
      label: 'Got a top-three choice',
      value: metrics ? metrics.top_three_rate : 0,
      display: metrics ? `${metrics.top_three_rate}%` : '—',
      color: '#5b9be8',
      hint: 'Placed in one of their three listed schools',
    },
    {
      label: 'Matched by AI fallback',
      value: fallbackRate ?? 0,
      display: fallbackRate != null ? `${fallbackRate}%` : '—',
      color: '#8fb8ee',
      hint: metrics ? `${metrics.fallback_count ?? 0} students got an eligible suggested school` : 'Eligible suggested schools, when no choice fits',
    },
  ];

  const kpis = [
    {
      label: 'Students in this cohort',
      value: metrics ? metrics.total_applicants.toLocaleString() : '—',
      note: metrics ? `${metrics.unassigned_count} still waiting for a seat` : 'Waiting for a first run',
      accent: '#040d78',
    },
    {
      label: 'Partner schools',
      value: offers.length > 0 ? offers.length.toLocaleString() : '—',
      note: `${totalCapacity.toLocaleString()} seats across them`,
      accent: '#2a63ab',
    },
    {
      label: 'Waiting for approval',
      value: metrics ? (metrics.assigned_count - metrics.approved_count).toLocaleString() : '—',
      note: metrics ? `${metrics.approved_count} approved so far` : 'Waiting for a first run',
      accent: '#d97706',
    },
    {
      label: 'Students placed (draft)',
      value: metrics ? `${metrics.placement_rate}%` : '—',
      note: metrics ? (metrics.violations_count > 0 ? `${metrics.violations_count} rule violation${metrics.violations_count === 1 ? '' : 's'} to check` : 'No rule violations to check') : 'Waiting for a first run',
      accent: metrics && metrics.violations_count > 0 ? '#dc2626' : '#16a34a',
    },
  ];

  return (
    <div className="relative min-h-full overflow-hidden bg-[#f8fafc]">
      {/* Glassmorphism backdrop (dashboard only, no gradients) */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[#f8fafc]" />

      <div className="p-4 sm:p-6 lg:p-8 max-w-7xl mx-auto space-y-6 lg:space-y-8">
        {/* Header */}
        <div className={`${GLASS} rounded-3xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-end justify-between gap-4`}>
          <div>
            <p className="text-xs font-medium text-[#2a63ab]">A quick look at today’s placements</p>
            <h1 className="text-2xl sm:text-3xl font-bold text-ink tracking-tight mt-2">
              {greeting}, <span className="text-accent-text">{user?.name || 'officer'}</span>
            </h1>
            <div className="text-xs font-semibold text-[#64748B] mt-1">
              National Examination & School Inspection Authority (NESA)
            </div>
            <p className="text-sm text-[#64748B] mt-2 max-w-3xl">
              {metrics
                ? `This run used ${metrics.mode === 'AI' ? `AI support (${metrics.model_version})` : 'the standard placement rules'} and finished in ${Math.round(metrics.runtime_ms)} ms. Numbers are from synthetic data and a demo policy.`
                : 'Nothing to show just yet. Load a cohort in Data & Cohort and run placement, and this space will fill in.'}
            </p>
          </div>

          <button
            onClick={() => onNavigateToPlacement()}
            className="w-full sm:w-auto px-5 py-2.5 bg-brand/90 hover:bg-brand text-white text-xs font-semibold rounded-full shadow-[0_8px_20px_rgba(4,13,120,0.25)] backdrop-blur-sm transition-all flex items-center justify-center gap-2 cursor-pointer self-start sm:self-auto"
          >
            <span>Go to placements</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* KPI glass tiles */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {kpis.map((kpi) => (
            <div key={kpi.label} className={`${GLASS_SOFT} rounded-2xl p-5 relative overflow-hidden`}>
              <div className="text-xs font-medium text-[#64748B]">{kpi.label}</div>
              <div className="mt-2 text-3xl font-bold font-sans tabular-nums tracking-tight" style={{ color: kpi.accent }}>
                {kpi.value}
              </div>
              <div className="mt-3 flex items-center gap-2">
                <span className="inline-block h-1.5 w-1.5 rounded-full" style={{ background: kpi.accent }} />
                <span className="text-[12px] text-[#64748B]">{kpi.note}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Charts row */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
          {/* Seat allocation chart */}
          <div className={`xl:col-span-5 ${GLASS} rounded-3xl p-6`}>
            <div className="flex items-start justify-between gap-4 mb-5">
              <div>
                <h2 className="text-base font-bold text-brand">Where the seats went</h2>
                <p className="text-xs text-[#64748B] mt-1">A simple view of how places are being used</p>
              </div>
              <div className="px-3 py-1 rounded-full bg-white/50 border border-white/70 text-[11px] font-semibold text-brand backdrop-blur-sm shrink-0 whitespace-nowrap">
                {totalCapacity.toLocaleString()} seats
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-5">
              <DonutChart
                segments={seatSegments}
                size={150}
                stroke={18}
                centerLabel={totalCapacity > 0 ? `${Math.round((totalReserved / totalCapacity) * 100)}%` : '0%'}
                centerSub="of seats used"
              />
              <div className="flex-1 min-w-0 w-full space-y-4">
                <MiniLegend
                  items={[
                    { color: '#16a34a', label: 'Approved', value: totalApproved.toLocaleString() },
                    { color: '#3273c2', label: 'Waiting for approval', value: totalDraft.toLocaleString() },
                    { color: 'rgba(4,13,120,0.25)', label: 'Still open', value: totalRemaining.toLocaleString() },
                  ]}
                />
                <div className="pt-3 border-t border-white/60">
                  <div className="flex justify-between text-[11px] text-[#64748B] mb-1.5">
                    <span>Seats used</span>
                    <span className="font-mono tabular-nums">{totalReserved.toLocaleString()} / {totalCapacity.toLocaleString()}</span>
                  </div>
                  <div className="h-2.5 rounded-full bg-white/50 border border-white/70 overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${totalCapacity > 0 ? (totalReserved / totalCapacity) * 100 : 0}%`,
                        background: '#3273c2',
                      }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Outcome chart */}
          <div className={`xl:col-span-7 ${GLASS} rounded-3xl p-6`}>
            <div className="flex items-start justify-between gap-4 mb-5">
              <div>
                <h2 className="text-base font-bold text-brand">How every student fared</h2>
                <p className="text-xs text-[#64748B] mt-1">Each student in this run, in one view</p>
              </div>
              {metrics ? (
                <div className="px-3 py-1 rounded-full bg-white/50 border border-white/70 text-[11px] font-semibold text-brand backdrop-blur-sm shrink-0 whitespace-nowrap">
                  {metrics.total_applicants.toLocaleString()} students
                </div>
              ) : null}
            </div>

            <div className="flex flex-col md:flex-row items-center gap-6">
              <DonutChart
                segments={outcomeSegments}
                centerLabel={metrics ? `${metrics.placement_rate}%` : '—'}
                centerSub="placed so far"
              />
              <div className="flex-1 w-full">
                <HorizontalBarChart
                  max={metrics ? metrics.total_applicants : 1}
                  items={[
                    {
                      label: 'Approved',
                      value: metrics ? metrics.approved_count : 0,
                      display: metrics ? `${metrics.approved_count.toLocaleString()} students` : '—',
                      color: '#16a34a',
                      hint: 'Confirmed and ready to go',
                    },
                    {
                      label: 'Pending approval',
                      value: metrics ? Math.max(0, metrics.assigned_count - metrics.approved_count) : 0,
                      display: metrics ? `${Math.max(0, metrics.assigned_count - metrics.approved_count).toLocaleString()} students` : '—',
                      color: '#d97706',
                      hint: 'Waiting for an officer to confirm',
                    },
                    {
                      label: 'Unassigned',
                      value: metrics ? metrics.unassigned_count : 0,
                      display: metrics ? `${metrics.unassigned_count.toLocaleString()} students` : '—',
                      color: '#dc2626',
                      hint: 'No suitable seat under the current rules',
                    },
                  ]}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Preference alignment + Fullest schools */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
          <div className={`xl:col-span-7 ${GLASS} rounded-3xl p-6`}>
            <div className="flex items-start justify-between gap-4 mb-6">
              <div>
                <h2 className="text-base font-bold text-brand">Did students get their choices?</h2>
                <p className="text-xs text-[#64748B] mt-1">How close each placement is to what a student asked for</p>
              </div>
              <div className="px-3 py-1 rounded-full bg-white/50 border border-white/70 text-[11px] font-semibold text-brand backdrop-blur-sm shrink-0 whitespace-nowrap">
                {metrics ? `${metrics.assigned_count.toLocaleString()} placed` : 'No run yet'}
              </div>
            </div>

            <HorizontalBarChart max={100} items={preferenceItems} />

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3 pt-5 border-t border-white/60">
              <div className={`${GLASS_SOFT} rounded-2xl p-4`}>
                <div className="text-[11px] text-[#64748B]">Assigned</div>
                <div className="text-xl font-bold text-brand tabular-nums mt-1">{metrics ? metrics.assigned_count.toLocaleString() : '—'}</div>
                <div className="text-[11px] text-[#64748B] mt-1">Have a proposed school</div>
              </div>
              <div className={`${GLASS_SOFT} rounded-2xl p-4`}>
                <div className="text-[11px] text-[#64748B]">Unassigned</div>
                <div className="text-xl font-bold text-[#b91c1c] tabular-nums mt-1">{metrics ? metrics.unassigned_count.toLocaleString() : '—'}</div>
                <div className="text-[11px] text-[#64748B] mt-1">Could not be placed in this run</div>
              </div>
              <div className={`${GLASS_SOFT} rounded-2xl p-4`}>
                <div className="text-[11px] text-[#64748B]">Runtime</div>
                <div className="text-xl font-bold text-brand tabular-nums mt-1">{metrics ? `${Math.round(metrics.runtime_ms)} ms` : '—'}</div>
                <div className="text-[11px] text-[#64748B] mt-1">Time taken to build the proposals</div>
              </div>
            </div>
          </div>

          <div className={`xl:col-span-5 ${GLASS} rounded-3xl p-6 flex flex-col justify-between gap-6`}>
            <div>
              <div className="flex items-center justify-between gap-4 mb-5">
                <div>
                  <h2 className="text-base font-bold text-brand">Schools filling up fastest</h2>
                  <p className="text-xs text-[#64748B] mt-1">Where demand is highest right now</p>
                </div>
                <button
                  onClick={onNavigateToSchools}
                  className="text-xs text-brand hover:underline font-semibold shrink-0"
                >
                  See all schools ({offers.length})
                </button>
              </div>

              <div className="space-y-4">
                {busiest.slice(0, 5).map((offer) => {
                  const reserved = offer.reserved_count || 0;
                  const cap = offer.capacity || 1;
                  const pct = Math.min(100, (reserved / cap) * 100);
                  const isFull = reserved >= cap;
                  return (
                    <div key={offer.offer_id} className="space-y-1.5">
                      <div className="flex items-center justify-between gap-3 text-xs">
                        <span className="font-semibold text-brand truncate min-w-0">{offer.school_name}</span>
                        <span className={`font-mono text-[11px] shrink-0 tabular-nums ${isFull ? 'text-[#DC2626] font-bold' : 'text-[#64748B]'}`}>
                          {reserved}/{cap}
                        </span>
                      </div>
                      <div className="h-2.5 rounded-full bg-white/50 border border-white/70 overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-700"
                          style={{
                            width: `${pct}%`,
                            background: isFull
                              ? '#dc2626'
                              : '#3273c2',
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
                {busiest.length === 0 ? (
                  <div className="text-sm text-[#64748B] py-8 text-center">No schools yet - they'll appear here once a cohort is loaded.</div>
                ) : null}
              </div>
            </div>

            <div className={`${GLASS_SOFT} rounded-2xl p-4 text-xs space-y-2`}>
              <div className="font-bold text-brand flex items-center gap-2">
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-white/60 border border-white/70">
                  <ShieldCheck className="w-4 h-4 text-accent-text" />
                </span>
                <span>Fairness checks in place</span>
              </div>
              <p className="text-[#64748B] text-[11px] leading-relaxed">
                Every proposal respects entry requirements, seat limits and one place per student before it reaches you.
              </p>
              {metrics ? (
                <div className="flex items-center gap-2 pt-1">
                  <span className={`inline-block w-2 h-2 rounded-full ${metrics.violations_count > 0 ? 'bg-[#DC2626]' : 'bg-emerald-600'}`} />
                  <span className="text-[11px] font-semibold text-brand">
                    {metrics.violations_count > 0
                      ? `${metrics.violations_count} rule violation${metrics.violations_count === 1 ? '' : 's'} to check`
                      : 'No rule violations found'}
                  </span>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};


