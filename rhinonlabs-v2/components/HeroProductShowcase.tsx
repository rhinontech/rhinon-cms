'use client';

import {
  AlertTriangle,
  BarChart3,
  Bell,
  Bot,
  CalendarDays,
  CheckCircle2,
  Clock,
  CreditCard,
  FileText,
  HeartPulse,
  LayoutDashboard,
  MapPin,
  Menu,
  Pill,
  Repeat,
  ShieldCheck,
  Signal,
  Stethoscope,
  TrendingDown,
  TrendingUp,
  Truck,
  Users,
  Wallet,
  Wifi,
  Workflow,
  Wrench,
  type LucideIcon,
} from 'lucide-react';
import { AnimatePresence, motion, useInView } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import {
  INDUSTRY_SHOWCASES,
  IndustryShowcase,
  SHOWCASE_MONTHS,
  ShowcaseIcon,
} from '../data/heroShowcase';
import { useAutoCycle } from './motion/useAutoCycle';

/** Design canvas — the mockup is laid out at this size and scaled to fit, like a screenshot. */
const CANVAS_W = 1230;
const CANVAS_H = 760;
const CYCLE_MS = 6000;
const EASE_OUT = [0.16, 1, 0.3, 1] as const;

const ICONS: Record<ShowcaseIcon, LucideIcon> = {
  dashboard: LayoutDashboard, users: Users, file: FileText, truck: Truck, shield: ShieldCheck,
  chart: BarChart3, clock: Clock, alert: AlertTriangle, heart: HeartPulse, calendar: CalendarDays,
  pill: Pill, stethoscope: Stethoscope, wallet: Wallet, card: CreditCard, repeat: Repeat, bot: Bot,
  workflow: Workflow, check: CheckCircle2, wrench: Wrench, map: MapPin,
};

function Icon({ name, className }: { name: ShowcaseIcon; className?: string }) {
  const C = ICONS[name];
  return <C className={className} aria-hidden="true" />;
}

/** Hero visual: desktop dashboard + companion phone app, cycling through industries. */
export function HeroProductShowcase() {
  const frameRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.56);
  const inView = useInView(frameRef, { amount: 0.3 });
  const [hovered, setHovered] = useState(false);
  const { index, select, progress } = useAutoCycle(INDUSTRY_SHOWCASES.length, CYCLE_MS, inView && !hovered);
  const item = INDUSTRY_SHOWCASES[index];

  useEffect(() => {
    const el = frameRef.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => setScale(entry.contentRect.width / CANVAS_W));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="flex flex-col gap-4 sm:gap-5"
    >
      <div
        ref={frameRef}
        role="img"
        aria-label={`Illustrative ${item.label.toLowerCase()} product concept with sample interface data`}
        className="relative w-full"
        style={{ aspectRatio: `${CANVAS_W} / ${CANVAS_H}` }}
      >
        <span className="absolute left-3 top-3 z-20 rounded-full border border-[#D5DCEB] bg-white/90 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-[#4A5670] shadow-sm sm:left-4 sm:top-4">
          Illustrative concept · sample data
        </span>
        <div
          className="absolute left-0 top-0 origin-top-left"
          style={{ width: CANVAS_W, height: CANVAS_H, transform: `scale(${scale})` }}
        >
          {/* Frosted backdrop band behind the devices */}
          <div className="absolute left-0 top-0 h-[300px] w-full rounded-[40px] border border-white bg-gradient-to-b from-[#E6EBFF] via-[#F1F4FF] to-transparent shadow-[0_28px_50px_-32px_rgba(67,87,220,0.42)]" />
          <div className="absolute left-[420px] top-[-30px] h-[160px] w-[420px] rounded-full bg-[#5B7BFF]/25 blur-3xl" />

          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.5, ease: EASE_OUT }}
              className="absolute inset-0"
            >
              <DashboardMock item={item} />
              <div className="absolute left-[862px] top-[92px] float-y">
                <PhoneMock item={item} />
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="absolute left-[972px] top-[668px] overflow-hidden rounded-2xl bg-[#141A33]/95 px-7 py-4 shadow-[0_20px_40px_-15px_rgba(11,15,25,0.6)] backdrop-blur">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={item.id}
                initial={{ y: 24, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -24, opacity: 0 }}
                transition={{ duration: 0.35, ease: EASE_OUT }}
                className="block font-display text-[26px] font-extrabold uppercase tracking-[0.04em] text-white"
              >
                {item.label}
              </motion.span>
            </AnimatePresence>
          </div>
        </div>
      </div>

      <div role="tablist" aria-label="Product examples by industry" className="flex flex-wrap gap-2 lg:justify-end">
        {INDUSTRY_SHOWCASES.map((ind, i) => {
          const active = i === index;
          return (
            <button
              key={ind.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => select(i)}
              className={`relative overflow-hidden rounded-full px-4 py-2 text-sm font-semibold transition-colors cursor-pointer ${
                active ? 'bg-[#0B0F19] text-white' : 'bg-[#F2F5FC] text-[#4A5670] hover:text-[#0B0F19]'
              }`}
            >
              {ind.label}
              {active && (
                <span className="absolute inset-x-3 bottom-1 h-[2px] overflow-hidden rounded-full bg-white/20">
                  <motion.span style={{ scaleX: progress }} className="absolute inset-0 origin-left bg-[#5B7BFF]" />
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ desktop */

function DashboardMock({ item }: { item: IndustryShowcase }) {
  const d = item.dashboard;
  return (
    <div className="absolute left-[48px] top-[86px] h-[604px] w-[880px] overflow-hidden rounded-[20px] border border-[#E3E8F2] bg-white shadow-[0_42px_78px_-30px_rgba(11,15,25,0.34),0_22px_46px_-30px_rgba(63,82,220,0.5)]">
      <div className="flex h-10 items-center gap-2 border-b border-[#EEF1F7] px-4">
        <span className="h-3 w-3 rounded-full bg-[#FF5F57]" />
        <span className="h-3 w-3 rounded-full bg-[#FEBC2E]" />
        <span className="h-3 w-3 rounded-full bg-[#28C840]" />
        <span className="ml-6 h-6 w-[320px] rounded-md bg-[#F2F5FC] px-3 text-[11px] leading-6 text-[#6B7891]">
          app.{item.brand.toLowerCase()}.com/{d.nav[d.activeNav].label.toLowerCase().replace(/\s+/g, '-')}
        </span>
      </div>

      <div className="flex h-[564px]">
        <aside className="w-[176px] shrink-0 bg-[#0B0F19] px-3 py-4">
          <div className="mb-5 flex items-center gap-2 px-2">
            <span className="flex h-6 w-6 items-center justify-center rounded-md" style={{ background: item.accent }}>
              <Icon name={d.nav[0].icon} className="h-3.5 w-3.5 text-white" />
            </span>
            <span className="text-[14px] font-bold text-white">{item.brand}</span>
          </div>
          <nav className="flex flex-col gap-1">
            {d.nav.map((n, i) => {
              const active = i === d.activeNav;
              return (
                <span
                  key={n.label}
                  className={`flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[11.5px] font-medium ${
                    active ? 'text-white' : 'text-[#A3B8CC]'
                  }`}
                  style={active ? { background: item.accent } : undefined}
                >
                  <Icon name={n.icon} className="h-3.5 w-3.5" />
                  {n.label}
                </span>
              );
            })}
          </nav>
        </aside>

        <main className="flex-1 bg-[#F7F9FE] p-5">
          <h4 className="mb-4 text-[17px] font-bold text-[#0B0F19]">{d.title}</h4>

          <div className="grid grid-cols-[220px_1fr] gap-3">
            <div className="flex h-[196px] flex-col rounded-2xl border border-[#E3E8F2] p-4" style={{ background: `linear-gradient(160deg, ${item.accentSoft}, #FFFFFF 70%)` }}>
              <div className="flex items-center gap-2 text-[11.5px] font-semibold text-[#0B0F19]">
                <span className="h-2.5 w-2.5 rounded-full" style={{ background: item.accent, boxShadow: `0 0 0 4px ${item.accent}22` }} />
                {d.kpi.label}
              </div>
              <div className="mt-auto flex items-end justify-between">
                <motion.span
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.15, ease: EASE_OUT }}
                  className="font-display text-[40px] font-extrabold leading-none tracking-tight text-[#0B0F19]"
                >
                  {d.kpi.value}
                </motion.span>
                {d.kpi.up ? (
                  <TrendingUp className="mb-1 h-6 w-6" style={{ color: item.accent }} aria-hidden="true" />
                ) : (
                  <TrendingDown className="mb-1 h-6 w-6" style={{ color: item.accent }} aria-hidden="true" />
                )}
              </div>
              <p className="mt-2 text-[10.5px] leading-snug text-[#4A5670]">{d.kpi.caption}</p>
            </div>

            <div className="h-[196px] rounded-2xl border border-[#E3E8F2] bg-white p-4">
              <div className="mb-1 flex items-center justify-between">
                <span className="text-[11.5px] font-semibold text-[#0B0F19]">{d.line.title}</span>
                <span className="flex gap-1 text-[9.5px] text-[#6B7891]">
                  {['12 Months', '6 Months', '30 Days'].map((p, i) => (
                    <span key={p} className={`rounded-md px-2 py-0.5 ${i === 0 ? 'border border-[#D5DCEB] text-[#0B0F19]' : ''}`}>{p}</span>
                  ))}
                </span>
              </div>
              <LineChart points={d.line.points} accent={item.accent} tooltipLabel={d.line.tooltipLabel} tooltipValue={d.line.tooltipValue} />
            </div>
          </div>

          <div className="mt-3 grid grid-cols-[1fr_200px] gap-3">
            <div className="h-[262px] rounded-2xl border border-[#E3E8F2] bg-white p-4">
              <span className="text-[11.5px] font-semibold text-[#0B0F19]">{d.bars.title}</span>
              <div className="mt-3 flex h-[210px] gap-4">
                <div className="flex w-[110px] shrink-0 flex-col justify-end pb-6">
                  <span className="font-display text-[30px] font-extrabold leading-none text-[#0B0F19]">{d.bars.stat}</span>
                  <span className="mt-1.5 text-[10px] leading-snug text-[#4A5670]">{d.bars.caption}</span>
                </div>
                <BarChart current={d.bars.current} previous={d.bars.previous} accent={item.accent} />
              </div>
            </div>

            <div className="flex h-[262px] flex-col rounded-2xl border border-[#E3E8F2] bg-white p-4">
              <span className="text-[11.5px] font-semibold text-[#0B0F19]">{d.donut.title}</span>
              <Donut pct={d.donut.pct} accent={item.accent} />
              <div className="mt-auto flex justify-between text-[10px] text-[#4A5670]">
                <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full" style={{ background: item.accent }} />{d.donut.legend[0]}</span>
                <span className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-[#D5DCEB]" />{d.donut.legend[1]}</span>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

function smoothPath(pts: [number, number][]): string {
  return pts.reduce((acc, [x, y], i, a) => {
    if (i === 0) return `M ${x} ${y}`;
    const [px, py] = a[i - 1];
    const cx = (px + x) / 2;
    return `${acc} C ${cx} ${py}, ${cx} ${y}, ${x} ${y}`;
  }, '');
}

function LineChart({ points, accent, tooltipLabel, tooltipValue }: { points: number[]; accent: string; tooltipLabel: string; tooltipValue: string }) {
  const W = 420;
  const H = 130;
  // Scale to the series' own range so the trend reads, like a real analytics chart.
  const min = Math.min(...points);
  const span = Math.max(1, Math.max(...points) - min);
  const xy: [number, number][] = points.map((p, i) => [
    8 + (i * (W - 16)) / (points.length - 1),
    H - 14 - ((p - min) / span) * (H - 44),
  ]);
  const line = smoothPath(xy);
  const area = `${line} L ${xy[xy.length - 1][0]} ${H - 4} L ${xy[0][0]} ${H - 4} Z`;
  const tip = xy[7];
  const gid = `area-${accent.slice(1)}`;
  return (
    <div className="relative">
      <svg viewBox={`0 0 ${W} ${H + 16}`} className="h-[150px] w-full">
        <defs>
          <linearGradient id={gid} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={accent} stopOpacity="0.18" />
            <stop offset="100%" stopColor={accent} stopOpacity="0" />
          </linearGradient>
        </defs>
        {[0, 1, 2, 3].map((g) => (
          <line key={g} x1="0" x2={W} y1={12 + g * 36} y2={12 + g * 36} stroke="#EEF1F7" strokeWidth="1" />
        ))}
        <motion.path d={area} fill={`url(#${gid})`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.5 }} />
        <motion.path
          d={line}
          fill="none"
          stroke={accent}
          strokeWidth="2.2"
          strokeLinecap="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.3, ease: 'easeInOut' }}
        />
        <motion.circle cx={tip[0]} cy={tip[1]} r="4.5" fill="white" stroke={accent} strokeWidth="2.5" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 1, duration: 0.3 }} />
        {SHOWCASE_MONTHS.map((m, i) => (
          <text key={m} x={8 + (i * (W - 16)) / 11} y={H + 12} textAnchor="middle" fontSize="8.5" fill="#8A97AE">{m}</text>
        ))}
      </svg>
      <motion.div
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.05, duration: 0.3 }}
        className="absolute rounded-md border border-[#E3E8F2] bg-white px-2 py-1 text-center shadow-sm"
        style={{ left: `${(tip[0] / W) * 100}%`, top: `${(tip[1] / (H + 16)) * 100}%`, transform: 'translate(-50%, -125%)' }}
      >
        <div className="text-[8.5px] text-[#6B7891]">{tooltipLabel}</div>
        <div className="text-[10.5px] font-bold text-[#0B0F19]">{tooltipValue}</div>
      </motion.div>
    </div>
  );
}

function BarChart({ current, previous, accent }: { current: number[]; previous: number[]; accent: string }) {
  return (
    <div className="flex flex-1 flex-col">
      <div className="flex flex-1 items-end justify-between gap-2 border-b border-[#EEF1F7]">
        {current.map((c, i) => (
          <motion.div
            key={i}
            className="flex w-full max-w-[22px] origin-bottom flex-col overflow-hidden rounded-t-[4px]"
            style={{ height: `${Math.min(100, c + previous[i])}%` }}
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ duration: 0.6, delay: 0.2 + i * 0.04, ease: EASE_OUT }}
          >
            <span style={{ flex: c, background: accent }} />
            <span style={{ flex: previous[i] }} className="bg-[#0B0F19]" />
          </motion.div>
        ))}
      </div>
      <div className="mt-1.5 flex justify-between text-[8.5px] text-[#8A97AE]">
        {SHOWCASE_MONTHS.map((m) => (
          <span key={m} className="w-full max-w-[22px] text-center">{m}</span>
        ))}
      </div>
    </div>
  );
}

function Donut({ pct, accent }: { pct: number; accent: string }) {
  const r = 52;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative mx-auto my-2 h-[140px] w-[140px]">
      <svg viewBox="0 0 140 140" className="h-full w-full -rotate-90">
        <circle cx="70" cy="70" r={r} fill="none" stroke="#E8ECF5" strokeWidth="16" />
        <motion.circle
          cx="70"
          cy="70"
          r={r}
          fill="none"
          stroke={accent}
          strokeWidth="16"
          strokeLinecap="round"
          strokeDasharray={c}
          initial={{ strokeDashoffset: c }}
          animate={{ strokeDashoffset: c * (1 - pct / 100) }}
          transition={{ duration: 1.2, delay: 0.3, ease: EASE_OUT }}
        />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center font-display text-[24px] font-extrabold text-[#0B0F19]">
        {pct}%
      </span>
    </div>
  );
}

/* ------------------------------------------------------------------ phone */

function PhoneMock({ item }: { item: IndustryShowcase }) {
  const p = item.phone;
  const arc = 'M 20 96 A 76 76 0 0 1 172 96';
  return (
    <div className="h-[612px] w-[298px] rounded-[46px] bg-[#0B0F19] p-[9px] shadow-[0_40px_70px_-25px_rgba(11,15,25,0.55)]">
      <div className="relative h-full w-full overflow-hidden rounded-[38px] bg-white">
        <div className="flex items-center justify-between px-6 pt-3 text-[11px] font-semibold text-[#0B0F19]">
          <span>9:41</span>
          <span className="flex items-center gap-1"><Signal className="h-3 w-3" aria-hidden="true" /><Wifi className="h-3 w-3" aria-hidden="true" /><span className="ml-0.5 h-2.5 w-5 rounded-[3px] border border-[#0B0F19] p-[1px]"><span className="block h-full w-3/4 rounded-[1px] bg-[#0B0F19]" /></span></span>
        </div>

        <div className="px-4 pb-4">
          <div className="mt-3 flex items-center justify-between">
            <span className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg" style={{ background: item.accent }}>
                <Icon name={item.dashboard.nav[0].icon} className="h-5 w-5 text-white" />
              </span>
              <span className="text-[13px] font-bold text-[#0B0F19]">{p.title}</span>
            </span>
            <span className="flex items-center gap-2">
              <span className="relative flex h-7 w-7 items-center justify-center rounded-full border border-[#E3E8F2]">
                <Bell className="h-3.5 w-3.5 text-[#0B0F19]" aria-hidden="true" />
                <span className="absolute -right-1 -top-1 flex h-3.5 w-3.5 items-center justify-center rounded-full text-[7px] font-bold text-white" style={{ background: item.accent }}>4</span>
              </span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#E3E8F2]"><Menu className="h-3.5 w-3.5 text-[#0B0F19]" aria-hidden="true" /></span>
            </span>
          </div>

          <div className="mt-3 flex justify-between rounded-lg bg-[#F2F5FC] px-3 py-1.5 text-[9.5px] text-[#4A5670]">
            <span>{p.meta[0]}</span>
            <span className="font-semibold text-[#0B0F19]">{p.meta[1]}</span>
          </div>

          <div className="relative mx-auto mt-2 h-[104px] w-[192px]">
            <svg viewBox="0 0 192 104" className="h-full w-full">
              <path d={arc} fill="none" stroke="#E8ECF5" strokeWidth="9" strokeLinecap="round" />
              <motion.path d={arc} fill="none" stroke={item.accent} strokeWidth="9" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: p.gauge.pct / 100 }} transition={{ duration: 1.2, delay: 0.3, ease: EASE_OUT }} />
            </svg>
            <div className="absolute inset-x-0 bottom-1 text-center">
              <div className="font-display text-[20px] font-extrabold leading-none text-[#0B0F19]">{p.gauge.value}</div>
              <div className="mt-1 text-[8.5px] text-[#6B7891]">{p.gauge.caption}</div>
            </div>
          </div>

          <div className="mt-2 grid grid-cols-3 gap-2">
            {p.stats.map((s) => (
              <div key={s.label} className="rounded-xl border border-[#E3E8F2] px-2 py-1.5 text-center">
                <div className="text-[12px] font-bold text-[#0B0F19]">{s.value}</div>
                <div className="text-[8.5px] text-[#6B7891]">{s.label}</div>
                <div className="mt-1 h-1 overflow-hidden rounded-full bg-[#EEF1F7]">
                  <motion.div className="h-full origin-left rounded-full bg-[#0B0F19]" style={{ width: `${s.pct}%` }} initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 0.8, delay: 0.4 }} />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-2 grid grid-cols-3 rounded-xl border border-[#E3E8F2] py-1.5 text-center">
            {p.rows.map((r, i) => (
              <div key={r.label} className={i > 0 ? 'border-l border-[#E3E8F2]' : ''}>
                <div className="text-[8.5px] text-[#6B7891]">{r.label}</div>
                <div className="text-[11px] font-bold text-[#0B0F19]">{r.value}</div>
              </div>
            ))}
          </div>

          <div className="mt-2 rounded-2xl bg-[#0B0F19] p-3 text-white">
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="text-[8.5px] text-[#A3B8CC]">{p.task.kicker}</div>
                <div className="text-[12.5px] font-bold">{p.task.title}</div>
              </div>
              <span className="shrink-0 rounded-lg px-2.5 py-1 text-[9.5px] font-bold text-white" style={{ background: item.accent }}>{p.task.action}</span>
            </div>
            <div className="mt-2 flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/5 px-2 py-1.5 text-[9px] text-[#C5D3E8]">
              <MapPin className="h-3 w-3 shrink-0" aria-hidden="true" />
              <span className="truncate">{p.task.detail}</span>
            </div>
          </div>

          <div className="mt-2 grid grid-cols-2 gap-2">
            {p.tiles.map((t) => (
              <div key={t.label} className="flex flex-col gap-1 rounded-xl border border-[#E3E8F2] px-2.5 py-2">
                <span style={{ color: item.accent }}><Icon name={t.icon} className="h-3.5 w-3.5" /></span>
                <span className="text-[9.5px] font-medium text-[#0B0F19]">{t.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
