# Rhinon Labs homepage: content, SEO and conversion audit

**Page:** `rhinonlabs-v2` homepage (`http://localhost:3000/`, deployed at https://rhinonlabs.vercel.app/)
**Date:** 2026-12-17
**Status:** audit and proposal only. **No site files changed.** Implementation waits for your approval (§10).

**Evidence used:**
- the rendered HTML from the local dev server (201 KB, about 1,980 words of body text);
- real-browser screenshots at 1440 px and 390 px, scrolled in real time with Playwright so the motion sections render;
- the code: `app/page.tsx`, `components/HomeLanding.tsx`, `HeroShowcase`, `ServicesAndSolutions`, `ProcessAndCases`, `LabsAndIndustries`, `SecurityAndContact`, `CloudPartners`, `data/rhinonData.ts`, `data/heroShowcase.ts`, `data/keywordPages.json`, `app/layout.tsx`;
- the three published case studies;
- the live old site at www.rhinonlabs.com.

**Not available:** keyword volumes (the DataForSEO connector still returns HTTP 402) and Core Web Vitals (PageSpeed is blocked from this environment). Both are marked where they matter.

---

## 0. Executive summary

The homepage looks polished and already has good bones:
- real proof (Apexis Pro, SR Fitout, FurrCircle);
- honest concept labelling in the Labs section;
- strong ownership and NDA promises;
- a clear process;
- a working contact form.

Its problems are **positioning, credibility and length**, not design.

1. **It says the wrong thing first.** The H1 is "Software and AI Automation Partner for Startups. Ship in weeks." That excludes established businesses, leads with AI, and says nothing about operations or outcomes. The page title says "AI Automation Company", the OG title says "AI-Native Product Engineering Company", and `lib/site.ts` says "AI automation agency". These are four different identities, and none is the one in your brief: an **operations scaling partner**.
2. **It makes claims a buyer can check and catch.** "Explore **13** case studies" when 3 exist. Microsoft Azure, AWS and Google Cloud partner logos. "Senior architect replies within 12 hours". "Figures reported by each client" with no figures anywhere. An "Awards and recognition" label with no awards. "30 to 70% less time and cost". A fictional fleet dashboard ("Haulwise", "-28% violations", "78% passed") as the main hero image with no Concept label. One caught claim discredits the true ones.
3. **It is too long and too AI- and healthcare-heavy for the audience in your brief.** It runs to about 23 desktop screens (20,495 px). Two pinned dark sections (8 AI automations, then 5 Rhinon concept products) take about 10 screens, and half of that is clinical AI: scribe, prior authorisation, regulatory documents. Meanwhile, workflow automation for ordinary businesses, dashboards and internal tools, client portals, API integrations and ongoing support (half your capability list) are missing or buried.
4. **Search engines see much less than people do.** Nearly every in-page link is a JavaScript `<button>` with no `href`, so the homepage body passes almost no internal links. 5 of the 6 FAQ answers are not in the HTML. There is no structured data. The canonical points to the *old* site's homepage.

**The recommendation:** keep the visual identity and the section components, and rewrite the copy around one idea:

> **We find the operational bottleneck, build the software that fixes it, and stay on to run and improve it.**

Remove or label every unverifiable claim. Cut the page to about 12–14 screens, convert in-page buttons to real links, and fix the metadata, schema and FAQ crawlability. The full copy is in §4. The prioritised plan is in §7.

---

## 1. Section-by-section audit

Section order as rendered: Header → Hero → Proof ticker → "Built by RhinonLabs" showcase → Services (4 large cards + 6 small) → Why RhinonLabs (4) → AI automation scroll-tabs (8, dark) → AI Velocity Pods process (4) → Case studies (3) → Rhinon Labs products scroll-tabs (5, dark) → Industries → Security (4) → "Promises in writing" ticker → CTA band → Contact form → FAQ (6) → Footer.

### 1.1 Header and navigation
- **Works:** sticky header, a clear "Book A 30-Minute Call" button, mega-menus.
- **Problems:**
  - Three of the five menus are AI-led: "AI Solutions", "AI Platforms", and "Services", whose featured items are AI. A business owner looking for a web app or portal has to dig.
  - "Company" is a button, not a link.
  - The header CTA links to `/schedule-call`, which 308-redirects to `/book-a-discovery-call`.
- **Opportunity:** rename "AI Solutions" to "Solutions" (the `/solutions` hub's H1 is already "Custom Software Solutions for Business"). Lead the Services menu with custom software, web apps, mobile apps, automation and AI.

### 1.2 Hero
- **Current:**
  - Eyebrow: "Building for startups and growing businesses in the US, UK, UAE and India".
  - H1: "Software and AI Automation Partner for Startups" + "Ship in weeks."
  - Intro: "We design, build, and run autonomous AI agents, mobile apps, and web platforms across the USA, UK, UAE, and India. Fixed scope, fixed price, and 100% IP ownership."
  - CTAs: "Book A 30-Minute Call" and "Explore 13 Case Studies".
  - Note: "Senior architect replies within 12 hours."
  - Visual: the "Haulwise" fleet-compliance dashboard with Logistics / Healthcare / Fintech / AI Agents tabs.
- **Strengths:** big, confident type. The serif "Ship in weeks." accent is memorable. Ownership and fixed price are in the first screen. A primary CTA is visible on desktop and mobile.
- **Weaknesses:**
  - The H1 names a **category** (a partner) and an **audience** (startups) but no **outcome**. Established businesses, half of your target, are excluded by the H1 itself.
  - "Autonomous AI agents" comes first in the intro. For a business owner that reads as risk, not help.
  - Geography appears twice in the first screen (eyebrow and intro). It belongs lower down.
  - "13 case studies" is false: 3 are published.
  - "Replies within 12 hours" is a service-level promise. Keep it only if someone actually owns that.
  - The hero visual is a **fictional product with fabricated metrics** and no Concept label. The tabs suggest logistics and fintech work that isn't in the portfolio.
  - "Ship in weeks" is a speed claim with no qualifier. Elsewhere the page correctly says 4–10 weeks for a focused MVP.
- **Fix:** §4.1. The H1 becomes outcome-led and audience-inclusive. The visual is either labelled "Concept" or replaced with a real screen from Apexis Pro or FurrCircle (the screenshots are already on S3).

### 1.3 Proof ticker ("Live in production")
- **Current:** a scrolling strip: FurrCircle (Web + iOS + Android, our own product), Apexis Pro (3 months), SR Fitout (site + portal), MVPs 4–10 weeks, IP 100%, $23/hr. It's duplicated for the loop.
- **Strengths:** all six facts are true and specific.
- **Weaknesses:**
  - Motion makes them hard to read.
  - The duplicate copy sits in the HTML, so screen readers and crawlers get everything twice.
  - The $23/hr starting rate is the third thing a visitor reads, which anchors them on price before value.
- **Fix:** make it a static row of 4 facts (3 products, plus "Code and accounts in your name"). Mark the loop duplicate `aria-hidden`. Move $23/hr to the engagement section.

### 1.4 "Built by RhinonLabs, running in production today" showcase
- **Current:** tabs for Apexis Pro, FurrCircle, SR Fitout, CareLoop (concept) and Relay (concept), with a card and a screenshot.
- **Strengths:** a real product screenshot appears early, and the concepts are labelled.
- **Weaknesses:** the title says "running in production" while two of the five tabs are concepts. It also duplicates the Case studies section 4 screens later (same three products, same facts).
- **Fix:** merge it with Case studies into **one** proof section (§4.5), and drop concepts from this section.

### 1.5 Services
- **Current:** H2 "Your complete product & AI engineering partner". 4 large cards (Custom AI, RAG & Agents; Mobile App Engineering; Web Apps & SaaS Platforms; Fixed-Price MVPs & Senior Pods) **plus** 6 small cards (AI development; AI agents and automation; Mobile app development; Web apps and platforms; MVP development; Hire dedicated developers).
- **Strengths:** sensible capability areas. The large cards have good photography and a clear "Explore" link.
- **Weaknesses:**
  - **Every service appears twice** (4 large cards and 6 small ones, same topics), so 10 cards say 5 things.
  - The jargon fails the non-technical test: "RAG", "LLM apps", "enterprise RAG", "computer vision and custom ML pipelines", "multi-tenant B2B SaaS architectures", "mission-critical internal operations".
  - Unverifiable tags: "Native 60 FPS", "Day-4 First PR", "Cloud Auto-Scale".
  - "Flutter" appears twice, though elsewhere the site's stack is React Native and Expo.
  - "Bluetooth device sync" has no proof.
  - The dedicated-developers card promises "no minimum term and a free replacement guarantee". Those are contractual terms; confirm or remove.
  - **Missing from your capability list:** workflow automation (non-AI), business dashboards and internal tools, client portals as an offer, API integrations, and ongoing support and product development. Backend and infrastructure is implied but never said.
  - The "Explore …" links are `<button>`s, not links.
- **Fix:** one services grid of 6, written as business outcomes, each linking to its service page (§4.3).

### 1.6 Why RhinonLabs ("Engineering that ships in weeks, not quarters")
- **Current:** Working software every week; Safeguards built in; 100% IP ownership; Price agreed before we build.
- **Strengths:** four concrete, true promises.
- **Weaknesses:** the heading is a speed slogan and doesn't say *why us*. "Safeguards" and "IP ownership" are repeated in the Security section and the Promises ticker, so the same four ideas appear three times on the page.
- **Fix:** turn this into the **differentiation** section (§4.4): how we work differently from freelancers, agencies, in-house hiring and automation consultants. Move the promises to one place.

### 1.7 AI automation scroll-tabs ("Hand repetitive work to AI agents you can trust")
- **Current:** a pinned dark section with 8 tabs:
  - business process automation
  - AI workflow automation
  - intelligent document processing
  - AI voice agent
  - AI scribe for clinical notes
  - prior authorisation automation
  - AI regulatory documents
  - healthcare AI solutions

  Each has a trigger → agent → human-gate diagram and a "Deploy …" button. A sub-block reads "Not sure where to start? Find your best use cases in weeks." with "30 to 70% less time and cost on automated work in year one. That is the target we plan against."
- **Strengths:** the trigger → action → human approval pattern explains AI safely and visually. That is genuinely good.
- **Weaknesses:**
  - It takes about 5 screens.
  - 4 of the 8 tabs are clinical or regulatory. That is too narrow for a general homepage and adds compliance exposure.
  - "Automate anything..." overpromises.
  - "Deploy X" buttons suggest a self-serve product.
  - "30 to 70%" is a statistic with no source. Framing it as a "target" doesn't make it evidence.
  - "Zero vendor lock-in · Deployed in your private cloud" appears on every tab.
- **Fix:** keep the component and reduce it to **4 tabs that a general business recognises**: invoice and approval workflows, lead and support routing, document intake, and an internal knowledge assistant. Move clinical tabs to `/healthcare`. Remove the 30–70% figure. §4.6.

### 1.8 Process ("AI Velocity Pods: Pay for outcomes, not hours")
- **Current:** 4 steps: discovery workshop → fixed scope and milestones → weekly demos on staging → launch and support. The intro reads "AI writes the first draft, senior engineers review and own every line…". There are also "Estimate an AI build in two minutes" and "How AI Velocity Pods work" buttons.
- **Strengths:** the clearest section on the page. The steps are true, and the "fee credited to the build" detail is concrete.
- **Weaknesses:**
  - "AI Velocity Pods" is invented branding a buyer has to decode.
  - "Pay for outcomes, not hours" contradicts the $23/hour model on the same page.
  - "AI writes the first draft" may worry buyers about quality or IP; it needs framing or removing.
  - The process skips the **first call** (the actual next step) and **testing**.
  - Support is merged into launch.
- **Fix:** 5 plain steps: first call → discovery and fixed price → build with weekly demos → test and launch → support and improve (§4.7).

### 1.9 Case studies ("Products we built, launched and still support")
- **Current:** 3 cards: Apexis Pro, SR Fitout, FurrCircle. Subtitle: "Each case study shows the problem, what we built, and the results—with figures reported by each client." Plus an "All 13 case studies" button.
- **Strengths:** real, varied work: construction SaaS on web and native mobile, an SMB website with intake portal and admin, and a consumer app on three platforms. The labels are honest ("Our own product").
- **Weaknesses:**
  - "13" is false.
  - "Figures reported by each client" is false: none of the 3 has figures.
  - "Still support" should be confirmed for each product.
  - The problem statements are missing from the cards.
  - The "Read details" links are buttons that open a modal, so the case-study pages get no link equity from the homepage.
- **Fix:** §4.5. Each card states the problem, what we built and the platforms, with a real link to `/case-studies/<slug>`. No invented metrics.

### 1.10 Rhinon Labs products ("One product live, more on the drawing board")
- **Current:** a pinned dark section with 5 tabs: FurrCircle, then RhinonOS Agents, RhinonMed Scribe, RhinonFlow Docs and RhinonGuard, all concepts with "Explore" and "Book a demo" buttons, and an "INFINITE MEMORY" badge.
- **Strengths:** the copy is honest: "concepts we are designing… not in production yet."
- **Weaknesses:**
  - About 5 more screens.
  - "Book a demo" for a product that doesn't exist creates a dead end and a credibility risk.
  - "Infinite memory" is an impossible claim.
  - For a buyer evaluating a *services* partner, four internal concepts dilute focus.
- **Fix:** remove this section from the homepage (keep it on `/ai-platforms` or a Labs page). Its one real item, FurrCircle, already appears in the proof section.

### 1.11 Industries ("Where our work goes deepest")
- **Current:** tabs for Construction, HealthTech SaaS, B2B SaaS and Consumer apps. The construction panel cites Apexis Pro and SR Fitout. The intro reads "From patient records to high-throughput payments, we engineer platforms where security, scale, and compliance cannot slip."
- **Strengths:** construction is backed by two real projects, which matches the GTM plan (construction first).
- **Weaknesses:** the intro claims patient records and high-throughput payments, and neither is in the portfolio. The tabs are buttons.
- **Fix:** an honest intro and real links (§4.8).

### 1.12 Security ("Your data stays safe, and your code stays yours")
- **Current:** 4 cards (safeguards; compliance scope in writing covering GDPR, DPDP, HIPAA and PCI DSS; a person in the loop for AI; you own everything), then "Awards and recognition / The promises we put in writing" with a 6-item ticker (duplicated).
- **Strengths:** careful wording on compliance ("we agree the scope in writing"). This is the right way to handle HIPAA without claiming certification.
- **Weaknesses:**
  - The eyebrow "Awards and recognition" sits over a list of promises, with no awards.
  - "Engineered around the compliance posture your product must satisfy, so you ship rapidly without security debt" is jargon.
  - Ownership and NDA appear for the 3rd and 4th time.
  - The ticker duplicates the promises in the HTML.
- **Fix:** merge into one trust section, "What we put in writing" (§4.9). Remove the awards eyebrow.

### 1.13 CTA band and contact
- **Current:**
  - Band: "Where your next AI product ships". Text: "Speak directly with a senior engineering architect—not a salesperson—and leave with a fixed scope, timeline, and budget." Button: "Start Project Discussion".
  - Contact: "Tell us what you are building". Text: "One 30-minute call, then a technical plan with a fixed scope, an exact price, and a target date." Four bullets. Button: "Schedule 30-Min Call". Plus email.
- **Strengths:**
  - "If an off-the-shelf tool would serve you better than a custom build, we will tell you on that call" is the most trustworthy line on the page.
  - The bullets reduce risk well.
  - The form is on the homepage.
- **Weaknesses:**
  - "Where your next AI product ships" is vague and AI-only.
  - "Exact price after a 30-minute call" contradicts the process section, where the fixed price comes **after discovery**.
  - Two consecutive CTAs with different labels.
- **Fix:** §4.10. The off-the-shelf line moves up into differentiation as well.

### 1.14 FAQ ("Questions engineering leaders ask")
- **Current:** 6 questions on IP, start time, private cloud, human approval, HIPAA/GDPR/PCI, and fixed scope vs dedicated developers.
- **Strengths:** good, honest answers. The HIPAA answer is correctly hedged.
- **Weaknesses:**
  - The audience label "engineering leaders" contradicts the business-owner target.
  - Cost, timeline, "do I need a technical person?", "can you work with our existing tools?" and "what happens after launch?" are missing.
  - **Only the open answer is in the HTML**: the others render only on click (`AnimatePresence` with `isOpen &&`), so 5 of 6 answers can't be crawled.
- **Fix:** §4.11, and render all answers in the DOM (collapsed with CSS).

### 1.15 Footer
- **Current:**
  - "Let's Connect!" heading, two CTA links, email and phone, the Bengaluru office.
  - Columns:
    - Services: 6 AI pages only.
    - AI Solutions: 6.
    - Industries: 6, **all healthcare**.
    - Company: 10.
    - Trust & Compliance: 5.
  - Legal: "Privacy Policy" and "Terms and Conditions" both link to `/privacy-terms`.
- **Weaknesses:**
  - The Services column has no web, mobile, custom software or MVP links, which are the core offers.
  - The Industries column omits construction, the GTM's top vertical.
  - No social links, though the LinkedIn, X and Instagram profiles exist in `lib/site.ts`.
  - The Dover, US office in shared settings is missing.
  - `/about`, `/build` and `/schedule-call` all redirect.
  - There's no one-line company description.
  - The legal entity (Rhinon Tech Private Limited) isn't shown.
- **Fix:** §4.12.

---

## 2. Content strategy

### 2.1 Positioning: one decision needed first

There are three positionings in play:

| Source | Positioning |
|---|---|
| Your brief (today) | **Operations Scaling Partner** for startups and established businesses |
| Adopted GTM plan, 2026-11-28 (`docs/Rhinon Labs/deep-research-report-3.md`) | "AI & Software Engineering Company", hero "Engineering intelligent software for ambitious businesses". Focus: 55% construction, 30% HealthTech SaaS vendors, 15% horizontal SaaS |
| Live homepage | "Software and AI Automation Partner for Startups" (+ "AI Automation Company", "AI-Native Product Engineering", "AI automation agency") |

**Recommendation:** use your brief's positioning on the homepage. It is broad enough for established businesses and specific enough to differ from "IT services". Let the **proof and industries** carry the GTM focus (construction first, then SaaS, then HealthTech SaaS). The homepage then says *what we are*, and the verticals say *where we're deepest*. Please confirm this supersedes the GTM hero line.

### 2.2 The message hierarchy (what a visitor must get, in order)

1. **What you do, for whom:** we build the software your operations run on, for startups and growing businesses.
2. **The outcome:** fewer manual steps, fewer tools, no extra headcount.
3. **The proof:** three live products, with real screens.
4. **How it works and what it costs to start:** a 30-minute call, then discovery and a fixed price, weekly demos, and support after launch.
5. **Why trust us:** written promises (NDA, ownership, scope) and an honest "we'll tell you if you don't need us".
6. **The next step:** one CTA, repeated.

### 2.3 Defensible differentiation

What Rhinon Labs can prove, not just claim:
- **We start from the operation, not the tech stack.** Discovery maps the workflow first, and the page already says you'll be told if off-the-shelf is better.
- **One accountable team** from the first call through support. Not a freelancer chain, and not an agency with account managers in between.
- **A fixed price after discovery, and ownership from day one.** Code, repositories and cloud accounts are yours.
- **AI only where it earns its place,** with a person approving important actions.

| Versus | Their real strength | Our honest edge |
|---|---|---|
| Freelancers | Cheap, flexible for small defined tasks | We work out *what* to build, provide design, build and QA under one lead, and stay for support |
| Traditional agencies | Large teams, formal process | A smaller senior team, direct access to engineers, and fixed price after discovery rather than open-ended time and materials |
| In-house hiring | Full control, long-term knowledge | Live in weeks without months of hiring. A documented handover when you're ready to build a team |
| Automation consultants | Workflow expertise, no-code tools | We build custom software and integrations when no-code tools hit their limits, and we'll say when no-code is enough |

**Positioning statement (proposed):**
> Rhinon Labs is the technology partner that helps startups and growing businesses scale their operations. We find the manual work slowing you down, build the software or automation that removes it, and stay on to support and improve it.

### 2.4 Tone rules for the rewrite
- Plain words for business owners. Technical terms only when they mean something to the buyer (iOS/Android yes; RAG, LLM, multi-tenant no).
- One idea per section. Each promise appears **once** in its home section.
- No numbers that can't be traced to a case study or a written policy.
- Avoid "autonomous", "seamless", "mission-critical", "velocity", "infinite" and "anything".

---

## 3. SEO strategy

### 3.1 What the homepage should rank for

The homepage is the brand page plus the broad commercial head term. Specific services belong to service pages, which already exist. **Volumes are unverified (402).** Rerun these terms in DataForSEO Labs before you finalise.

| Keyword theme | Belongs on | Reason |
|---|---|---|
| Rhinon Labs (brand); "Rhinon Labs software" | **Homepage** | The 2026-11 audit found the brand SERP is confused with "Rhino Labs". The homepage must own the brand entity (Organization schema, consistent name) |
| **software development company** (+ "for startups and growing businesses") | **Homepage** (primary) | A broad commercial head term. The homepage is the only page broad enough |
| custom software development (company) | `/services/custom-software-development` (owner); homepage supporting | Avoid two pages competing; the homepage links to the service page with this anchor |
| business process automation / workflow automation / business automation solutions | `/services/business-process-automation`, `/services/workflow-automation` | The homepage names automation as a service and links out |
| AI automation services / AI agent development | `/services/ai-automation`, `/services/ai-agents` | Same |
| web application development | `/services/web-application-development` | Same |
| mobile app development | `/services/mobile-app-development` | Same |
| SaaS development | `/solutions/saas-app-development` | Same |
| custom dashboard development / internal tools | `/services/internal-dashboards`, `/services/internal-tools-development` | Same |
| startup app development / MVP development | `/solutions/startup-app-development`, `/services/mvp-development` | Same |
| construction software development | `/industries/construction-software-development` | GTM vertical |

**Supporting terms used naturally on the homepage:** operations software, custom software for business, software development partner, automate manual work, web and mobile apps.

### 3.2 Metadata (proposed)
- **Title** (≤60 characters): `Rhinon Labs | Software Development Company for Growing Businesses` (63 characters, which truncates the last word), or the tighter `Software Development Company for Growing Teams | Rhinon Labs` (59). **Recommended:** `Custom Software & Automation Partner | Rhinon Labs` (50) if you prefer the positioning over the head term. My pick for search is the 59-character version.
- **Meta description** (≤155): `Rhinon Labs builds the software your operations run on: web and mobile apps, dashboards, portals and automation. Fixed price after discovery. Code you own.` (154)
- **Canonical:** `https://www.rhinonlabs.com/`, correct *after* the domain moves to v2 (see T1).
- **OG/Twitter:** a page-specific title and description matching the above. Keep `/og-image.jpg`.

### 3.3 Heading structure (proposed)
```
H1  We build the software your business runs on
H2  Products we've built and still run            (proof)
H2  What we build                                  (services)
  H3 ×6 services
H2  Why businesses choose a partner, not just developers   (differentiation)
H2  Automation that keeps a person in charge       (automation)
  H3 ×4
H2  How working with us works                      (process)
  H3 ×5
H2  Industries where our work goes deepest
H2  What we put in writing                         (trust)
H2  Tell us what's slowing your team down          (contact)
H2  Questions business owners ask                  (FAQ)
```
Current issues fixed by this structure:
- an **H4 "Fleet Compliance" appears before the first H2** (inside the hero mock-up);
- the H1 runs into "Ship in weeks." with no space in the text ("StartupsShip");
- the services H3s are duplicated;
- the footer heading "Let's Connect!" is an H3.

### 3.4 Internal links (proposed)

The homepage body currently gives crawlers almost nothing: the in-page "Explore", "Read details", "All industries" and "All case studies" controls are `<button>`s. Converting them to `<Link href>` gives:
- **6 service links** (one per service card): `/services/custom-software-development`, `/services/web-application-development`, `/services/mobile-app-development`, `/services/workflow-automation`, `/services/ai-agents`, `/services/internal-dashboards` (or `/services/client-portal-development`);
- **3 case-study links:** `/case-studies/apexispro`, `/case-studies/srfitout`, `/case-studies/furrcircle-the-all-in-one-app-for-pet-parents`, plus `/case-studies`;
- **industry links:** `/industries/construction-software-development`, `/solutions/saas-app-development`, `/healthcare/healthtech-app-development`, `/industries`;
- **process and pricing:** `/services/discovery-workshop`, `/how-we-work`, `/hire-developers`;
- **startup path:** `/solutions/startup-app-development`.

---

## 4. Homepage rewrite (proposed copy)

Every claim below exists in the current site, the case studies or written policy. The items to confirm are marked ⚠ and listed in §8.

### 4.1 Hero
- **Eyebrow:** For startups and growing businesses
- **H1:** We build the software your business runs on
- **Serif accent line** (keeps the current style): *and stay to keep it running.*
- **Intro:** Rhinon Labs is the technology partner for teams that have outgrown spreadsheets, scattered tools and manual handoffs. We work out where time is being lost, then build the web app, mobile app, dashboard or automation that fixes it, without adding headcount or another tool to manage.
- **Primary CTA:** Book a 30-minute call
- **Secondary CTA:** See our work → `/case-studies` (a real link)
- **Under the CTAs:** NDA before you share details. You own the code from day one.
- **Visual:** replace the Haulwise mock-up with the real Apexis Pro or FurrCircle screens, or keep it with a visible "Concept" label and the tabs changed to Construction / SaaS / Consumer / Automation.

### 4.2 Proof row (static, replaces the ticker)
- **Apexis Pro:** Construction SaaS · web + native mobile
- **SR Fitout:** Website, intake portal and admin
- **FurrCircle:** Our own app · web, iOS, Android
- **Ownership:** Code, repositories and cloud in your name

### 4.3 What we build (one grid of 6; replaces the 4 + 6 cards)
- **H2:** What we build
- **Intro:** Software for the work your team does every day, built around the tools you already use.

1. **Custom software and internal tools** → `/services/custom-software-development`
   Replace the spreadsheet, the inbox and the copy-paste between systems with one tool built for how your team actually works.
2. **Web apps and SaaS products** → `/services/web-application-development`
   Customer-facing web apps and SaaS products with sign-up, billing, roles and an admin side, ready to grow with your users.
3. **Mobile apps for iOS and Android** → `/services/mobile-app-development`
   Apps for your customers or your field team, from first screen to App Store and Google Play, from one codebase.
4. **Dashboards and client portals** → `/services/internal-dashboards`
   See what's happening across the business in one place, and give clients a portal for requests, documents and status instead of email threads.
5. **Workflow automation and integrations** → `/services/workflow-automation`
   Connect your CRM, accounting, email and other tools so data moves on its own, and approvals and follow-ups stop depending on someone remembering.
6. **AI agents, used where they help** → `/services/ai-agents`
   AI that reads documents, drafts replies or routes requests inside your systems, with a person approving anything important.

- **Under the grid:** Already have software? We also take over, maintain and extend existing products. → `/services/app-maintenance`

### 4.4 Why a partner, not just developers (replaces "Engineering that ships in weeks")
- **H2:** Why businesses choose a partner, not just developers
- **Intro:** Writing code is the easy part. Knowing what to build, and keeping it working after launch, is where most projects go wrong.

1. **We start with the operation.** Before any build, we map how the work happens today and where time is lost. If an off-the-shelf tool would do the job, we'll tell you.
2. **One team, start to finish.** The same people scope, design, build, test and support your product, and you talk to them directly.
3. **A fixed price before we build.** Discovery ends with a written scope and one price, split into milestones. ⚠ (matches the process section)
4. **Still here after launch.** We keep fixing, updating and improving what we built, or hand it over to your own team with documentation.

### 4.5 Proof (merges the showcase and case studies)
- **H2:** Products we've built and still run ⚠ (confirm each is still supported)
- **Intro:** Three live products: two built for clients, one of our own.
- **Apexis Pro**, client project, construction (3 months · web + native mobile)
  Construction teams were juggling drawings, defects and approvals across group chats and shared drives. We built one platform for document control, snags and RFIs, and signed-off handover, in English, Hindi and Telugu.
  → Read the Apexis Pro case study
- **SR Fitout**, client project, interior and civil construction (website · intake portal · admin dashboard)
  New work arrived through scattered calls and word of mouth. We built a marketing site, an online intake portal that turns enquiries into structured leads, and a dashboard to manage them.
  → Read the SR Fitout case study
- **FurrCircle**, our own product, consumer app (web · iOS · Android)
  A social feed, digital health passport and local community for pet parents, designed, built and run by us.
  → Read the FurrCircle case study
- **Link:** See all case studies → `/case-studies`

### 4.6 Automation (keeps the dark scroll-tab component, 4 tabs)
- **H2:** Automation that keeps a person in charge
- **Intro:** Most teams lose hours to the same handful of tasks. We automate them inside the tools you already use, and anything important waits for a person to approve.
- **Tabs** (trigger → what happens → who approves):
  1. **Invoices and approvals.** A supplier bill arrives → it's checked against the PO and terms → your controller approves exceptions.
  2. **Leads and support requests.** A new enquiry comes in → it's enriched, prioritised and routed → the owner reviews before anything is sent.
  3. **Document intake.** Forms, PDFs or scans arrive → the fields are pulled out and checked → unsure values go to a review queue.
  4. **Internal knowledge assistant.** Someone asks a question → it answers from your own documents, with sources → nothing is changed without permission.
- **Tab button:** See how this works → the matching `/solutions/...` page (real links)
- **Sub-CTA:** Not sure what to automate first? Bring your three most repetitive tasks to a call. (Remove the 30–70% figure.)

### 4.7 How working with us works (replaces "AI Velocity Pods")
- **H2:** How working with us works
- **Intro:** Clear steps, a fixed price before the build, and working software every week.

1. **A 30-minute call.** Tell us what's slowing your team down. You'll know if we're the right fit, and if custom software is even the right answer.
2. **Discovery and a fixed price.** Two or four weeks to map the workflow, agree the scope and design key screens. It ends in a written plan and one fixed price. The fee is credited to the build. → `/services/discovery-workshop`
3. **Build, with a demo every week.** You see working software on a test version every week and can reorder priorities as you learn.
4. **Test and launch.** We test every release, move your data, set up hosting in your accounts and go live.
5. **Support and improve.** After launch we fix, update and keep improving, or hand over to your own team.

- **Engagement line:** Prefer a long-term team? Dedicated developers start at $23 per hour. ⚠ → `/hire-developers`

### 4.8 Industries
- **H2:** Industries where our work goes deepest
- **Intro:** We've shipped software for construction and consumer products, and we build for SaaS companies and HealthTech teams. The approach works in most sectors. Ask us about yours.
- **Tabs** (real links): Construction and fit-out (Apexis Pro, SR Fitout) · B2B SaaS · HealthTech SaaS · Consumer apps (FurrCircle) · All industries →

### 4.9 What we put in writing (merges Security and the promises ticker)
- **H2:** What we put in writing
- **Intro:** The things that protect you are agreed before work starts, not promised on a call.

1. **NDA first.** Signed before you share your idea, data or code.
2. **You own everything.** Code, repositories, cloud accounts and designs are in your name from day one.
3. **Scope and price in writing.** You know what ships, when and what it costs before the build starts.
4. **Security built in.** Encryption, role-based access and audit logs from the first release. If you must meet GDPR, DPDP, HIPAA or PCI DSS, we agree the scope in writing and build the controls it needs.

- **Link:** How we protect your data → `/security-and-compliance`
- **Remove:** the "Awards and recognition" eyebrow and the duplicated ticker.

### 4.10 Contact (merges the CTA band and form)
- **H2:** Tell us what's slowing your team down
- **Intro:** One 30-minute call with an engineer, not a salesperson. If an off-the-shelf tool would serve you better than custom software, we'll tell you.
- **Bullets:**
  - NDA signed before you share anything
  - An engineer on the call, not a salesperson
  - A clear next step: a discovery plan, a ballpark, or an honest "you don't need us"
  - No obligation and nothing to pay
- **Button:** Book a 30-minute call
- **Under the form:** Prefer email? info@rhinonlabs.com
- **Removes:** "an exact price after the call", which contradicted the process.

### 4.11 FAQ (all answers in the HTML)
- **H2:** Questions business owners ask

1. **What does a project cost?** It depends on scope: how many screens, user types and integrations, and whether you need mobile apps. You get a fixed price after discovery, before any build work. Dedicated developers start at $23 per hour.
2. **How long does it take?** Discovery takes two or four weeks. A focused first version typically takes 4 to 10 weeks after that. Larger systems are delivered in milestones.
3. **I'm not technical. Is that a problem?** No. We explain decisions in plain language, show you working software every week, and document everything.
4. **Can you work with the tools we already use?** Yes. Most of our work connects to existing CRMs, accounting tools, email and databases rather than replacing them.
5. **Do we own the code?** Yes. Code, repositories, cloud accounts, prompts and any trained models belong to you. We sign an NDA before we look at anything. *(kept)*
6. **What happens after launch?** We keep supporting and improving the product, or hand it over to your team with documentation.
7. **How does human approval work for AI?** *(keep the current answer)*
8. **What about HIPAA, GDPR or PCI DSS?** *(keep the current, correctly hedged answer)*

### 4.12 Footer
- **One-line description** under the logo: Rhinon Labs helps startups and growing businesses scale their operations with custom software, apps and automation.
- **Services column:** Custom Software · Web Apps · Mobile Apps · Dashboards & Portals · Workflow Automation · AI Agents · View all
- **Solutions column:** keep it, renamed from "AI Solutions"
- **Industries column:** Construction · B2B SaaS · HealthTech · Startups · View all (replaces the six healthcare links)
- **Company:** About (`/about-us`, not the redirecting `/about`) · How We Work · Case Studies · Blog · Careers · Contact
- **Contact:** email, phone, Bengaluru **and** Dover, US offices ⚠
- **Social:** LinkedIn, X and Instagram (from `lib/site.ts`)
- **Legal:** © 2026 Rhinon Tech Private Limited ⚠ · Privacy & Terms (one link, since it's one page)
- **Heading:** "Let's Connect!" becomes "Get in touch" (as a `<p>`, not an H3)

---

## 5. UX and CRO recommendations

**The six-question buyer test, current page vs proposed:**

| Question | Current | Proposed |
|---|---|---|
| Do I understand what you do? | Partly: AI-led, startups only | Yes, in the H1 and intro |
| Can you solve *my* problem? | Only if it's AI or healthcare | 6 plain-language services and 4 everyday automations |
| Do I trust you? | Undermined by "13 case studies", partner badges and fake hero metrics | Only verifiable proof and written promises |
| Have you done this before? | Yes, but split across two sections | One proof section with problem → build → link |
| How does engagement work? | Clear, but branded as "Velocity Pods" and missing the first step | 5 plain steps, starting with the call |
| Is the next step obvious? | Yes, though labels vary | Yes, one label throughout |

**CTA strategy:**
- **Primary (everywhere):** Book a 30-minute call. The header, hero, process, contact and FAQ use exactly this label.
- **Secondary:** See our work → `/case-studies`.
- **Current variants to retire:**
  - "Book A Discovery Call", "Start Project Discussion", "Schedule 30-Min Call": all replaced by the primary label;
  - "Deploy X": replaced by "See how this works";
  - "Book a demo" (concepts): removed;
  - "Launch With A Pod": becomes "See MVP development";
  - "Explore 13 Case Studies": becomes "See our work".

**Length and focus:**
- Cut from about 23 to about 12–14 desktop screens by:
  - merging the showcase with the case studies;
  - removing the Labs concept section;
  - reducing the automation tabs from 8 to 4;
  - merging the why, security and promises sections into two.
- Pinned scroll-tab sections take 420–480 px of scroll per tab. Eight tabs means a visitor scrolls through 3,500+ px before reaching proof. Four tabs halves that.

**Visual credibility:**
- The service cards and CTA band use **stock photos of people** who aren't the team. Replace them with real product screens (Apexis Pro, FurrCircle) or the existing doodle and illustration style. Keep the logo and colour system.
- **Remove the cloud-partner logos** (Microsoft Azure Partner, AWS Partner Network, Google Cloud Partner in `components/CloudPartners.tsx`) unless Rhinon Labs holds those partner programme memberships. If it doesn't, they could break each vendor's trademark terms.

**Accessibility:**
- The marquee loops duplicate content for screen readers. Add `aria-hidden` on the clone and pause on hover or focus.
- Respect `prefers-reduced-motion` in the scroll-tabs. `MotionConfig reducedMotion="user"` covers motion props, but the pinned scroll distance still applies.
- In-page buttons that navigate should be links: correct semantics, middle-click and keyboard behaviour.
- The FAQ should be a `<details>`-style disclosure with the content in the DOM.

**Mobile (390 px):**
- The hero reads well. The H1, intro and both CTAs fit in the first screen. The showcase visual drops below the fold, which is fine.
- The page is 26 screens on mobile, so the length problem is worse there.

---

## 6. Technical SEO findings (verified)

| # | Issue | Evidence | Fix | Priority |
|---|---|---|---|---|
| T1 | **The canonical points to the old site** | `<link rel="canonical" href="https://www.rhinonlabs.com">`. That domain serves the *old* site (title "AI Automation Agency for Startups & SMBs"), so Google treats the v2 homepage as a duplicate of a different page | Move www.rhinonlabs.com to the v2 Vercel project (the intended cutover), or noindex `*.vercel.app` until then. Same root cause as the startup-page report | Critical |
| T2 | **No structured data** | No JSON-LD on the homepage. `components/Common/SEO/StructuredData.tsx` (Organization + WebSite) exists but isn't mounted, and `lib/site.ts` is stale: "AI automation agency", "2–4-week sprints", email `prabhat@rhinontech.com`, founder LinkedIn `/in/rhinon/` | Update `lib/site.ts` to the new positioning, then mount `StructuredData` in `app/layout.tsx` (Organization + WebSite on every page) and add a homepage `FAQPage` generated from the same FAQ array. Not needed on the homepage: Service (it lives on each service page) or BreadcrumbList (no crumbs on the root) | Critical |
| T3 | **5 of 6 FAQ answers aren't in the HTML** | `SecurityAndContact.tsx:329–343` renders the answer only when `isOpen` | Always render and hide with CSS (height/opacity), as `TemplateFaqList` already does | High |
| T4 | **Almost no crawlable internal links in the body** | Every "Explore…", "Read details", tab, "All industries" and "All 13 case studies" is a `<button>` with no `href`. Only `#work`, `#contact-form` and `mailto:` are anchors | Use `<Link href>` for anything that navigates; keep buttons for modals and tabs | High |
| T5 | **Title, description and OG are inconsistent and off-message** | Title "AI Automation Company \| Rhinon Labs" (from `keywordPages.json`). The description and OG are the site-wide defaults from `layout.tsx` ("AI software development company…", "AI-Native Product Engineering Company") | Page-level title, description and OG per §3.2 | High |
| T6 | **Heading order** | An H4 "Fleet Compliance" sits before the first H2 (hero mock-up). Duplicate H3s in services. The footer heading is an H3. The H1 text concatenates without a space ("…StartupsShip in weeks.") | Render the mock-up text as `<p>`/`<span>`; add a space or `<br>` inside the H1; footer heading as `<p>` | Medium |
| T7 | **Duplicated content in the HTML** | Both marquees (the proof facts and the 6 promises) are rendered twice | `aria-hidden="true"` on the clone; better, use the static row in §4.2 | Medium |
| T8 | **Redirecting links** | The header CTA goes to `/schedule-call` (308); the footer links `/about` (308), `/build` (308) and `/schedule-call` | Link to `/book-a-discovery-call`, `/about-us` and `/services/mvp-development` directly | Medium |
| T9 | **Image weight** | The header logo `Rhinon Labs Blue Logo.png` is **732 KB** on every page. 7 stock JPGs total about 830 KB. `images.unoptimized: true` in `next.config.ts` disables Next's resizing and AVIF/WebP | Logo to SVG or WebP (<20 KB). Re-enable image optimisation or pre-convert to WebP | High (performance) |
| T10 | **Performance not measured** | PSI and Lighthouse are blocked here. Earlier measurements on this deployment: about 1.5 s to first byte with rendering in iad1 for Indian traffic, about 200–280 KB of HTML, and Google Fonts loaded as a render-blocking stylesheet. The page is about 20k px with two pinned scroll sections and heavy client JS (`HomeLanding` is a single `'use client'` tree) | After T1, run PSI on the production URL. Move fonts to `next/font`. Set the Vercel function region to `bom1`. Consider making the static sections server components | Medium |
| T11 | **Alt text** | Generally present and descriptive. Stock-photo alts ("Custom AI, RAG & Agents 3D illustration") describe images that aren't illustrations | Fix with the image swap | Optional |
| T12 | **robots.txt** | Missing on v2 (`/robots.txt` 404s on vercel.app) | Add `app/robots.ts` pointing to the sitemap, at cutover | High (at cutover) |

---

## 7. Prioritised action plan

**Critical: credibility and indexing. Do first; each is small.**
1. Remove or correct the false and unverifiable claims:
   - "13 case studies" (×2) becomes "See our work" or "3 case studies";
   - "figures reported by each client" removed;
   - cloud partner badges removed unless real;
   - "Awards and recognition" eyebrow removed;
   - "30 to 70%" removed;
   - "Infinite memory" removed;
   - "Book a demo" on concepts removed;
   - "Native 60 FPS", "Day-4 First PR" and "Cloud Auto-Scale" tags removed;
   - "Flutter" removed unless offered.
2. Label the Haulwise hero visual as Concept, or replace it with real product screens.
3. Fix the canonical and indexing strategy (T1). This needs your decision on the domain cutover.
4. Mount the Organization and WebSite schema after updating `lib/site.ts` (T2).

**High: message and conversion.**
5. Rewrite the hero (§4.1) and the page title, description and OG (§3.2).
6. Replace the services 4 + 6 duplication with the single grid of 6 (§4.3).
7. One CTA label throughout (§5).
8. Make the FAQ answers crawlable (T3) and convert navigating buttons to links (T4).
9. Rewrite the process as 5 plain steps (§4.7). Fix the "exact price after the call" contradiction.
10. Compress or replace the 732 KB logo (T9).

**Medium: focus and length.**
11. Merge the showcase and case studies into one proof section (§4.5).
12. Cut the automation tabs from 8 to 4, all general-business (§4.6).
13. Remove the Labs concept-products section from the homepage.
14. Merge Why, Security and Promises into Differentiation (§4.4) and Trust (§4.9).
15. Rework the footer (§4.12). Fix the heading order and the duplicated marquee content (T6, T7). Fix the redirect links (T8).

**Optional.**
16. Replace stock photography with real product screens or illustration.
17. Turn static sections into server components to cut client JS. Move fonts to `next/font` and set the function region.
18. Rename the "AI Solutions" nav and menu group to "Solutions".

---

## 8. Claims to confirm before implementation

| Claim on the page today | Status |
|---|---|
| "Senior architect replies within 12 hours" | Keep only if someone owns that service level |
| Microsoft Azure / AWS / Google Cloud partner badges | **Remove unless you hold partner status** |
| "No minimum term and a free replacement guarantee" (dedicated developers) | Contract terms; confirm |
| "US and UK hours overlap" | Confirm |
| "Still support" for Apexis Pro and SR Fitout | Confirm the current relationship |
| Dedicated developers from $23/hour | Existing; kept |
| Discovery 2 or 4 weeks, fee credited; MVP 4–10 weeks | Existing; kept |
| Flutter, Bluetooth device sync | Confirm capability or remove |
| Dover, US office; Rhinon Tech Private Limited as the legal entity in the footer | Confirm you want them shown |
| Homepage positioning supersedes the GTM hero line (§2.1) | Your decision |

---

## 9. What stays as it is

- The visual identity: colours, typography, the serif accent line, the dark/light section rhythm and the scroll-panel motion.
- The real case studies and their honest labelling.
- The trigger → action → human-approval explainer pattern.
- The contact form on the homepage, and the "we'll tell you if off-the-shelf is better" line.
- The hedged compliance wording.
- All routes and the mega-menu structure.

## 10. Implementation plan (after approval)

Content and structure changes only, inside the existing components. No redesign and no new dependencies.

| Change | Files |
|---|---|
| Hero copy, CTAs, visual label | `components/HeroShowcase.tsx`, `data/heroShowcase.ts`, `data/keywordPages.json` (`/` heading) |
| Metadata | `app/page.tsx` (page-level title, description, OG) |
| Services grid | `components/ServicesAndSolutions.tsx`, `data/rhinonData.ts` |
| Proof merge | `components/ProcessAndCases.tsx`, `HeroShowcase` showcase block |
| Automation tabs 8 → 4 | `components/ServicesAndSolutions.tsx` (tab data) |
| Remove the Labs section | `components/LabsAndIndustries.tsx` (Industries kept) |
| Trust, contact, FAQ | `components/SecurityAndContact.tsx`, `data/rhinonData.ts` |
| Footer | the footer component under `components/` |
| Schema | `lib/site.ts`, `app/layout.tsx` (mount `StructuredData`), FAQPage on the homepage |
| Partner badges | `components/CloudPartners.tsx` (remove from the homepage) |

**Validation after implementation:**
- headless screenshots at 1440 and 390, scrolled in real time;
- a heading outline check;
- link check (0 broken, 0 redirecting);
- every FAQ answer present in the raw HTML;
- JSON-LD parses;
- typecheck and production build into `.next-build` beside the running dev server.
