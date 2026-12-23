# Rhinon Labs website: lead capture plan

**Status (23 Dec 2026):** all three phases are built, tested and committed to `beta`, but not deployed. The production `leads` table already accepts leads with no email. The decisions and what changed from this plan are in [What was built](#what-was-built) at the end. The plan below is kept as written.

**How this was researched (23 Dec 2026):**
- **Pages:** a headless browser opened every page of the local site, which runs the same code as `main` after the beta merge. That covered all 193 URLs in the sitemap plus 7 sample pages (blog posts, case studies and the about page): 200 pages in total.
- **Buttons:** every call to action was recorded, and every button was clicked to see what it does.
- **Code and backend:** each result was checked against the code, and the backend lead endpoints were read to see what they store.
- **Nothing sent:** no form was submitted and no analytics were sent during the crawl.

---

## The short answer

1. **Yes, most buttons don't capture the visitor's details, and none of them tells us where the visitor came from.**
   - The 198 pages that load have about 1,400 buttons in their content that lead to a booking or contact page. Most pages have eight.
   - 97% of them go to the same generic `/schedule-call` page.
   - Some do nothing at all. The footer's two "let's talk" links are broken on 194 pages, and about 39 homepage buttons lead to a section with no form.

   Details are saved in only three places:
   - the form on `/contact-us`, which `/get-a-proposal` also uses
   - the scheduler, and only once the visitor has picked a time
   - the email box on the onboarding checklist tool
2. **The homepage is the biggest leak.** About 39 homepage buttons scroll down to the "Tell us what you are building" section, and that section has no form. The code builds a useful message for each of them and then throws it away. Two examples:
   - "Requesting a live demo of RhinonFlow Docs."
   - the estimator's price range
3. **Don't build a separate modal for every button.** Build one lead modal that every "talk to us" button opens. Each button passes in its own context: which button it is, which page, which product or service, and a starting message. That's one component to maintain, and every lead arrives tagged with where it came from.
4. **Ask for details first, then offer a time.** The scheduler shows the calendar before the form. A visitor who can't find a slot that suits them leaves without giving us anything.
5. **Keep content buttons as plain links.** "Explore case studies", "Read the case study" and "View all" should keep going to their pages. Putting a form in front of reading material costs readers and gains nothing.

---

## What happens today

### What the buttons do today

| What the button does | Saves details? | Knows the button or page? | Where it happens |
| --- | --- | --- | --- |
| Opens the scheduler pop-up | Only after the visitor picks a time and fills in step 2 | No. Every booking is saved with the source "Scheduler" | The header on every page, homepage hero and discovery strip, the floating "GET A CALLBACK" button on blog posts and case studies, the blog and case study index pages |
| Links to `/schedule-call` | Same as above | No. The page ignores anything added to the link | 1,337 buttons: 8 on almost every one of the 163 template pages, plus the hub pages, tools, FAQ, resources, about and team pages. Also the footer on every page. |
| Links to `/contact-us` or `/get-a-proposal` | Yes: name, email, WhatsApp, company, message | No. Both pages save leads as `contact_us_page` | 37 buttons: hub pages; company and trust pages (careers, how we work, security, HIPAA, GDPR, IP protection); "Start a Project" on case study pages; "Assess My Idea" on blog posts. Also the footer on every page. |
| Scrolls to the homepage contact section | **No.** The section has no form | The code prepares a message, then drops it | About 39 homepage buttons, including the buttons inside homepage pop-ups |
| Jumps to `#contact` on any other page | **No.** The section doesn't exist, so nothing happens | — | The two footer links "Have an idea? Let's talk" and "Validate your roadmap in a Discovery Workshop". They do nothing on 194 pages. On the other 5 (`/`, `/services`, `/solutions`, `/industries`, `/healthcare`) they land in a section with no form. |
| Opens WhatsApp | No, but the conversation starts in WhatsApp | No. The message isn't pre-filled with the page | "Chat on WhatsApp" on 165 pages, mostly template pages |

### Site-wide numbers from the crawl

| What | Count |
| --- | --- |
| Pages crawled | 200: 193 from the sitemap and 7 samples |
| Pages that load | 198. The sitemap's `/about-us` and `/resources/calculators` return 404, on the live site too. `/hipaa-compliance` failed once during the local crawl (it loads on the live site), so its two buttons were read from the code. |
| Buttons in page content that lead to a booking or contact page | 1,380, on 193 pages |
| …of which go to `/schedule-call` | 1,337 (97%) |
| …of which go to `/contact-us` or `/get-a-proposal` | 37 |
| …of which open the scheduler pop-up | 4. The header button opens it on every page, and the floating "GET A CALLBACK" on 5 pages. |
| Template pages | 163, each with 8 booking buttons (one has 5) |
| Footer "let's talk" links that do nothing | 2 links, on 194 pages |
| Homepage buttons that lead to a section with no form | About 39. Found in the code, because most sit in scroll-driven showcases and pop-ups the crawler can't click reliably. |
| Places that save details | 3: the `/contact-us` form (also on `/get-a-proposal`), the scheduler's step 2, and the onboarding checklist's email box |

### The homepage, button by button

Each showcase tab has its own copy of a button, so counts are per tab.

| Section | Button | What it does today | Message the code prepares, then drops |
| --- | --- | --- | --- |
| Header | Talk through your project | Opens the scheduler with no context | — |
| Hero | Explore your next step | Opens the scheduler with no context | — |
| Services cards (4) and services list (6) | The whole card or row | Scrolls to the contact section, which has no form | "Interested in {service}: " |
| Solutions showcase (8 tabs) | Deploy {solution} | Scrolls to the contact section, which has no form | "Looking to deploy {solution} inside our workflows." |
| Discovery strip | Book A Discovery Call | Opens the scheduler with no context | — |
| Velocity Pods | Estimate an AI build in two minutes | Opens the estimator. This works. | — |
| Estimator result | Lock Scope on a 30-Min Call → | Scrolls to the contact section, which has no form. It never opens the call booking its label promises. | "Velocity Pod Estimate: {type} · {scope} · {compliance} (Indicative range: {price})." |
| Products showcase (5 tabs) | Explore {product} | Scrolls to the contact section, which has no form | "Interested in exploring {product} for our organization." |
| Products showcase (5 tabs) | Book a demo | Scrolls to the contact section, which has no form | "Requesting a live demo of {product}." |
| Industries | All industries → | Scrolls to the contact section. It should go to `/industries`. | "Inquiry across regulated industry product engineering." |
| Industries (4 tabs) | Explore {industry} | Scrolls to the contact section, which has no form | "Exploring a {industry} build." |
| Industries (4 tabs) | Read the {case} case study → | Opens the case study pop-up. This works. | — |
| Case study pop-up | Build Something Similar → | Scrolls to the contact section, which has no form | "Building a platform similar to {case} ({category})." |
| Testimonial pop-up | Book A 30-Minute Call → | Opens the scheduler with no context | — |
| Security pop-up | Request an NDA → | Scrolls to the contact section, which has no form | "Requesting your security practices and an NDA." |
| Delivery section | Start Project Discussion | Jumps to `#contact-form`. The section exists but has no form. | — |
| Contact section | Let's map out your next move | Opens the scheduler with no context | — |
| Footer | Have an idea? Let's talk / Validate your roadmap… | Jump to the contact section, which has no form | — |

The homepage code already passes a topic, a message and a name-field reference to the contact section (`presetTopic`, `presetRequest`, `nameInputRef` in `HomeLanding.tsx`). The section (`SecurityAndContact.tsx`) ignores all three, because the form they were written for is gone.

### The rest of the site

| Page type | Pages | Lead buttons on each page | Where they go |
| --- | --- | --- | --- |
| Template pages: services, solutions, industries, healthcare, AI platforms, hire developers, technologies, and standalone pages such as `/ai-voice-agent` | 163 | 8 on every page but one. Six are the same everywhere: "Book a 30-minute call", "Talk to us", "Ask your question", "Ask us how we build", "Get my quote" and "Get my fixed-price quote". The other two are written for the page, such as "Map My Prior Auth Flow", "Hire My Vue Developer" or "Audit My Store". 41 pages use "Book a Call" as one of the two. | All go to `/schedule-call`, so the intent in the label is lost. There's also "Chat on WhatsApp". |
| Hub pages: `/services`, `/solutions`, `/industries`, `/healthcare`, `/ai-platforms`, `/hire-developers`, `/technologies` | 7 | 2 to 22: "Discuss your project", "Talk with our team", "Request a Shortlist →", "Book a Model Test →", "Talk to an industry expert" and others | `/contact-us` or `/schedule-call`. On `/ai-platforms`, all 15 "Explore {platform} →" buttons (for example "Explore Amazon Bedrock →") go to the booking page, although every one of those platforms has its own page. |
| Company and trust pages: careers, team, about, how we work, FAQ, resources, security, HIPAA, GDPR, IP protection | 11 | 1 or 2: "Talk with our team", "Discuss your requirements", "Discuss a healthcare product", "Discuss IP and project terms", "Book a Free Discovery Call" | `/contact-us` or `/schedule-call` |
| Blog posts (2 sampled) | — | "Assess My Idea", the in-article "Let's schedule a consultation…" link, the floating "GET A CALLBACK" | `/contact-us`, `/schedule-call`, the scheduler pop-up |
| Case study pages | 3 | "Start a Project" (twice), the floating "GET A CALLBACK" | `/contact-us`, the scheduler pop-up |
| Blog and case study index pages | 2 | "Book a Free Discovery Call" | The scheduler pop-up |
| Tools: AI cost calculator, CRM ROI calculator, onboarding checklist, `/tools` | 4 | "Schedule 30-Min Call"; "Get a Scoped Estimate →" on the cost calculator | `/schedule-call` or `/get-a-proposal`. The number the visitor just calculated isn't passed on. |
| `/contact-us`, `/get-a-proposal`, `/schedule-call` | 3 | The forms themselves | Saved as `contact_us_page` (both form pages) or booked as "Scheduler" |

### What the backend already does

The leads that do get through land in the CRM properly. The missing piece is context, and that's almost entirely a website problem.

- **`POST /public/web-leads`** (contact form):
  - Needs a name and email, and takes a free-text `source` and a message.
  - A repeat email is merged into the existing lead, with the message appended to its notes.
  - It starts the "Contact Us Form" automation and notifies the team.
- **`POST /public/schedule-call`** (scheduler):
  - Saves the lead before creating the calendar event, so a calendar failure can't lose an enquiry.
  - Keeps budget, timeline, UTM tags and referrer with the lead.
  - Starts the "Schedule a Call Form" automation and notifies the team.
  - It already accepts a `message`, but the site never sends one, and its source is hard-coded as "Scheduler".

---

## Where we need it

"Lead modal" below means the one shared modal described in the next section, opened with the context in the last column.

### On every page

| Where | Button | Change to | Context to pass |
| --- | --- | --- | --- |
| Header | Talk through your project (desktop), Let's talk (mobile) | Lead modal | The page |
| Footer | Have an idea? Let's talk | Lead modal. This also fixes the link, which does nothing on most pages. | The page |
| Footer | Validate your roadmap in a Discovery Workshop | Lead modal | "Discovery workshop" |
| Floating, on blog posts and case studies | GET A CALLBACK | Lead modal, callback version: name, phone, best time to call | The article or case study |
| Footer | Schedule a Call, Contact Us | Keep. They go to the full pages, which is right for the footer. | — |

### Homepage

| Button | Change to | Context to pass |
| --- | --- | --- |
| Services cards (4) and list (6) | Lead modal | The service |
| Deploy {solution} (8) | Lead modal | The solution |
| Book A Discovery Call | Lead modal, then offer a time | "AI automation discovery call" |
| Lock Scope on a 30-Min Call → (estimator) | Lead modal pre-filled with the estimate, then offer a time | Build type, scope, compliance, price range |
| Book a demo (5) | Lead modal | "Demo: {product}" |
| Explore FurrCircle | Link to the FurrCircle case study | — |
| Explore {product} for the four concepts (RhinonOS Agents, RhinonMed Scribe, RhinonFlow Docs, RhinonGuard) | Rename to "Get early access" and open the lead modal. None of them has a page to link to. | "Early access: {product}" |
| All industries → | Link to `/industries` | — |
| Explore {industry} (4) | Lead modal | The industry |
| Build Something Similar → (case study pop-up) | Lead modal | "Similar to {case}" |
| Request an NDA → (security pop-up) | Lead modal, NDA version: company and work email | "NDA request" |
| Hero button, Start Project Discussion, Let's map out your next move, Book A 30-Minute Call → | Lead modal | Where on the page it was clicked |
| The contact section itself | Put the form inline here. The section already asks "Tell us what you are building", and the code already passes it a topic and message. | Whatever the visitor clicked last |

### Template pages (163 pages, one change)

| Button | Change to | Context to pass |
| --- | --- | --- |
| "Book a 30-minute call", "Book a Call", "Talk to us", "Ask your question", "Ask us how we build" | Lead modal, then offer a time | The page and the section, for example "Prior authorization automation · hero" |
| "Get my quote", "Get my fixed-price quote" (pricing cards) | Lead modal, estimate version | The page and the pricing model |
| The page's own button ("Map My Prior Auth Flow", "Hire My Vue Developer", "Audit My Store") | Lead modal | Its label as the interest. These are the strongest intent signals on the site. |
| "Chat on WhatsApp" | Keep, and pre-fill the message ("Hi, I'm interested in {page}") through the link's `?text=` | The page |

All of these come from `CtaButton` and the CTA fields in `LabsPageTemplate`, so one change covers all 163 pages.

### Hub pages (7)

| Button | Change to | Context to pass |
| --- | --- | --- |
| "Discuss your project", "Talk with our team", "Discuss your solution", "Talk to an industry expert", "Discuss your HealthTech product", "Get a fixed-price estimate", "Request a Shortlist →", "Contact Us →", "Schedule a Call →", "Book a Model Test →", "Book a call", "Discuss Your Stack" | Lead modal | The hub, for example "Hire developers" |
| "Explore {platform} →" on `/ai-platforms` (15) | Link to that platform's page | — |

### Blog and case studies

| Where | Button | Change to | Context to pass |
| --- | --- | --- | --- |
| Blog posts | "Assess My Idea", in-article booking links | Lead modal | The article |
| Blog posts and case study pages | Floating "GET A CALLBACK" | Lead modal, callback version (covered under "On every page" above) | The article or case study |
| Case study pages | "Start a Project" | Lead modal | "Similar to {case study}" |
| Blog and case study index pages | "Book a Free Discovery Call" | Lead modal, then offer a time | The index page |

### Tools

| Button | Change to | Context to pass |
| --- | --- | --- |
| "Schedule 30-Min Call" after a result (AI cost calculator, CRM ROI calculator, onboarding checklist) | Lead modal pre-filled with the result | The tool and its numbers |
| "Get a Scoped Estimate →" (AI cost calculator) | Lead modal, estimate version, pre-filled | The calculated cost |
| Onboarding checklist email box | Keep. It already saves the lead; add the tool as context. | — |

### Company and trust pages (11)

| Button | Change to | Context to pass |
| --- | --- | --- |
| "Talk with our team", "Start a conversation", "Scope a project", "Talk through your project" | Lead modal | The page |
| "Discuss your requirements", "Discuss a healthcare product", "Discuss privacy engineering", "Discuss IP and project terms" (security, HIPAA, GDPR and IP protection pages) | Lead modal, NDA version | The page's topic |
| "Book a Free Discovery Call", "Book a 30 minute call", "Talk to Our Experts", "Schedule 30-Min Call" (about, team, FAQ, resources) | Lead modal, then offer a time | The page |

### Leave as they are

- **`/contact-us` and `/get-a-proposal`:** they're already forms. Save `/get-a-proposal` leads with their own source, so the two pages can be told apart.
- **`/schedule-call`:** keep the page for direct visitors and the footer link, but show the details form before the calendar.
- **Content links:** case study cards, "Read the case study", "View all", service links, blog cards, and the "Browse all …" and FAQ section links.

---

## The lead modal

- **One component.** Any button can open it with:
  - a button ID, for example `home.products.book-demo`
  - the button label and the page
  - the interest, for example "RhinonFlow Docs"
  - a starting message
  - a version: `enquiry`, `demo`, `callback`, `nda`, `estimate` or `early-access`
- **The title reflects the context**, for example "Book a demo of RhinonFlow Docs". The visitor can see we know what they clicked.
- **Step 1, details:**
  - Name and work email are required.
  - Company or website is optional.
  - "What do you need?" and the message are pre-filled from the button and editable.
  - Phone is asked for only in the callback version.
- **The lead is saved the moment they submit**, through `/public/web-leads`, with the source and context attached. Nothing is lost if they close the modal afterwards.
- **Step 2, optional: "Pick a time now".** It uses the existing calendar from `SchedulerCore`, with their details already filled in. If no slot suits, it tells them "We'll email you within one business day". There's no second booking system.
- **Accessible:**
  - It's a real dialog: `role="dialog"`, focus trapped inside, Esc closes it, and focus returns to the button.
  - On phones it opens as a full-screen sheet.
  - The current scheduler pop-up has none of this.

## Backend changes

These are small and additive, with no new tables or columns.

- **`/public/web-leads`:**
  - Accept `cta`, `page`, `interest` and `version`.
  - Put them in the source (for example "Website · Book a demo") and in the notes.
  - When the email already exists, append the context to the notes as well as the message.
- **`/public/schedule-call`:**
  - Accept the same fields and use them in the source instead of the fixed "Scheduler".
  - Add them to the stored submission.
  - The site starts sending `message`.

The backend ignores fields it doesn't know. So the website can start sending context before or after the backend begins storing it, and either order is safe.

## Measuring it

Send four events: `cta_click` (button ID and page), `lead_modal_open`, `lead_submitted` (version) and `call_booked`. With those, the CRM and analytics can show which buttons actually produce leads, and which can be dropped.

## Rollout

1. **Phase 1:**
   - Build the modal and add the backend fields.
   - Wire up the homepage, the header and the footer.
   - That covers the biggest leak and the busiest page.
2. **Phase 2:**
   - Template pages: changing `CtaButton` in `LabsPageTemplate` covers 163 pages at once.
   - The hub pages.
   - The floating callback button.
3. **Phase 3:**
   - Make tools and calculators pass their results into the modal.
   - Wire up the company and trust pages.
   - Make `/schedule-call` details-first.
   - Give `/get-a-proposal` its own source.

## Found along the way

These are separate from the modal work.

- **Dead code:**
  - `SolutionLeadForm` posts to `/api/leads`, which doesn't exist (404). Only `SolutionPageTemplate` and `IndustryPageTemplate` use it, and no page renders either of them.
  - Also unused: `ServicePageTemplate`, `Pages/Home/*` (Hero1, Services, Process, Problem, LeadMagnet), `ElevateCTA`, `FloatingContactButton`, `Pages/Services/ServiceDetail` and `Pages/About/AboutUs`.
- **Sitemap 404s:** the sitemap lists `/about-us` and `/resources/calculators`, and both return 404 on the live site. The about page is at `/about`.
- **Contact section props:** the homepage contact section ignores the topic, message and name-field reference it's given, as described above.
- **"GET A CALLBACK" mismatch:** it opens a calendar instead of asking for a phone number.
- **Scheduler accessibility:** the scheduler pop-up isn't marked up as a dialog.

## Decisions

1. **Required fields:** name and phone are required; email is optional.
2. **Booking step:** "pick a time" is offered straight after the details form. Use 4 to 10 forms with different fields. Buttons that literally book a call ("Book a call", "Schedule 30-Min Call") keep the existing scheduler.
3. **Concept products:** the four concepts say "Get early access".
4. **Homepage contact section:** the form is inline.

## What was built

### The forms

Ten forms, all with name and phone required and email optional (the callback form has no email field):

| Form | Extra fields | Opened by | After sending |
| --- | --- | --- | --- |
| Project enquiry | Company, stage, budget, message | Most "talk to us" buttons, each page's own button ("Plan My Mobile App") | Pick a time |
| Demo | Company, role, team size | "Book a demo" on the four concepts | Pick a time |
| Early access | Company, when, how they'd use it | "Get early access" on the four concepts | — |
| Callback | Best time to call | Floating "Get a Callback" on blog posts and case studies | — |
| NDA | Legal company name, country | Security pop-up, IP protection page | Pick a time |
| Estimate | Company, budget, start date, scope | "Get my quote", pricing cards, estimator, AI cost calculator | Pick a time |
| Hiring | Company, role (pre-filled on hire pages), headcount, start | Hire-developer pages and hub | Pick a time |
| Automation | Company, tools, monthly volume | "Deploy {solution}" on the homepage | Pick a time |
| Compliance | Company, requirement (pre-set to HIPAA or GDPR on those pages) | Security, HIPAA and GDPR pages | Pick a time |
| Question | The question | "Ask your question", "Ask us how we build", FAQ links | Pick a time |

Every enquiry is saved the moment it's sent, with the button's ID, its label, the page and the topic. The CRM note reads like `Interest: AI Agents · From "Map My First Agent" on /services/ai-agents`. Bookings made through the scheduler carry the same context.

### Where

- **Homepage, header and footer (phase 1):** every button in the table above. The footer's two dead `#contact` links now open the form.
- **Template pages (phase 2):** one change to `CtaButton` covers all 163 pages. "Chat on WhatsApp" opens with the page named ("Hi Rhinon Labs, I'm interested in AI Agents.").
- **Hubs (phase 2):** all 7. The 15 "Explore {platform} →" cards on `/ai-platforms` now link to their own pages.
- **Blog and case studies (phase 2):** "Assess My Idea", "Start a Project" ("Similar to Apexis Pro"), both index pages, and booking links written into articles.
- **Company, trust and tool pages (phase 3):** see the forms table. The CRM ROI calculator's "Book a free call" passes the visitor's numbers to the scheduler. The AI cost calculator shows "Get a scoped estimate for this" under its result, with the numbers already in the form.
- **`/get-a-proposal`** saves leads as `get_a_proposal_page`, apart from `/contact-us`.

### Changed from the plan

- **Phone instead of email** (decision 1). Saving a lead without an email needs the `leads.email` column to accept empty values. That one-line schema change is written but held back for approval (see below).
- **`/schedule-call` and the scheduler stay as they are** (decision 2).
- **Careers keeps its plain contact link.** Its readers are job seekers, so their messages shouldn't arrive as sales leads.
- **The onboarding checklist is unchanged.** It already saves leads with the tool as their source.
- **The CRM edit form accepts a lead with no email.** Without this, a website lead that left only a phone number could not be edited: the form required an email and `PUT /leads/:id` rejected a blank one. Email is now required only when the lead has no phone, and the lead list shows the phone under the name when there is no email. Creating a lead by hand in the CRM still requires an email, as before.

### Tested

- **Site:** browser checks pass for all three phases (35, 69 and 34 checks), with every submission intercepted.
- **Backend:** 25 checks pass against an isolated copy of the server, run with the schema change on a throwaway local database:
  - phone-only, email-only and repeat enquiries (repeats are merged by email or by phone in any format);
  - bad input is rejected;
  - the context is stored;
  - CRM edits of a lead with no email work.

  Nothing was sent to the production API or database.

### Still to do

1. ~~**Approve the schema change.**~~ **Done on 23 Dec 2026, with approval.** The production `leads.email` column now accepts empty values. No existing lead changed.
   - **How it was applied:** a startup migration in `syncDatabase` (`rhinontech/backend/src/models/index.ts`). Changing the model alone does nothing to an existing table: `sync({ alter: { drop: false } })` only adds new columns and tables, and never alters existing ones.
   - The migration is committed. It runs only while the column still requires an email, so other databases such as beta pick it up the first time this code starts there.
2. ~~**Add analytics to the site.**~~ **Analytics restored.** rhinonlabs-v2 is the live `www.rhinonlabs.com`, but it had dropped both of the old site's trackers, so the live site reported nothing.
   - Both now load from the root layout:
     - Google Analytics: `G-HQ0812RTEQ`, the old site's property.
     - The first-party `PageviewTracker`: page views and campaign-link (`?r=`) visits for the admin Analytics module and Outreach.
   - Both report only from `rhinonlabs.com` and `www.rhinonlabs.com` (`lib/liveSite.ts`), so local dev and Vercel previews stay out of the numbers.
   - **Still to do in GA4:** to break reports down by button, register `cta_id`, `cta_label` and `form` as event-scoped custom dimensions (Admin → Custom definitions). Also check that `generate_lead` is marked as a key event.
3. **Deploy the backend before the site.** The live backend still runs the old code, which requires an email, so phone-only enquiries are rejected until the new backend is out.
