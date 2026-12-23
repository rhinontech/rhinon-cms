import type { CSSProperties, ReactElement } from 'react';

/*
 * Hand-drawn doodles for the Services, Solutions and Industries hubs, in the same
 * ink-and-pastel style as TemplateDoodles: navy ink outlines, pastel fills printed
 * a little off-register. Strokes marked data-draw draw themselves in, shapes marked
 * data-pop pop in and data-fill shapes fade in, when wrapped in <DrawIn>.
 * Every drawn path sets pathLength={1} so the CSS can animate any length the same way.
 */

export const INK = '#1A1F36';

type DoodleProps = { className?: string; style?: CSSProperties };
const delay = (s: number): CSSProperties => ({ transitionDelay: `${s}s` });

/** Two loose marker strokes under a word. Scales with the word's width. */
export function ScribbleUnderline({ color, className }: DoodleProps & { color: string }) {
  return (
    <svg viewBox="0 0 220 26" fill="none" className={className}>
      <path data-draw pathLength={1} d="M4 15 C 46 6, 104 5, 156 9 S 206 14, 215 9" stroke={color} strokeWidth={6} strokeLinecap="round" />
      <path data-draw pathLength={1} style={delay(0.45)} d="M18 21 C 70 15, 136 14, 202 18" stroke={color} strokeWidth={4} strokeLinecap="round" opacity={0.65} />
    </svg>
  );
}

/** Loop-the-loop arrow pointing right. */
export function CurlyArrow({ color = INK, className, wait = 0.2 }: DoodleProps & { color?: string; wait?: number }) {
  return (
    <svg viewBox="0 0 120 90" fill="none" className={className}>
      <path
        data-draw
        pathLength={1}
        style={delay(wait)}
        d="M6 74 C 18 34, 58 18, 70 40 C 79 57, 52 66, 54 45 C 56 25, 88 15, 110 21"
        stroke={color}
        strokeWidth={3}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path data-draw pathLength={1} style={delay(wait + 0.9)} d="M97 11 L111 21 L98 32" stroke={color} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Four-point sparkle. */
export function Sparkle({ fill, stroke = INK, className, wait = 0.3 }: DoodleProps & { fill: string; stroke?: string; wait?: number }) {
  return (
    <svg viewBox="0 0 60 60" className={className}>
      <path data-pop style={delay(wait)} d="M30 5 Q34 26 55 30 Q34 34 30 55 Q26 34 5 30 Q26 26 30 5Z" fill={fill} stroke={stroke} strokeWidth={2.5} strokeLinejoin="round" />
    </svg>
  );
}

/** Short wave. */
export function Squiggle({ color, className, wait = 0.4 }: DoodleProps & { color: string; wait?: number }) {
  return (
    <svg viewBox="0 0 70 24" fill="none" className={className}>
      <path data-draw pathLength={1} style={delay(wait)} d="M4 14 q8 -14 16 0 t16 0 t16 0 t14 0" stroke={color} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Three-by-three dot grid. */
export function DotGrid({ color, className, wait = 0.5 }: DoodleProps & { color: string; wait?: number }) {
  return (
    <svg viewBox="0 0 48 48" className={className}>
      <g data-fill style={delay(wait)} fill={color}>
        {[0, 1, 2].flatMap((r) => [0, 1, 2].map((c) => <circle key={`${r}${c}`} cx={8 + c * 16} cy={8 + r * 16} r={3} />))}
      </g>
    </svg>
  );
}

/** Ring drawn twice, a little off-register, over a pastel disc. */
export function OffsetRing({ fill, stroke = INK, className, wait = 0.3 }: DoodleProps & { fill: string; stroke?: string; wait?: number }) {
  return (
    <svg viewBox="0 0 60 60" fill="none" className={className}>
      <circle data-fill style={delay(wait)} cx={34} cy={34} r={19} fill={fill} />
      <circle data-draw pathLength={1} style={delay(wait + 0.1)} cx={28} cy={28} r={19} stroke={stroke} strokeWidth={2.5} />
    </svg>
  );
}

/** Paper plane on a dashed loop: "send us your project". Drawn in one colour for dark panels. */
export function PaperPlane({ color = '#FFFFFF', className }: DoodleProps & { color?: string }) {
  return (
    <svg viewBox="0 0 260 200" fill="none" className={className}>
      <path
        data-fill
        pathLength={1}
        d="M10 182 C 52 150, 40 104, 84 98 C 126 92, 120 146, 88 140 C 58 134, 92 70, 150 70"
        stroke={color}
        strokeWidth={2.5}
        strokeLinecap="round"
        strokeDasharray="0.02 0.025"
        opacity={0.7}
      />
      <path data-draw pathLength={1} style={delay(0.6)} d="M160 62 L250 18 L214 120 L190 92 Z" stroke={color} strokeWidth={3} strokeLinejoin="round" />
      <path data-draw pathLength={1} style={delay(0.9)} d="M250 18 L190 92 L184 122 L200 102" stroke={color} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/* ── Spot icons for "Ways to start" (96×96, ink over off-register pastel) ── */

export type SpotIcon = 'idea' | 'estimate' | 'build' | 'team';

function IdeaIcon({ fill, accent }: { fill: string; accent: string }) {
  return (
    <>
      <path data-fill d="M46 70 C46 62 34 56 34 42 A20 20 0 0 1 74 42 C74 56 62 62 62 70 Z" fill={fill} />
      <path data-draw pathLength={1} d="M42 66 C42 58 30 52 30 38 A20 20 0 0 1 70 38 C70 52 58 58 58 66 Z" stroke={INK} strokeWidth={2.6} strokeLinejoin="round" />
      <path data-draw pathLength={1} style={delay(0.5)} d="M43 73 H57 M45 80 H55 M44 50 L50 42 L56 50" stroke={INK} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round" />
      <path data-draw pathLength={1} style={delay(0.8)} d="M50 10 V3 M25 19 L20 14 M75 19 L80 14 M17 38 H9 M83 38 H91" stroke={accent} strokeWidth={3} strokeLinecap="round" />
    </>
  );
}

function EstimateIcon({ fill, accent }: { fill: string; accent: string }) {
  return (
    <>
      <rect data-fill x={30} y={18} width={44} height={62} rx={8} fill={fill} />
      <rect data-draw pathLength={1} x={25} y={13} width={44} height={62} rx={8} stroke={INK} strokeWidth={2.6} />
      <rect data-draw pathLength={1} style={delay(0.4)} x={32} y={21} width={30} height={12} rx={3} stroke={INK} strokeWidth={2.4} />
      <g data-fill style={delay(0.6)} fill={INK}>
        {[0, 1, 2].flatMap((r) => [0, 1, 2].map((c) => <circle key={`${r}${c}`} cx={36 + c * 11} cy={44 + r * 10} r={2.6} />))}
      </g>
      <circle data-pop style={delay(0.9)} cx={72} cy={72} r={12} fill={accent} stroke={INK} strokeWidth={2.4} />
      <path data-draw pathLength={1} style={delay(1.1)} d="M72 66 V78" stroke={INK} strokeWidth={2.4} strokeLinecap="round" />
    </>
  );
}

function BuildIcon({ fill, accent }: { fill: string; accent: string }) {
  return (
    <>
      <path data-fill d="M52 16 C66 26 70 44 66 62 L38 62 C34 44 38 26 52 16 Z" fill={fill} />
      <path data-draw pathLength={1} d="M48 12 C62 22 66 40 62 58 L34 58 C30 40 34 22 48 12 Z" stroke={INK} strokeWidth={2.6} strokeLinejoin="round" />
      <circle data-draw pathLength={1} style={delay(0.4)} cx={48} cy={34} r={7} stroke={INK} strokeWidth={2.4} />
      <path data-draw pathLength={1} style={delay(0.6)} d="M34 48 L23 62 L35 62 M62 48 L73 62 L61 62" stroke={INK} strokeWidth={2.6} strokeLinejoin="round" strokeLinecap="round" />
      <path data-pop style={delay(0.9)} d="M41 62 C43 71 46 77 48 84 C50 77 53 71 55 62 Z" fill={accent} stroke={INK} strokeWidth={2.2} strokeLinejoin="round" />
      <path data-draw pathLength={1} style={delay(1.1)} d="M20 76 L14 82 M76 76 L82 82" stroke={accent} strokeWidth={3} strokeLinecap="round" />
    </>
  );
}

function TeamIcon({ fill, accent }: { fill: string; accent: string }) {
  return (
    <>
      <circle data-fill cx={66} cy={32} r={11} fill={fill} />
      <path data-fill d="M50 74 C50 58 58 50 66 50 C74 50 82 58 82 74 Z" fill={fill} />
      <circle data-draw pathLength={1} cx={62} cy={28} r={10} stroke={INK} strokeWidth={2.6} />
      <path data-draw pathLength={1} style={delay(0.3)} d="M46 70 C46 54 54 46 62 46 C70 46 78 54 78 70" stroke={INK} strokeWidth={2.6} strokeLinecap="round" />
      <circle data-pop style={delay(0.5)} cx={36} cy={34} r={10} fill="#FFFFFF" stroke={INK} strokeWidth={2.6} />
      <path data-draw pathLength={1} style={delay(0.7)} d="M18 76 C18 60 26 52 36 52 C46 52 54 60 54 76" stroke={INK} strokeWidth={2.6} strokeLinecap="round" />
      <path data-pop style={delay(1)} d="M80 10 Q82 18 90 20 Q82 22 80 30 Q78 22 70 20 Q78 18 80 10Z" fill={accent} stroke={INK} strokeWidth={2} strokeLinejoin="round" />
    </>
  );
}

const SPOTS: Record<SpotIcon, (p: { fill: string; accent: string }) => ReactElement> = {
  idea: IdeaIcon,
  estimate: EstimateIcon,
  build: BuildIcon,
  team: TeamIcon,
};

export function SpotDoodle({ icon, fill, accent, className }: DoodleProps & { icon: SpotIcon; fill: string; accent: string }) {
  const Icon = SPOTS[icon];
  return (
    <svg viewBox="0 0 96 96" fill="none" className={className}>
      <Icon fill={fill} accent={accent} />
    </svg>
  );
}
