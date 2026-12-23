/*
 * Labs intro illustration: a drafting board of sketched product concepts, with the one
 * live product (FurrCircle, a pet app) standing in front of it as a finished phone.
 * Line-art in the same ink-and-accent style as FaqDoodle, drawn for the dark Labs panel.
 */

const INK = 'rgba(255,255,255,0.85)';
const SKETCH = '#AFC0FF';
const BLUE = '#5B7BFF';
const TEAL = '#14B8A6';
const CORAL = '#FF7A66';
const YELLOW = '#F5B700';

export function LabsDoodle() {
  return (
    <svg viewBox="0 0 460 400" className="h-auto w-full" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id="labs-doodle-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor={BLUE} stopOpacity="0.3" />
          <stop offset="100%" stopColor={BLUE} stopOpacity="0" />
        </radialGradient>
        <pattern id="labs-doodle-dots" width="18" height="18" patternUnits="userSpaceOnUse">
          <circle cx="9" cy="9" r="1.1" fill="rgba(255,255,255,0.14)" />
        </pattern>
      </defs>
      <circle cx="240" cy="200" r="200" fill="url(#labs-doodle-glow)" />

      {/* the drawing board */}
      <g transform="rotate(-2 205 170)">
        <rect x="40" y="40" width="330" height="260" rx="18" fill="rgba(255,255,255,0.03)" />
        <rect x="40" y="40" width="330" height="260" rx="18" fill="url(#labs-doodle-dots)" stroke={INK} strokeWidth="2.5" />
        <rect x="58" y="28" width="48" height="16" rx="3" fill={YELLOW} fillOpacity="0.55" transform="rotate(-8 82 36)" />

        {/* concept: profile card */}
        <rect x="66" y="70" width="112" height="92" rx="12" fill="none" stroke={SKETCH} strokeWidth="2" strokeDasharray="6 5" />
        <circle cx="88" cy="94" r="10" fill="none" stroke={SKETCH} strokeWidth="2" />
        <path d="M106 90 H160 M106 100 H146" stroke={SKETCH} strokeWidth="3" strokeLinecap="round" />
        <rect x="78" y="116" width="88" height="34" rx="6" fill="none" stroke={SKETCH} strokeWidth="2" />
        <path d="M78 116 L166 150 M166 116 L78 150" stroke={SKETCH} strokeOpacity="0.5" strokeWidth="1.5" />

        {/* concept: analytics */}
        <rect x="198" y="70" width="148" height="78" rx="12" fill="none" stroke={SKETCH} strokeWidth="2" strokeDasharray="6 5" />
        <path d="M212 134 H332" stroke={SKETCH} strokeWidth="2" strokeLinecap="round" />
        {[
          [216, 112],
          [238, 100],
          [260, 118],
          [282, 92],
          [304, 104],
        ].map(([x, y]) => (
          <rect key={x} x={x} y={y} width="14" height={134 - y} rx="3" fill={BLUE} fillOpacity="0.25" stroke="#8FA6FF" strokeWidth="1.8" />
        ))}
        <path d="M214 100 C236 86 252 104 272 84 S312 90 330 78" fill="none" stroke={CORAL} strokeWidth="2.5" strokeLinecap="round" />

        {/* concept: AI chat */}
        <rect x="66" y="180" width="112" height="82" rx="12" fill="none" stroke={SKETCH} strokeWidth="2" strokeDasharray="6 5" />
        <rect x="76" y="192" width="62" height="18" rx="9" fill="none" stroke={SKETCH} strokeWidth="2" />
        <rect x="108" y="218" width="58" height="18" rx="9" fill={BLUE} fillOpacity="0.3" stroke="#8FA6FF" strokeWidth="2" />
        <circle cx="84" cy="248" r="2.6" fill={SKETCH} />
        <circle cx="93" cy="248" r="2.6" fill={SKETCH} fillOpacity="0.7" />
        <circle cx="102" cy="248" r="2.6" fill={SKETCH} fillOpacity="0.4" />

        {/* from idea to the live product */}
        <path d="M262 160 C254 198 298 190 290 214 C284 230 268 222 274 210 C282 196 304 206 306 230" fill="none" stroke={YELLOW} strokeWidth="2.5" strokeLinecap="round" />
        <path d="M298 224 L306 233 L312 222" fill="none" stroke={YELLOW} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

        {/* the line the pencil is drawing */}
        <path d="M72 282 C92 268 108 292 128 280 S166 270 188 288" fill="none" stroke={BLUE} strokeWidth="3" strokeLinecap="round" />
      </g>

      {/* sticky note */}
      <g transform="rotate(8 362 54)">
        <rect x="330" y="22" width="64" height="64" rx="4" fill={YELLOW} fillOpacity="0.9" />
        <path d="M341 42 H382 M341 54 H376 M341 66 H364" stroke="#0B0F19" strokeOpacity="0.55" strokeWidth="2.5" strokeLinecap="round" />
      </g>

      {/* the live product */}
      <g transform="rotate(5 373 268)">
        <rect x="326" y="176" width="110" height="200" rx="22" fill={BLUE} />
        <rect x="318" y="168" width="110" height="200" rx="22" fill="#0B0F19" stroke={INK} strokeWidth="2.5" />
        <rect x="326" y="180" width="94" height="176" rx="15" fill="rgba(255,255,255,0.04)" />
        <rect x="360" y="185" width="26" height="5" rx="2.5" fill={INK} fillOpacity="0.5" />

        <rect x="332" y="198" width="46" height="16" rx="8" fill={TEAL} fillOpacity="0.15" stroke={TEAL} strokeWidth="1.5" />
        <circle cx="341" cy="206" r="3" fill={TEAL} className="animate-pulse" />
        <text x="347" y="209.5" fontSize="9" fontWeight="700" letterSpacing="1" fill={TEAL}>
          LIVE
        </text>

        <g transform="translate(373 256)" fill={CORAL}>
          <ellipse cx="0" cy="10" rx="15" ry="12" />
          <circle cx="-17" cy="-6" r="5.5" />
          <circle cx="-6" cy="-16" r="5.5" />
          <circle cx="6" cy="-16" r="5.5" />
          <circle cx="17" cy="-6" r="5.5" />
        </g>
        <path d="M342 294 H404 M352 308 H394" stroke={INK} strokeOpacity="0.45" strokeWidth="4" strokeLinecap="round" />
        <rect x="342" y="324" width="62" height="18" rx="9" fill={BLUE} />
      </g>

      {/* pencil */}
      <g transform="translate(192 286) rotate(-30)">
        <polygon points="0,0 -22,-9 -22,9" fill="#F3D9B1" stroke={INK} strokeWidth="2" strokeLinejoin="round" />
        <polygon points="0,0 -7,-3 -7,3" fill="#0B0F19" />
        <rect x="-132" y="-9" width="110" height="18" fill={YELLOW} stroke={INK} strokeWidth="2" />
        <path d="M-132 0 H-22" stroke="#0B0F19" strokeOpacity="0.25" strokeWidth="2" />
        <rect x="-146" y="-9" width="14" height="18" fill={SKETCH} stroke={INK} strokeWidth="2" />
        <rect x="-164" y="-9" width="18" height="18" rx="4" fill={CORAL} stroke={INK} strokeWidth="2" />
      </g>

      {/* sparkles */}
      <path d="M424 112 Q426 124 438 126 Q426 128 424 140 Q422 128 410 126 Q422 124 424 112 Z" fill="none" stroke={TEAL} strokeWidth="2" strokeLinejoin="round" />
      <path d="M22 96 Q23 103 30 104 Q23 105 22 112 Q21 105 14 104 Q21 103 22 96 Z" fill={CORAL} />
      <path d="M262 340 Q263 348 271 349 Q263 350 262 358 Q261 350 253 349 Q261 348 262 340 Z" fill="none" stroke={SKETCH} strokeWidth="2" strokeLinejoin="round" />
      <circle cx="446" cy="214" r="3" fill={BLUE} />
      <circle cx="18" cy="232" r="2.5" fill={YELLOW} />
      <circle cx="302" cy="380" r="2.5" fill={TEAL} />
    </svg>
  );
}
