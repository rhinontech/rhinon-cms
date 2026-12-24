# Case study draft: The Product Space

**Status:** in the production CMS as a Draft since 23 Dec 2026, created by the seed. Not published.
**Where it goes:** the backend seed creates it in the CMS as a Draft. Run `npm run db:seed:case-studies` in `rhinontech/backend`; it also runs as part of `db:seed:content`. The seed is `rhinontech/backend/src/config/seedCaseStudies.ts`.
**By hand instead:** paste each field below into Admin → Content → Case studies → New. Copy the body from the Markdown preview so the headings and bold text carry over.
**If you change this copy:** the seed never overwrites an existing case study. Before seeding, update the seed file too. After seeding, edit it in the admin.
**Kept out on purpose:** servers, databases, hosting costs, team members' names and every other internal detail.
**Confirmed on 23 Dec 2026:** The Product Space has agreed to be named, and all three products run on the shared platform in production.

**24 Dec 2026:** don't name The Gradient (Gradient Learnings) as one of their brands anywhere public: this text, the images or the ticker.

## Before publishing

1. **Quote.** Send the proposed quote below to their founder, or whoever will be quoted. It goes in the Quote box only after they approve or rewrite it, with their name and role filled in. Until then, leave the box empty.
2. **Images.** Three are ready in `the-product-space/`, at 1600×900. Show them to The Product Space with the quote, then upload:
   - `the-product-space-cover.png` in the cover image field
   - `the-product-space-access-editor.png` and `the-product-space-roles-and-switcher.png` as gallery images

   The admin screens come from a copy of their panel filled with made-up people, never their real data. Their homepage is cropped above the community photos.
3. **Order.** As the newest entry, it will appear right after Apexis Pro in "Featured Work", and FurrCircle will move down to "All Work". To keep FurrCircle there, set the display order in the CMS.

---

## CMS fields

| Field | Value |
| --- | --- |
| Title | The Product Space — One Platform for India's Product Community |
| Slug | the-product-space |
| Description | We're The Product Space's ongoing technology partner. We built their websites, rebuilt their sales CRM, and brought every product onto one platform with one admin and one login. |
| Result | Their website and sales CRM now run on one shared platform with one admin and one login, and new features ship every week. |
| Quote | *(leave empty until they approve the proposed quote below)* |
| Cover image | *(upload their approved image)* |
| Client | The Product Space |
| Industry | EdTech |
| Category | Website, CRM & platform |
| Timeline | Ongoing since 2025 |
| Date | 2026 |
| Live link | <https://theproductspace.in/> |

**Stats** (the first two show on the case-study cards):

| Value | Suffix | Label |
| --- | --- | --- |
| Since 2025 | | ongoing tech partner |
| 3 | | products on one shared platform |
| 1 lakh+ | | members in the community |

---

## Proposed quote (needs their sign-off)

This is our wording for them to approve or change. It is not their words until they say yes. Paste it as one line: the site shows it as plain italic text under the Result, and adds neither quote marks nor a name.

### Option A

> “Rhinon Labs has been our technology partner since 2025. They built our websites, brought all our products onto one platform with a single login, and they still ship something new for us every week.” — [Name], [Role], The Product Space

### Option B (shorter)

> “We used to run the business across separate tools. Now it’s one platform and one login, and Rhinon Labs keeps improving it every week.” — [Name], [Role], The Product Space

---

## Body

## The Challenge

The Product Space is a community of 1 lakh+ product professionals in India, built around courses, AI programs, live sessions, mentorship, a jobs board and community meetups. Alongside it sits an in-house CRM for the sales team.

Each of those products had grown up on its own. Each had its own admin, its own login, and its own way of handling the same jobs, such as leads, events and campaigns. A fix made in one product had to be made again in the others, and the team switched between separate tools to run one business.

## What We Do

We've been their technology partner since 2025:

- **Their website.** We built theproductspace.in, and we keep developing it, along with the admin behind it. The site covers courses and AI programs, hackathons and events, a jobs board, interview prep and project showcases.
- **One platform for every product.** We brought The Product Space and its sales CRM onto one shared platform. It has one admin, one login, and roles and permissions set per product and per feature. Migrations were rehearsed first and switched over in stages, so old links, sites and integrations kept working.
- **Their sales CRM.** We've worked on it since its first version, rebuilt it inside the shared admin, and keep adding to it:
  - lead automation and routing
  - alerts for leads nobody has reached yet
  - meeting transcripts
  - AI help with each lead's LinkedIn profile and résumé
  - direct enrollment into courses
  - team performance reports
- **New features, week after week.** Recent work includes:
  - assignment controls and certificates in the learning platform
  - search and sorting for jobs and resources
  - calendar booking and an email-template library
  - ad-conversion tracking
- **Day-to-day support.** Fixes, updates and help for their team across all of it.

## The Outcome

- **One place to run the business.** Their products share one platform, one admin and one login.
- **Less to maintain.** A fix or an access rule is made once and applies everywhere, instead of being repeated product by product.
- **A steady release rhythm.** Improvements reach their team and learners every week, from a partner who already knows the system.

> One platform for every product, and a tech partner who keeps shipping.

---

## After it's published

- Add The Product Space to the homepage "Built and shipped" ticker, right after Apexis Pro, linking to /case-studies/the-product-space. Use their official logo mark.
- Add the same entry to `rhinonlabs-v2/data/labsPages/caseStudies.json`, so it appears in the "Delivered work" carousel on the service pages, /services/app-maintenance especially.
- Add it to the hand-written client list in the /case-studies intro (`rhinonlabs-v2/components/Pages/CaseStudies/CaseStudiesIndex.tsx`), after Apexis Pro.
