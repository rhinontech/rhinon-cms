# Rhinon Labs page content brief

This brief is for writing the CMS page content for rhinonlabs.com service, solution, industry, healthcare, AI, AI-platform, technology, hire-developer and regional pages.

- **Input:** `pages.json` in this folder. Each entry has the page's slug, category, menu group, related-page candidates and its **9 keywords** from `Rhinon_Labs_Final_Keyword_Map_All_Pages.xlsx`.
- **Output:** one JSON file per page at `content/<folder>/<slug>.json`. `<folder>` is the page's `category`, or `industries` when `type` is `industry`.
- **Check:** `python3 -I validate.py <file>...` must print `OK` for every file you write.

## Keyword placement (mandatory)

Every keyword must appear **verbatim**. Case and punctuation may differ, but the words must be the same and in the same order.

| Keyword | Where it goes |
|---|---|
| `titleTag` | `seo.metaTitle`. Start the title with it, Title Cased, then ` \| Rhinon Labs`. Keep the whole title to 65 characters or fewer. |
| `h1` | `hero.title`. You may add a short qualifier, e.g. "MVP in Software: Ship the Version That Proves Demand". |
| `h2[0]` | `overview.title` (renders as an H2) |
| `h2[1]` | `offerings.title` (renders as an H2) |
| `h3[0..2]` | Each one is the `title` of an `offerings.items[]` card (renders as an H3). Phrase it naturally, e.g. "MVP Development Services for Funded Startups". |
| `body[0..1]` | Each appears inside body text: `hero.intro`, `overview.paragraphs`, `answers[].text` or `offerings.items[].text`. |

- Use each keyword where the table says. Use it at most twice on the page. Never stuff keywords.
- Do not use another page's title or H1 keyword as a heading.
- Some keywords read awkwardly (e.g. "mvp in software", "what is mvp in project"). Build a sentence or heading around them that reads naturally. Do not change the words.

## JSON shape

All pages use this one shape, whatever their type. Field names must match exactly.

```json
{
  "n": 12,
  "type": "service",
  "category": "services",
  "slug": "mvp-development",
  "nav": "MVP Development",
  "menuGroup": "PRODUCT ENGINEERING",
  "seo": { "metaTitle": "...", "metaDesc": "120-160 characters, says what the page offers and who it is for" },
  "hero": {
    "title": "...",
    "intro": "2-3 sentences, 35-70 words",
    "ctaLabel": "Book a Discovery Call",
    "ndaNote": "NDA signed before we look at anything.",
    "pillars": [ { "title": "...", "text": "one sentence" } ]
  },
  "answers": [ { "title": "What you get", "text": "..." } ],
  "overview": { "title": "...", "paragraphs": ["...", "..."] },
  "workflow": { "title": "...", "steps": [ { "title": "...", "text": "..." } ], "banner": { "text": "...", "cta": "Book a Discovery Call" } },
  "offerings": { "title": "...", "items": [ { "title": "...", "text": "2-3 sentences" } ] },
  "edge": { "title": "...", "items": [ { "title": "...", "text": "..." } ] },
  "process": [ { "title": "Discovery", "text": "...", "deliverable": "..." } ],
  "tech": [ { "name": "Next.js" } ],
  "industries": ["Construction", "HealthTech SaaS", "SaaS"],
  "pricing": { "title": "...", "range": "", "intro": "...", "paragraphs": ["..."], "factors": [ { "title": "...", "text": "..." } ] },
  "models": [ { "title": "...", "text": "...", "bestFor": "...", "featured": false } ],
  "rulesAndStandards": { "title": "...", "intro": "...", "rows": [ { "rule": "...", "requirement": "...", "whatWeBuild": "..." } ] },
  "faqs": [ { "q": "...", "a": "2-4 sentences" } ],
  "relatedSlugs": ["..."],
  "finalCta": { "title": "...", "text": "...", "bullets": ["...", "...", "..."] }
}
```

Copy `n`, `type`, `category`, `slug`, `nav` and `menuGroup` from `pages.json`.

### Counts

| Field | Count |
|---|---|
| `hero.pillars` | exactly 3 |
| `answers` | exactly 6 |
| `overview.paragraphs` | 2-3, 50-110 words each |
| `workflow.steps` | 3-4 |
| `offerings.items` | exactly 6 |
| `edge.items` | 4-6 |
| `process` | exactly 5 |
| `tech` | 6-12 real tools relevant to the page |
| `pricing.factors` | 3-5 |
| `faqs` | 5-7 |
| `relatedSlugs` | 3-4, picked from `relatedCandidates` |
| `finalCta.bullets` | exactly 3 |

### Answers

`answers` are six short blocks that answer the questions a buyer asks first, in this order of titles:

1. "What you get"
2. "Who it is for"
3. "Timeline"
4. "Team"
5. "Ownership"
6. a page-specific one, e.g. "Integrations", "Compliance" or "Stack"

Each is 1-2 sentences.

### Optional fields

- `models` is **required on hire-developers pages**: three engagement models (e.g. dedicated developer, part-time, a small team), one with `featured: true`. On other pages, include it only if engagement models fit.
- `rulesAndStandards` is optional. It suits industry and healthcare pages where a real regulation applies (e.g. HL7 FHIR, PCI DSS, GDPR, RERA), with 3-5 rows. Only state rules you are sure are real and describe correctly. Omit it if unsure.
- `pricing.range` is an empty string unless one of the known figures below applies.

## What is true about Rhinon Labs (use only these facts)

- Rhinon Labs is an AI and software engineering company with an India-based engineering team. It works with startups, SMBs and software companies in the US, UK, UAE and India.
- **Focus markets:** construction and ConTech, HealthTech SaaS vendors (software companies, not hospitals or providers), and B2B SaaS. Other industries are served too, but don't claim deep track records in them.
- **Engagement models:**
  - Fixed-scope builds with clear milestones.
  - A Product and AI Discovery Workshop: 2 or 4 weeks, ending with scope, architecture and a fixed estimate. The discovery fee is credited to the build.
  - Dedicated developers from $23 per hour, with no minimum commitment, a free replacement guarantee and overlap with US and UK hours.
- **Timelines:** focused MVPs typically ship in 4 to 10 weeks.
- **AI automations:** indicative pricing is $4,000 to $39,000 per automation, scoped to the use case.
- **Ownership:** the client owns all code, repositories, cloud accounts and IP. NDA signed before we look at anything.
- **How AI work is built:**
  - Agents and automations act, then pause at approval gates where a person confirms important writes.
  - Everything is logged.
  - Evaluation sets are used before launch, and outputs are monitored after.
- **Usual stack:**
  - Next.js, React, TypeScript, Node.js, Python, PostgreSQL with pgvector, AWS.
  - React Native, Expo and Flutter for mobile.
  - Claude, OpenAI, Gemini, LangChain, LangGraph and LlamaIndex for AI.
  - n8n, Make and Zapier for automation, where they fit.
- **Delivery:** weekly demos on staging, CI/CD from week one, and post-launch support and maintenance.

The only figures you may put in `pricing.range`:
- `"$4,000 to $39,000 per automation"` for AI automation and solution pages.
- `"From $23 per hour"` for hire-developers pages.

Otherwise leave it empty and explain what drives cost.

## Hard rules: never write these

- **No invented proof:** no client names, project names, testimonials, case-study numbers, percentages of improvement, user counts, project counts, team size, years in business, ratings (Clutch, G2) or awards.
- **No certifications or compliance claims:** no ISO 27001, SOC 2, ISO 9001 or "certified". Never say Rhinon or a product "is HIPAA compliant", "GDPR compliant" or "PCI compliant", and never mention a BAA. Instead, describe the safeguards built (encryption at rest and in transit, role-based access, audit logs, data residency choices) and say that the compliance scope is agreed in writing for each project.
- Never mention Summit Health.
- **Healthcare credibility** comes from engineering detail: FHIR R4 resources, HL7 v2 messages, public FHIR sandboxes (e.g. HAPI FHIR, SMART on FHIR). Do not cite past healthcare clients.
- **No guarantees** of rankings, revenue or accuracy percentages.
- **Banned words and phrases:** leverage, seamless(ly), cutting-edge, robust, delve, unlock, empower, game-changer, revolutionize, elevate, harness, world-class, state-of-the-art, next-level, "in today's", "fast-paced", "look no further", "we pride ourselves", synergy, best-in-class, holistic, tapestry, journey (as a metaphor).
- No em dashes (—). Use commas, colons or full stops.

## Voice

- Write like a senior engineer explaining the work to a founder or COO: plain, specific, concrete.
- Name real artifacts: screens, tables, integrations, approval steps, dashboards.
- Short sentences. US English. Second person ("you").
- Every page must read as written for that topic. Swap the noun and the copy should stop making sense.
- Avoid filler that could sit on any page, like "we build scalable solutions tailored to your needs".
- **Tone by page type:**
  - **hire-developers:** what the developer does in week one, which skills are vetted and how they're vetted, timezone overlap, replacement.
  - **ai-platforms:** what we build *on* that platform, its strengths and limits, when to choose it over alternatives, cost drivers (tokens, hosting).
  - **industry:** the domain's real workflows, the users, and the systems it must integrate with.
- FAQ answers should answer the question in the first sentence.

## Extras pass (2026-12-13)

Add these keys to each page JSON in your batch. Do NOT change any existing keyword, title, slug or seo field. Keep the voice of the page.

- `overview.paragraphs`: append ONE new paragraph (so 3-4 total), 60-110 words, concrete and specific to this page's topic (who it is for, what goes wrong without it, what we actually build). Reuse the page's keywords naturally; no new claims.
- `overview.callout`: `{ "title": "<short question a buyer has, e.g. 'Releases slow or risky today?'>", "text": "<one sentence offer of a call, specific to the page>", "cta": "<2-4 word button label>" }`
- `matrix`: `{ "title": "<H2 comparing the usual way vs ours for this topic>", "intro": "<one sentence>", "columns": ["On", "<the usual alternative, e.g. Hourly agency / Off-the-shelf tool / In-house hire>", "Rhinon Labs fixed-price delivery"], "rows": [["How you pay","...","..."], ...] }` with 5-6 rows, each row exactly 3 strings, cells under 18 words. Compare practices, never name a competitor, no numbers you cannot support.
- `models`: exactly 3 engagement options `{ "title", "text", "bestFor", "featured" }`, exactly one `featured: true` (the middle one). If the page already has `models`, keep them and just ensure exactly one is featured. Typical set: discovery/assessment first, fixed-price build (featured), dedicated engineers (From $23 per hour is the only rate you may quote).

All BRIEF rules above still apply: no invented clients, stats, percentages, certifications or compliance claims (HIPAA/GDPR/SOC 2/ISO/BAA), no "best/leading/#1".
After editing, run `python3 -I validate.py <file>` for every file in your batch and fix until OK.

## Plain-English pass (2026-12-14)

Audience: founders and business owners who know their problem but not the technology. Lead with what the reader gets, then how. Edit ONLY these fields; leave every other field byte-for-byte unchanged:

1. `hero.intro` and `answers[].text`: rewrite in plain English. Short sentences (aim for 12-15 words), everyday words, one idea per sentence. Say the business result first ("Your team stops re-typing orders"), then the mechanism. Explain any unavoidable term in a few words the first time ("FHIR, the standard format hospitals use to share records"). Keep every fact true and every keyword that the validator needs (it checks body keywords across intro, overview, answers and offerings). Keep `answers[].title` unless it is jargon.
2. `edge.title`: replace any "Why … With Us / Choose Us / What We Do Differently" heading with a curiosity-driven heading specific to this page's subject, e.g. "The Parts of an MVP Most Teams Get Wrong" or "What Changes When the Bot Knows When to Stop". No "Why choose", "Our approach", "Our expertise".
3. `hero.ctaLabel`: a page-specific 2-6 word button that still means "book a call", e.g. "Talk Through Your MVP", "Map My First Automation", "Plan My EHR Integration". Never "Book a Discovery Call". Do not reuse the same label across your pages.

Validator target: `python3 -I validate.py <files>` passes, including reading ease of `hero.intro` + `answers` >= 60. All hard rules above still apply (no invented proof, no compliance claims, no em dashes, banned words).
