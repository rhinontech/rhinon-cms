import type { ReactNode } from "react";

/*
 * Colourful hand-drawn doodles + soft backgrounds for the slug page templates
 * (services, solutions, industries, healthcare, AI, platforms, hire-developers).
 * Same ink-and-pastel style as HealthcareDoodles. Placement and palette are
 * seeded from the page slug, so 160+ pages built on one template don't look cloned.
 */

const INK = "#1A1F36";

type Palette = { a: string; aL: string; b: string; bL: string; c: string; cL: string; glow: [string, string] };

const BLUE = { s: "#1C2BFF", l: "#DDE4FF" };
const TEAL = { s: "#14B8A6", l: "#CCF5EE" };
const CORAL = { s: "#FF7A66", l: "#FFE0DA" };
const YELLOW = { s: "#F5B700", l: "#FFF1C9" };
const VIOLET = { s: "#7C5CFF", l: "#E9E2FF" };

const mk = (a: typeof BLUE, b: typeof BLUE, c: typeof BLUE): Palette => ({
  a: a.s, aL: a.l, b: b.s, bL: b.l, c: c.s, cL: c.l, glow: [a.l, b.l],
});

/** Colour theme per page family. */
const THEMES: Record<string, Palette> = {
  services: mk(BLUE, TEAL, YELLOW),
  solutions: mk(CORAL, YELLOW, BLUE),
  industries: mk(TEAL, YELLOW, CORAL),
  healthcare: mk(TEAL, CORAL, BLUE),
  "ai-ml": mk(VIOLET, BLUE, TEAL),
  "ai-platforms": mk(VIOLET, TEAL, YELLOW),
  "hire-developers": mk(YELLOW, BLUE, CORAL),
  technologies: mk(BLUE, VIOLET, TEAL),
  regional: mk(CORAL, TEAL, YELLOW),
};

export const themeFor = (family?: string): Palette => THEMES[family ?? ""] ?? THEMES.services;

/** Light section backgrounds, cycled section by section. */
const TINTS = ["bg-white", "bg-[#F5F7FF]", "bg-[#F0FBF7]", "bg-[#FFF8EE]", "bg-[#F8F4FF]"];
export const sectionTint = (lightIndex: number) => TINTS[lightIndex % TINTS.length];

function hash(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) h = Math.imul(h ^ str.charCodeAt(i), 16777619);
  return h >>> 0;
}

function rng(seed: string) {
  let t = hash(seed);
  return () => {
    t += 0x6d2b79f5;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

/* ── Small doodles (drawn in a 60×60 box) ─────────────────────────── */

type Mark = (fill: string, stroke: string, ink: string) => ReactNode;

const MARKS: Mark[] = [
  // sparkle
  (f, s) => <path d="M30 6 Q34 26 54 30 Q34 34 30 54 Q26 34 6 30 Q26 26 30 6Z" fill={f} stroke={s} strokeWidth={2.5} strokeLinejoin="round" />,
  // squiggle
  (_f, s) => <path d="M4 34 q8 -16 16 0 t16 0 t16 0" fill="none" stroke={s} strokeWidth={4} strokeLinecap="round" />,
  // ring with offset fill
  (f, s) => (
    <>
      <circle cx={33} cy={33} r={18} fill={f} />
      <circle cx={28} cy={28} r={18} fill="none" stroke={s} strokeWidth={3} />
    </>
  ),
  // dot grid
  (_f, s) => (
    <g fill={s}>
      {[0, 1, 2].flatMap((r) => [0, 1, 2].map((c) => <circle key={`${r}${c}`} cx={14 + c * 16} cy={14 + r * 16} r={3} />))}
    </g>
  ),
  // zigzag
  (_f, s) => <path d="M6 40 L18 22 L30 40 L42 22 L54 40" fill="none" stroke={s} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />,
  // curly arrow
  (_f, s) => (
    <>
      <path d="M8 46 C14 18 40 14 44 30 C47 42 30 44 32 30 C34 18 48 14 54 16" fill="none" stroke={s} strokeWidth={3} strokeLinecap="round" />
      <path d="M46 10 L54 16 L46 22" fill="none" stroke={s} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
    </>
  ),
  // plus
  (f, s) => <path d="M24 8 h12 v16 h16 v12 h-16 v16 h-12 v-16 h-16 v-12 h16z" fill={f} stroke={s} strokeWidth={2.5} strokeLinejoin="round" />,
  // half-moon blob
  (f, s, ink) => (
    <>
      <path d="M10 38 a20 20 0 0 1 40 0 z" fill={f} />
      <path d="M8 34 a20 20 0 0 1 40 0" fill="none" stroke={ink === "none" ? s : ink} strokeWidth={2.5} strokeLinecap="round" />
    </>
  ),
];

/**
 * Scattered doodles hugging the left/right edges of a section.
 * Hidden on small screens so they never sit on top of text.
 */
export function SectionDoodles({ seed, palette, dark = false }: { seed: string; palette: Palette; dark?: boolean }) {
  const r = rng(seed);
  const colors: [string, string][] = [
    [palette.aL, palette.a],
    [palette.bL, palette.b],
    [palette.cL, palette.c],
  ];
  const count = 5 + Math.floor(r() * 3);
  const items = Array.from({ length: count }, (_, i) => {
    const left = i % 2 === 0;
    const x = left ? 0.5 + r() * 3.5 : 94.5 + r() * 3;
    const y = 6 + ((i * 83 + r() * 40) % 88);
    const size = 28 + r() * 22;
    const rot = Math.round(r() * 60 - 30);
    const [fill, stroke] = colors[Math.floor(r() * 3)];
    const mark = MARKS[Math.floor(r() * MARKS.length)];
    return { x, y, size, rot, fill: dark ? "transparent" : fill, stroke, mark, key: i };
  });
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden overflow-hidden xl:block">
      {items.map((it) => (
        <svg
          key={it.key}
          viewBox="0 0 60 60"
          width={it.size}
          height={it.size}
          className={dark ? "absolute opacity-40" : "absolute opacity-90"}
          style={{ left: `${it.x}%`, top: `${it.y}%`, transform: `rotate(${it.rot}deg)` }}
        >
          {it.mark(it.fill, it.stroke, dark ? "none" : INK)}
        </svg>
      ))}
    </div>
  );
}

/* ── Hero ─────────────────────────────────────────────────────────── */

/* ── Concept collage (Ailoitte-style tilted cards) ───────────────── */

export type Concept = { src: string; name: string; what: string; pitch?: string; facts?: { value: string; label: string }[] };
/** Admin-edited concept (shared settings → blocks.heroConcepts). families: page families it shows on, e.g. ["services","ai"]. */
export type HeroConcept = { image: string; name: string; caption: string; families?: string[]; headline?: string; facts?: { value: string; label: string }[] };
const PITCH: Record<string, { pitch: string; facts: { value: string; label: string }[] }> = {
 "Hatchly": {
  "pitch": "A class-booking app where a new member goes from sign-up to a paid spot in one flow.",
  "facts": [
   {
    "value": "iOS + Android",
    "label": "Platforms"
   },
   {
    "value": "Sign-up to booking",
    "label": "Core flow"
   }
  ]
 },
 "Forgeline": {
  "pitch": "A DevOps dashboard that shows every pipeline, failing build and cloud bill on one screen.",
  "facts": [
   {
    "value": "Web",
    "label": "Platform"
   },
   {
    "value": "Deploys + cost",
    "label": "Core view"
   }
  ]
 },
 "Quillstack": {
  "pitch": "An internal admin panel that replaces the spreadsheet an ops team runs orders from.",
  "facts": [
   {
    "value": "Web",
    "label": "Platform"
   },
   {
    "value": "Orders + roles",
    "label": "Core flow"
   }
  ]
 },
 "Relay": {
  "pitch": "An AI email assistant that drafts replies and waits for a person to approve them.",
  "facts": [
   {
    "value": "Web",
    "label": "Platform"
   },
   {
    "value": "Draft, approve, send",
    "label": "Core flow"
   }
  ]
 },
 "Ledgerly": {
  "pitch": "Invoice automation that reads a supplier bill and matches it before anyone pays it.",
  "facts": [
   {
    "value": "Web",
    "label": "Platform"
   },
   {
    "value": "Read, match, approve",
    "label": "Core flow"
   }
  ]
 },
 "Fieldbook": {
  "pitch": "A field operations app for crews: jobs on a map, photo checklists and signatures.",
  "facts": [
   {
    "value": "iOS + Android",
    "label": "Platforms"
   },
   {
    "value": "Offline-first",
    "label": "Works without signal"
   }
  ]
 },
 "SiteMark": {
  "pitch": "A construction site app that pins snags to the floor plan and logs daily progress.",
  "facts": [
   {
    "value": "Tablet + phone",
    "label": "Platforms"
   },
   {
    "value": "Plans + photos",
    "label": "Core flow"
   }
  ]
 },
 "Shelfwise": {
  "pitch": "A grocery shopping app built around repeat baskets and a delivery slot picker.",
  "facts": [
   {
    "value": "iOS + Android",
    "label": "Platforms"
   },
   {
    "value": "Basket to slot",
    "label": "Core flow"
   }
  ]
 },
 "Haulroute": {
  "pitch": "A logistics dispatch board with live trucks, ETAs and driver status in one place.",
  "facts": [
   {
    "value": "Web + driver app",
    "label": "Platforms"
   },
   {
    "value": "Dispatch + tracking",
    "label": "Core flow"
   }
  ]
 },
 "CareLoop": {
  "pitch": "A telemedicine app: find a doctor, join a video consult and get the prescription.",
  "facts": [
   {
    "value": "iOS + Android",
    "label": "Platforms"
   },
   {
    "value": "Book, consult, Rx",
    "label": "Core flow"
   }
  ]
 },
 "ChartNote": {
  "pitch": "An ambient AI scribe that turns a visit transcript into a draft note for the clinician.",
  "facts": [
   {
    "value": "Web",
    "label": "Platform"
   },
   {
    "value": "Clinician signs off",
    "label": "Human step"
   }
  ]
 },
 "PriorPass": {
  "pitch": "A prior authorization tracker that keeps every payer request, document and deadline visible.",
  "facts": [
   {
    "value": "Web",
    "label": "Platform"
   },
   {
    "value": "Request to decision",
    "label": "Core flow"
   }
  ]
 },
 "Orbit": {
  "pitch": "An AI agent console that shows each tool call and pauses for human approval.",
  "facts": [
   {
    "value": "Web",
    "label": "Platform"
   },
   {
    "value": "Approval gates",
    "label": "Human step"
   }
  ]
 },
 "DocSift": {
  "pitch": "Document extraction that pulls fields from PDFs and flags low-confidence values.",
  "facts": [
   {
    "value": "Web + API",
    "label": "Platform"
   },
   {
    "value": "Extract, review",
    "label": "Core flow"
   }
  ]
 },
 "VoiceDesk": {
  "pitch": "A voice agent that answers calls, books appointments and hands off to staff.",
  "facts": [
   {
    "value": "Phone + web",
    "label": "Channels"
   },
   {
    "value": "Call to booking",
    "label": "Core flow"
   }
  ]
 },
 "Pod": {
  "pitch": "A code-review workspace for a dedicated pod: pull requests, checks and sprint board.",
  "facts": [
   {
    "value": "Web",
    "label": "Platform"
   },
   {
    "value": "Review + CI",
    "label": "Core flow"
   }
  ]
 },
 "Cadence": {
  "pitch": "A sprint planning board with burndown and capacity for a small product team.",
  "facts": [
   {
    "value": "Web",
    "label": "Platform"
   },
   {
    "value": "Plan + track",
    "label": "Core flow"
   }
  ]
 }
};
const C = (id: string, name: string, what: string): Concept => ({ src: `/images/concepts/${id}.webp`, name, what, ...PITCH[name] });

/** Product-concept boards per page family. Fictional products: labelled as concepts, never as client work. */
const CONCEPTS: Record<string, Concept[]> = {
  services: [C("services-1", "Hatchly", "MVP booking app"), C("services-2", "Forgeline", "DevOps dashboard"), C("services-3", "Quillstack", "internal admin panel")],
  solutions: [C("solutions-1", "Relay", "AI email assistant"), C("solutions-2", "Ledgerly", "invoice automation"), C("solutions-3", "Fieldbook", "field operations app")],
  industries: [C("industries-1", "SiteMark", "construction site app"), C("industries-2", "Shelfwise", "retail shopping app"), C("industries-3", "Haulroute", "logistics dispatch")],
  healthcare: [C("healthcare-1", "CareLoop", "telemedicine app"), C("healthcare-2", "ChartNote", "AI scribe"), C("healthcare-3", "PriorPass", "prior authorization")],
  ai: [C("ai-1", "Orbit", "AI agent console"), C("ai-2", "DocSift", "document intelligence"), C("ai-3", "VoiceDesk", "AI voice agent")],
  dev: [C("dev-1", "Pod", "code review workspace"), C("dev-2", "Cadence", "sprint planning"), C("services-2", "Forgeline", "DevOps dashboard")],
};

const FAMILY_CONCEPTS: Record<string, string> = {
  services: "services", technologies: "services", regional: "services",
  solutions: "solutions", industries: "industries", healthcare: "healthcare",
  "ai-ml": "ai", "ai-platforms": "ai", "hire-developers": "dev",
};

/** Concepts for a page family (admin list first, built-in set as fallback), then the other families' concepts. */
export function conceptsFor(family?: string, concepts?: HeroConcept[]): Concept[] {
  const key = FAMILY_CONCEPTS[family ?? ""] ?? "services";
  const admin = (concepts ?? []).filter((c) => c.image);
  if (admin.length >= 2) {
    const mine = admin.filter((c) => !c.families?.length || c.families.includes(key) || c.families.includes(family ?? ""));
    const rest = admin.filter((c) => !mine.includes(c));
    return [...mine, ...rest].map((c) => ({ src: c.image, name: c.name, what: c.caption, pitch: c.headline, facts: c.facts }));
  }
  const seen = new Set<string>();
  return [...CONCEPTS[key], ...Object.values(CONCEPTS).flat()].filter((c) => !seen.has(c.src) && seen.add(c.src));
}

function HeroCollage({ seed, family, p, concepts }: { seed: string; family?: string; p: Palette; concepts?: HeroConcept[] }) {
  const key = FAMILY_CONCEPTS[family ?? ""] ?? "services";
  const fromAdmin = (concepts ?? [])
    .filter((c) => c.image && (!c.families?.length || c.families.includes(key) || c.families.includes(family ?? "")))
    .map((c) => ({ src: c.image, name: c.name, what: c.caption }));
  const set = fromAdmin.length >= 2 ? fromAdmin : CONCEPTS[key];
  const r = rng(`${seed}-collage`);
  // Lead with the concept closest to the page (e.g. telemedicine → CareLoop), then a seeded second card.
  const words = seed.split("-");
  const score = (c: Concept) => words.filter((w) => w.length > 3 && `${c.name} ${c.what}`.toLowerCase().includes(w)).length;
  const ranked = [...set].sort((x, y) => score(y) - score(x));
  const lead = score(ranked[0]) > 0 ? ranked[0] : set[Math.floor(r() * set.length)];
  const rest = set.filter((c) => c !== lead);
  const cards = [lead, rest[Math.floor(r() * rest.length)]];
  const spots = [
    { cls: "left-0 top-0 w-[74%]", rot: -3 },
    { cls: "right-0 top-[36%] w-[58%]", rot: 3 },
  ];
  return (
    <div className="relative h-[470px] w-full max-w-[580px]">
      {cards.map((c, i) => (
        <figure
          key={c.src + i}
          className={`absolute ${spots[i].cls} rounded-[22px] bg-white p-2.5 shadow-[0_24px_60px_-28px_rgba(26,31,54,0.45)] ring-1 ring-black/5`}
          style={{ transform: `rotate(${spots[i].rot + Math.round(r() * 2 - 1)}deg)`, zIndex: i + 1 }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={c.src} alt={`${c.name} ${c.what} concept screens`} loading={i === 0 ? "eager" : "lazy"} className="aspect-[4/3] w-full rounded-2xl object-cover" />
          <figcaption className="px-2 pb-1 pt-2.5 text-[13px] text-[#4A5670]">
            <span className="font-display font-bold text-[#0B0F19]">{c.name}</span> {c.what}
            <span className="ml-2 rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider" style={{ background: p.aL, color: INK }}>
              Concept
            </span>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

/**
 * Hero background: soft colour glow + doodles. With a hero image the image sits in a
 * framed, tilted card on the right; without one, the built-in illustration takes its place.
 */
export function HeroBackdrop({ seed, palette, image, family, concepts, backgroundImage }: {
  seed: string; palette: Palette; image?: string; family?: string; concepts?: HeroConcept[]; backgroundImage?: string;
}) {
  const [g1, g2] = palette.glow;
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(60% 70% at 85% 30%, ${g1} 0%, transparent 70%), radial-gradient(45% 60% at 10% 90%, ${g2} 0%, transparent 70%), #FBFCFF`,
        }}
      />
      {backgroundImage && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={backgroundImage} alt="" className="absolute inset-x-0 bottom-0 h-full w-full object-cover object-bottom opacity-90" />
      )}
      <div className="absolute right-0 top-0 hidden h-[78%] w-[46%] items-center justify-center pr-6 pt-10 lg:flex">
        {image ? (
          <div className="relative w-full max-w-[520px]">
            <div className="absolute -inset-3 rotate-3 rounded-[28px]" style={{ background: palette.aL }} />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={image} alt="" className="relative aspect-[4/3] w-full -rotate-1 rounded-3xl border-[3px] border-[#1A1F36] object-cover shadow-[10px_10px_0_0_#1A1F36]" />
          </div>
        ) : (
          <HeroCollage seed={seed} family={family} p={palette} concepts={concepts} />
        )}
      </div>
      <SectionDoodles seed={`${seed}-hero`} palette={palette} />
    </div>
  );
}
