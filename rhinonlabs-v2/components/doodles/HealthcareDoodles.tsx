import type { ReactNode } from 'react';

/*
 * Hand-drawn doodle illustrations for the /healthcare landing page.
 * Style: dark ink outlines, flat pastel fills set slightly off-register,
 * and a light displacement filter for the wobbly hand-drawn line.
 * Filter ids are hardcoded per illustration so several can share a page.
 */

const INK = '#1A1F36';
const BLUE = '#1C2BFF';
const BLUE_L = '#DDE4FF';
const TEAL = '#2DD4BF';
const TEAL_L = '#CCF5EE';
const CORAL = '#FF8A7A';
const CORAL_L = '#FFE0DA';
const YELLOW = '#FFD166';
const YELLOW_L = '#FFF1C9';

const line = { stroke: INK, strokeWidth: 2.5, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;

function Sketch({ id, seed = 3, scale = 2.2, children }: { id: string; seed?: number; scale?: number; children: ReactNode }) {
  return (
    <>
      <defs>
        <filter id={id} x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed={seed} result="noise" />
          <feDisplacementMap in="SourceGraphic" in2="noise" scale={scale} />
        </filter>
      </defs>
      <g filter={`url(#${id})`} fill="none">{children}</g>
    </>
  );
}

function Sparkle({ x, y, r = 9, color = YELLOW }: { x: number; y: number; r?: number; color?: string }) {
  const k = r * 0.28;
  return (
    <path
      d={`M${x} ${y - r} Q${x + k} ${y - k} ${x + r} ${y} Q${x + k} ${y + k} ${x} ${y + r} Q${x - k} ${y + k} ${x - r} ${y} Q${x - k} ${y - k} ${x} ${y - r}Z`}
      fill={color}
      {...{ stroke: INK, strokeWidth: 2, strokeLinejoin: 'round' }}
    />
  );
}

function Plus({ x, y, color }: { x: number; y: number; color: string }) {
  return <path d={`M${x - 7} ${y} h14 M${x} ${y - 7} v14`} stroke={color} strokeWidth={3.5} strokeLinecap="round" />;
}

/** Hero: your product in the middle, connected to an EHR, a patient app, a payer and a data store. */
export function HeroDoodle({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 520 440" className={className} role="img" aria-label="Doodle of a healthcare product connected to an EHR, a patient app, a payer and a database">
      <Sketch id="dw-hero" seed={4}>
        {/* soft backdrop blob */}
        <path d="M120 120 C150 40 330 30 400 90 C470 150 470 300 380 360 C300 410 150 400 100 330 C60 270 90 190 120 120Z" fill="#F3F5FF" />

        {/* connectors */}
        <g {...line} strokeDasharray="2 9" strokeWidth={3}>
          <path d="M150 112 C178 118 166 146 176 160" />
          <path d="M124 330 C160 332 176 304 204 286" />
          <path d="M392 108 C368 120 380 148 360 162" />
          <path d="M392 328 C362 324 352 302 330 288" />
        </g>
        {[[150, 112], [176, 160], [124, 330], [204, 286], [392, 108], [360, 162], [392, 328], [330, 288]].map(([cx, cy]) => (
          <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={4.5} fill={BLUE} />
        ))}

        {/* product window */}
        <rect x={180} y={150} width={190} height={138} rx={16} fill={BLUE_L} />
        <rect x={170} y={140} width={190} height={138} rx={16} fill="#fff" {...line} />
        <path d="M170 166 H360" {...line} />
        <circle cx={186} cy={153} r={3.5} fill={CORAL} />
        <circle cx={198} cy={153} r={3.5} fill={YELLOW} />
        <circle cx={210} cy={153} r={3.5} fill={TEAL} />
        <path d="M186 226 h30 l10 -30 l15 56 l12 -40 l9 14 h34" stroke={BLUE} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M322 194 c-6 -10 -22 -4 -16 8 c3 6 16 14 16 14 c0 0 13 -8 16 -14 c6 -12 -10 -18 -16 -8z" fill={CORAL} {...{ stroke: INK, strokeWidth: 2.2, strokeLinejoin: 'round' }} />
        <path d="M188 258 h60 M188 268 h36" {...line} strokeWidth={2} />

        {/* EHR clipboard */}
        <rect x={66} y={48} width={88} height={108} rx={10} fill={TEAL_L} />
        <rect x={58} y={40} width={88} height={108} rx={10} fill="#fff" {...line} />
        <rect x={84} y={31} width={36} height={17} rx={6} fill={YELLOW} {...line} />
        <path d="M74 70 h54 M74 86 h40 M74 102 h52 M74 118 h28" {...line} strokeWidth={2} />
        <path d="M122 124 h14 M129 117 v14" stroke={TEAL} strokeWidth={3.5} strokeLinecap="round" />

        {/* patient phone */}
        <rect x={58} y={288} width={70} height={118} rx={14} fill={CORAL_L} />
        <rect x={50} y={280} width={70} height={118} rx={14} fill="#fff" {...line} />
        <path d="M74 292 h22" {...line} strokeWidth={2} />
        <path d="M85 330 c-5 -8 -18 -3 -13 6 c2 5 13 11 13 11 c0 0 11 -6 13 -11 c5 -9 -8 -14 -13 -6z" fill={CORAL} {...{ stroke: INK, strokeWidth: 2, strokeLinejoin: 'round' }} />
        <path d="M66 362 h38 M66 374 h26" {...line} strokeWidth={2} />
        <circle cx={85} cy={388} r={3} fill={INK} />

        {/* payer shield */}
        <path d="M448 48 C466 58 484 60 498 58 C498 106 480 134 448 150 C416 134 398 106 398 58 C412 60 430 58 448 48Z" fill={YELLOW_L} />
        <path d="M440 40 C458 50 476 52 490 50 C490 98 472 126 440 142 C408 126 390 98 390 50 C404 52 422 50 440 40Z" fill="#fff" {...line} />
        <path d="M420 90 l14 14 l26 -28" stroke={TEAL} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" fill="none" />

        {/* data store */}
        <path d="M398 308 v66 c0 8 22 14 50 14 s50 -6 50 -14 v-66" fill={BLUE_L} />
        <path d="M390 300 v66 c0 8 22 14 50 14 s50 -6 50 -14 v-66" fill="#fff" {...line} />
        <ellipse cx={440} cy={300} rx={50} ry={14} fill={BLUE} {...line} />
        <path d="M390 334 c0 8 22 14 50 14 s50 -6 50 -14" {...line} />

        {/* decorations */}
        <Sparkle x={300} y={62} r={12} />
        <Sparkle x={262} y={392} r={9} color={TEAL} />
        <Sparkle x={500} y={240} r={7} color={CORAL} />
        <Plus x={36} y={226} color={CORAL} />
        <Plus x={300} y={330} color={BLUE} />
        <path d="M210 76 q10 -12 20 0 t20 0 t20 0" stroke={BLUE} strokeWidth={3} strokeLinecap="round" fill="none" />
        <circle cx={160} cy={232} r={5} fill="none" stroke={TEAL} strokeWidth={3} />
        <circle cx={480} cy={420} r={4} fill={YELLOW} />
      </Sketch>
    </svg>
  );
}

/** Every customer runs a different EHR: odd-shaped plugs tangled into one product. */
function DifferentEhrsDoodle() {
  return (
    <svg viewBox="0 0 160 110" className="h-24 w-auto" aria-hidden="true">
      <Sketch id="dw-p1" seed={7} scale={1.8}>
        <path d="M34 22 C70 22 60 62 104 56" {...line} strokeWidth={2.2} />
        <path d="M34 56 C62 56 70 28 104 56" {...line} strokeWidth={2.2} />
        <path d="M34 88 C72 88 70 62 104 56" {...line} strokeWidth={2.2} />
        <rect x={14} y={13} width={18} height={18} rx={3} fill={YELLOW} {...line} strokeWidth={2.2} />
        <circle cx={23} cy={56} r={10} fill={TEAL} {...line} strokeWidth={2.2} />
        <path d="M13 97 L33 97 L23 79Z" fill={CORAL} {...line} strokeWidth={2.2} />
        <rect x={108} y={40} width={44} height={42} rx={9} fill={BLUE_L} />
        <rect x={102} y={34} width={44} height={42} rx={9} fill="#fff" {...line} strokeWidth={2.2} />
        <path d="M116 48 c0 -9 17 -9 17 0 c0 6 -8 6 -8 12" {...line} strokeWidth={2.4} />
        <circle cx={125} cy={67} r={2} fill={INK} />
      </Sketch>
    </svg>
  );
}

/** Interoperability: two systems trading data both ways. */
function InteropDoodle() {
  return (
    <svg viewBox="0 0 160 110" className="h-24 w-auto" aria-hidden="true">
      <Sketch id="dw-p2" seed={11} scale={1.8}>
        <rect x={20} y={32} width={44} height={52} rx={9} fill={TEAL_L} />
        <rect x={14} y={26} width={44} height={52} rx={9} fill="#fff" {...line} strokeWidth={2.2} />
        <circle cx={28} cy={44} r={3.5} fill={TEAL} />
        <circle cx={40} cy={44} r={3.5} fill={BLUE} />
        <circle cx={28} cy={58} r={3.5} fill={CORAL} />
        <rect x={108} y={32} width={44} height={52} rx={9} fill={YELLOW_L} />
        <rect x={102} y={26} width={44} height={52} rx={9} fill="#fff" {...line} strokeWidth={2.2} />
        <path d="M112 42 h22 M112 52 h16 M112 62 h22" {...line} strokeWidth={2} />
        <path d="M62 40 C78 26 86 26 98 38 M98 38 l-9 -1 M98 38 l-1 -9" stroke={BLUE} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M98 66 C82 80 74 80 62 68 M62 68 l9 1 M62 68 l1 9" stroke={CORAL} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <Sparkle x={80} y={98} r={6} />
      </Sketch>
    </svg>
  );
}

/** Roadmap outgrows the team: a teetering stack of tickets next to one small engineer. */
function RoadmapDoodle() {
  const cards: [number, number, string][] = [[62, 82, BLUE_L], [68, 66, YELLOW_L], [60, 50, TEAL_L], [70, 34, CORAL_L], [63, 18, BLUE_L]];
  return (
    <svg viewBox="0 0 160 110" className="h-24 w-auto" aria-hidden="true">
      <Sketch id="dw-p3" seed={5} scale={1.8}>
        {cards.map(([x, y, fill]) => (
          <g key={y}>
            <rect x={x} y={y} width={58} height={14} rx={4} fill={fill} {...line} strokeWidth={2.2} />
            <path d={`M${x + 8} ${y + 7} h20`} {...line} strokeWidth={1.8} />
          </g>
        ))}
        <circle cx={30} cy={62} r={8} fill={YELLOW} {...line} strokeWidth={2.2} />
        <path d="M30 70 v18 M30 76 l-8 6 M30 76 l10 -5 M30 88 l-6 13 M30 88 l6 13" {...line} strokeWidth={2.2} />
        <path d="M44 48 q4 6 0 9 q-4 -3 0 -9z" fill={BLUE} />
        <path d="M144 96 V18 M144 18 l-6 8 M144 18 l6 8" {...line} strokeWidth={2.2} strokeDasharray="3 6" />
      </Sketch>
    </svg>
  );
}

/** AI has to be safe to ship: a friendly robot next to a shield with a check. */
function SafeAiDoodle() {
  return (
    <svg viewBox="0 0 160 110" className="h-24 w-auto" aria-hidden="true">
      <Sketch id="dw-p4" seed={9} scale={1.8}>
        <path d="M52 34 v-14" {...line} strokeWidth={2.2} />
        <circle cx={52} cy={16} r={5} fill={CORAL} {...line} strokeWidth={2.2} />
        <rect x={30} y={40} width={56} height={48} rx={12} fill={BLUE_L} />
        <rect x={24} y={34} width={56} height={48} rx={12} fill="#fff" {...line} strokeWidth={2.2} />
        <circle cx={40} cy={55} r={4.5} fill={INK} />
        <circle cx={64} cy={55} r={4.5} fill={INK} />
        <path d="M42 69 q10 7 20 0" {...line} strokeWidth={2.2} />
        <path d="M124 28 C136 34 146 35 154 34 C154 62 144 78 124 88 C104 78 94 62 94 34 C102 35 112 34 124 28Z" fill={TEAL_L} />
        <path d="M120 24 C132 30 142 31 150 30 C150 58 140 74 120 84 C100 74 90 58 90 30 C98 31 108 30 120 24Z" fill="#fff" {...line} strokeWidth={2.2} />
        <path d="M108 54 l8 8 l16 -17" stroke={TEAL} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </Sketch>
    </svg>
  );
}

export const PainDoodles = [DifferentEhrsDoodle, InteropDoodle, RoadmapDoodle, SafeAiDoodle];

/** AI with people accountable: the robot hands over a draft, the person approves it. */
export function AiReviewDoodle({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 380 260" className={className} role="img" aria-label="Doodle of an AI assistant handing a draft to a person who approves it">
      <Sketch id="dw-ai" seed={6}>
        <path d="M24 226 q170 -14 336 0" {...line} strokeWidth={2.2} />

        {/* person */}
        <path d="M52 222 c0 -48 18 -78 42 -78 s42 30 42 78z" fill={BLUE} {...line} />
        <circle cx={94} cy={106} r={26} fill={YELLOW_L} {...line} />
        <path d="M70 100 c4 -22 40 -28 50 -4 c-14 -2 -30 -6 -36 -16 c-4 10 -8 16 -14 20z" fill={INK} />
        <circle cx={86} cy={110} r={2.5} fill={INK} />
        <circle cx={102} cy={110} r={2.5} fill={INK} />
        <path d="M88 120 q6 5 12 0" {...line} strokeWidth={2} />
        <path d="M126 176 C144 168 150 160 160 152" {...line} />

        {/* approval bubble */}
        <path d="M120 22 h70 a14 14 0 0 1 14 14 v26 a14 14 0 0 1 -14 14 h-44 l-14 14 v-14 h-12 a14 14 0 0 1 -14 -14 v-26 a14 14 0 0 1 14 -14z" fill="#fff" {...line} />
        <path d="M140 50 l10 10 l22 -22" stroke={TEAL} strokeWidth={5} strokeLinecap="round" strokeLinejoin="round" fill="none" />

        {/* draft document */}
        <g transform="rotate(-8 190 150)">
          <rect x={168} y={116} width={52} height={66} rx={7} fill={CORAL_L} />
          <rect x={162} y={110} width={52} height={66} rx={7} fill="#fff" {...line} />
          <path d="M172 128 h30 M172 140 h24 M172 152 h30 M172 164 h16" {...line} strokeWidth={2} />
        </g>

        {/* robot */}
        <path d="M292 60 v-18" {...line} />
        <circle cx={292} cy={36} r={7} fill={CORAL} {...line} />
        <rect x={262} y={68} width={70} height={56} rx={14} fill={TEAL_L} />
        <rect x={256} y={60} width={70} height={56} rx={14} fill="#fff" {...line} />
        <circle cx={276} cy={86} r={5} fill={INK} />
        <circle cx={306} cy={86} r={5} fill={INK} />
        <path d="M280 100 q11 8 22 0" {...line} strokeWidth={2.2} />
        <rect x={262} y={122} width={58} height={74} rx={12} fill={TEAL} {...line} />
        <circle cx={291} cy={150} r={8} fill="#fff" {...line} strokeWidth={2} />
        <path d="M262 150 C244 154 232 148 220 142" {...line} />
        <path d="M276 196 v26 M306 196 v26" {...line} />

        <Sparkle x={236} y={48} r={11} />
        <Sparkle x={350} y={160} r={7} color={BLUE} />
        <Plus x={30} y={150} color={CORAL} />
      </Sketch>
    </svg>
  );
}

function WorkflowReviewDoodle() {
  return (
    <svg viewBox="0 0 72 64" className="h-14 w-auto" aria-hidden="true">
      <Sketch id="dw-s1" seed={2} scale={1.4}>
        <circle cx={30} cy={28} r={18} fill={TEAL_L} {...line} />
        <path d="M43 41 l16 16" {...line} strokeWidth={5} />
        <circle cx={22} cy={24} r={3.5} fill={BLUE} />
        <circle cx={36} cy={24} r={3.5} fill={CORAL} />
        <circle cx={29} cy={35} r={3.5} fill={YELLOW} />
        <path d="M22 24 L36 24 L29 35Z" {...line} strokeWidth={1.6} />
      </Sketch>
    </svg>
  );
}

function SprintDoodle() {
  return (
    <svg viewBox="0 0 72 64" className="h-14 w-auto" aria-hidden="true">
      <Sketch id="dw-s2" seed={8} scale={1.4}>
        <path d="M4 30 h10 M2 40 h12 M6 50 h8" stroke={BLUE} strokeWidth={3} strokeLinecap="round" />
        <rect x={34} y={4} width={12} height={7} rx={2} fill={CORAL} {...line} strokeWidth={2.2} />
        <circle cx={40} cy={36} r={22} fill={YELLOW_L} {...line} />
        <path d="M40 36 l9 -10 M40 22 v3 M54 36 h-3 M40 50 v-3 M26 36 h3" {...line} strokeWidth={2.2} />
        <circle cx={40} cy={36} r={2.5} fill={INK} />
      </Sketch>
    </svg>
  );
}

function ReleaseDoodle() {
  return (
    <svg viewBox="0 0 72 64" className="h-14 w-auto" aria-hidden="true">
      <Sketch id="dw-s3" seed={12} scale={1.4}>
        <path d="M30 48 q6 16 6 16 q0 0 6 -16z" fill={CORAL} {...line} strokeWidth={2} />
        <path d="M24 38 l-10 12 l12 -3 M48 38 l10 12 l-12 -3" fill={TEAL} {...line} strokeWidth={2.2} />
        <path d="M36 4 c12 9 16 24 11 44 h-22 c-5 -20 -1 -35 11 -44z" fill={BLUE_L} {...line} />
        <circle cx={36} cy={24} r={6} fill={BLUE} {...line} strokeWidth={2} />
        <Sparkle x={62} y={12} r={6} />
      </Sketch>
    </svg>
  );
}

function HandoverDoodle() {
  return (
    <svg viewBox="0 0 72 64" className="h-14 w-auto" aria-hidden="true">
      <Sketch id="dw-s4" seed={14} scale={1.4}>
        <path d="M6 18 c10 -5 20 -5 30 2 c10 -7 20 -7 30 -2 v36 c-10 -5 -20 -5 -30 2 c-10 -7 -20 -7 -30 -2z" fill={TEAL_L} {...line} />
        <path d="M36 20 v36" {...line} />
        <path d="M14 28 h14 M14 36 h14 M44 28 h14 M44 36 h10" {...line} strokeWidth={1.8} />
        <path d="M54 40 l4 6 l8 -10" stroke={BLUE} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </Sketch>
    </svg>
  );
}

export const StepDoodles = [WorkflowReviewDoodle, SprintDoodle, ReleaseDoodle, HandoverDoodle];

/** CTA: two chat bubbles and a heart, drawn in white for the blue panel. */
export function ConversationDoodle({ className }: { className?: string }) {
  const w = { stroke: '#fff', strokeWidth: 2.5, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;
  return (
    <svg viewBox="0 0 260 220" className={className} aria-hidden="true">
      <Sketch id="dw-cta" seed={10}>
        <path d="M30 30 h120 a16 16 0 0 1 16 16 v44 a16 16 0 0 1 -16 16 h-82 l-22 20 v-20 h-16 a16 16 0 0 1 -16 -16 v-44 a16 16 0 0 1 16 -16z" fill="rgba(255,255,255,0.12)" {...w} />
        <path d="M44 60 h90 M44 76 h60" {...w} />
        <path d="M110 112 h110 a16 16 0 0 1 16 16 v40 a16 16 0 0 1 -16 16 h-12 v20 l-22 -20 h-76 a16 16 0 0 1 -16 -16 v-40 a16 16 0 0 1 16 -16z" fill="rgba(255,255,255,0.2)" {...w} />
        <path d="M165 136 c-7 -11 -24 -4 -17 8 c3 6 17 15 17 15 c0 0 14 -9 17 -15 c7 -12 -10 -19 -17 -8z" fill={CORAL} {...w} />
        <Sparkle x={226} y={50} r={11} />
        <Plus x={30} y={176} color={YELLOW} />
      </Sketch>
    </svg>
  );
}
