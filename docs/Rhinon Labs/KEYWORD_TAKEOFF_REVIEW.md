# Keyword Takeoff Review: checked against live data

**Date:** 28 Nov 2026
**Reviews:** `Keyword takeoff.md`, covering only its keyword interpretation and keyword-to-page map. The 90-day plan is out of scope.
**Data:** Google Ads search volume and Google US desktop top-10 SERPs, pulled through the DataForSEO API on 28 Nov 2026. Authority context comes from `docs/RHINON_LABS_AUDIT.md` (23 Nov 2026).

## Verdict

The memo's principles are correct. Its page map is not.

- **Correct:** market demand is not keyword demand. Google Ads "competition" counts advertisers, not organic difficulty. CPC signals intent, not pricing. RCM and prior-authorization software are product-buying searches. The homepage hero should not change because of keyword volume.
- **Wrong:** the memo's main construction page targets two keywords whose results are entirely construction-management software products. The real services keyword was never checked. Four more pages target small variants when larger ones exist, and two pages pull in buyers that report 3 excludes.
- **Overstated:** healthcare does have more search demand Rhinon can compete for, several times construction's. That demand is still small, every results page shows an AI Overview, and the domain has zero rankings. It works as a secondary channel. It cannot carry acquisition on its own.

Two of the memo's errors (the custom construction software page and the dedicated development team page) came from my earlier top-12 list. They are corrected here.

## Claim by claim

| # | Memo claim | Verdict | Evidence |
|---|---|---|---|
| 1 | Market demand is not keyword demand; don't change hero or niche on SEO volume | Correct | Construction proof (Apexis Pro) and outbound demand don't depend on search volume |
| 2 | Keyword Planner competition counts advertisers, not SEO difficulty; volumes are rounded and include close variants | Correct | Close variants return identical numbers: `procore integration` = `procore integrations` = 210; `ai in construction` = `ai for construction` = 2,400; `healthcare interoperability` = `interoperability in healthcare` = 880. Count each pair once. |
| 3 | CPC signals intent, not pricing power | Correct | — |
| 4 | RCM software and prior authorization software are content topics, not landing pages | Correct | Both results pages are G2, Capterra, Software Advice and vendors |
| 5 | Healthcare supports search-driven acquisition; construction is outbound | Direction right, size overstated | Healthcare has ≈1,000 US searches/mo on results pages where dev agencies compete. Construction has ≈150–350. Both are small, AI Overviews appear on 25 of 25 results pages, and the site has 0 ranking keywords and 0 editorial links |
| 6 | `ehr integration services` maps to a services buyer | Mostly correct | Results are mixed: integration vendors, dev agencies and "best EHR integration companies" listicles. The #1 result is a broken page titled "Application error: a client-side exception…", so competition is weak |
| 7 | `epic integration services` results are "almost entirely specialist service companies" | Overstated | About 5 of 9 are consultancies or agencies. The rest are a review site, a product, a university page and an explainer |
| 8 | `ai agents for construction` is informational, so downgrade it from a landing page | Intent correct, evidence wrong | Top 10: blogs, 2 YouTube videos, Reddit, a glossary, tool vendors. No Procore page appears in the US top 10. The results are weak and open, which makes it a better content opportunity than the memo suggests |
| 9 | Merge `healthcare interoperability solutions` into the EHR page | Decision right, reason wrong | The two results pages share 0 URLs, so Google does not treat them as one intent. Merge because 110/mo of mostly platform-vendor results doesn't justify a page |
| 10 | Merge construction integration and workflow automation pages | Correct, but swap the primary | `construction software integration` returns construction-management software listicles (ones.com ×3, SourceForge). `construction workflow automation` returns automation agencies (NextAutomation, MAQ Minds, Provenit), so lead with workflow automation |
| 11 | `/construction/custom-software` is the main construction commercial page | Wrong | `custom construction software` and `construction software development company` both return construction-management software roundups and vendor lists. This is the same trap as RCM software. The services keyword is `construction software development` (40/mo, CPC $37–$184), where the results are Itransition, Chetu, SPARK, tech.us and Codebranch |
| 12 | The Procore page targets `procore api integration` | Wrong keyword | That variant is 10/mo. `procore integration` is 210, `procore api` is 480 and `procore quickbooks integration` is 50 ($21–$70 CPC). Most Procore results are navigational (Procore's marketplace, support and SDK docs), so treat the page as outbound collateral |
| 13 | The SaaS page targets `saas product development company` | Wrong keyword | That variant is 70/mo. `saas development company` (320) plus `saas development services` (260) is 8× larger, and the two results pages overlap |
| 14 | `/services/dedicated-development-team` is a first-wave page | Conflicts with ICP | Results are offshore dev shops (Appinventiv, ValueCoders "Dedicated Software Development Teams in India", Bluepes), and `hire dedicated developers` (880) is the same crowd. The keyword attracts rate-shoppers, which report 3 lists as anti-ICP |
| 15 | First-wave page map | Incomplete | It ignores the six live service pages (`ai-agents`, `workflow-automation`, `mvp-development`, `internal-dashboards`, `web-development`, `mobile-app-development`) and the `ai agent development company` + `services` cluster (≈1,070/mo) |
| 16 | URL pattern `/industries/construction`, `/construction/*`, `/healthcare`, `/healthcare/*` | Inconsistent | Mixes two patterns and departs from report 3's `/industries/{vertical}/{solution}` without saying why. Pick one before launch. With zero rankings today, restructuring now costs nothing |
| 17 | Article: "FHIR Prior Authorization APIs: What HealthTech Product Teams Need Before 2027" | Timing wrong | The CMS API compliance date is 1 Jan 2027, 34 days away. Published late December, the title is stale on arrival. The regulatory keywords are small and informational (CPC under $5) |

## Corrected first-wave page map

| Memo page | Memo target | Verified target | Action |
|---|---|---|---|
| `/` | brand | Brand query | Keep. Its real SEO job is the brand search, which fails today: Google rewrites "rhinonlabs" to "Rhino Labs" |
| `/services/ai-integration` | ai integration services (590) | Same | Keep. Results are mostly "Top N AI integration companies" listicles, so getting listed in them and earning links matters more than out-writing them |
| *(missing)* `/services/ai-agents` (live) | — | ai agent development company (590) + services (480) | Keep and rewrite the existing page; 100% listicle results, same approach |
| `/services/saas-product-development` | saas product development company (70) | saas development company (320) + saas development services (260) | Retarget. Reconcile with live `/services/mvp-development`. Qualify out idea-stage founders in the copy |
| `/services/dedicated-development-team` | dedicated development team (140) | None | Keep the Embedded Engineering offer page but don't optimise it for this keyword. Its buyers come from outbound and referrals |
| `/industries/construction` | none | construction software development (40, CPC $37–$184) | The hub takes the one real construction services keyword |
| `/construction/custom-software` | custom construction software (50) + construction software development company (40) | Product-intent traps | **Cut.** Merge into the hub and move the keyword to the build-vs-buy article |
| `/construction/integrations` | construction software integration (20) | construction workflow automation (20) as primary | Keep with workflow automation as the primary. Reconcile with live `/services/workflow-automation` |
| `/construction/procore-api-integration` | procore api integration (10) | procore integration (210) | Retarget the slug to `procore-integration`. Mostly navigational traffic, so it works as outbound collateral |
| `/healthcare` | none | healthcare software development (210) + company (320) | Long-term bet; the results are agency listicles |
| `/healthcare/ehr-integration` | ehr integration services (110) | Same, plus hl7 integration services (90), healthcare integration services (50) and interoperability terms | **Top healthcare priority.** Launch it with a synthetic-data demo |
| `/healthcare/epic-integration` | epic integration services (20) | epic ehr integration (170) is how-to and news intent | **Defer** until Rhinon has its own Epic build. Use an Epic section on the EHR page until then |

## Content wave: keyword retargeting

| Memo article | Memo target | Verified target | Note |
|---|---|---|---|
| Where AI agents actually work in construction | ai agents for construction (40) | Same | Results are open: no strong owner in the top 10 |
| Connect Procore to your ERP, CRM or internal software | procore api integration (10) | procore integration (210) + procore quickbooks integration (50) | A services firm (Evertech) holds #1 for the QuickBooks term, so it is winnable |
| Build vs buy: custom construction software | custom construction software (50) | Same | The right home for this product-intent keyword: it meets evaluators before they buy |
| EHR integration architecture: HL7 v2, FHIR, SMART on FHIR | ehr integration services, smart on fhir | ehr integration (480), fhir integration (140), hl7 integration (170), fhir api (1,000) | The head terms are won by agency guides (Cleveroad, SPsoft, SPDLoad, Attract Group, Adamosoft). In healthcare, the guide does the landing page's job |
| Epic integration: from sandbox to production | epic integration services (20) | epic ehr integration (170), epic api integration (50) | Build it on Epic's public developer sandbox so every claim is first-hand |
| FHIR prior authorization APIs before 2027 | — | cms interoperability and prior authorization final rule (170), fhir prior authorization (40) | Reframe after the deadline: what payers shipped, what's still missing, what vendors must support next |

## Keyword-to-offer fit

- **Healthcare.** The results pages fit Rhinon's offer, because agencies win them with technical guides. The gap is proof: Rhinon Labs has no healthcare work of its own, and employer work is off-limits. Every page and guide needs first-hand evidence, such as working code against public FHIR sandboxes. That's why the Epic page waits until a real build exists.
- **Construction.** Rhinon has real proof (Apexis Pro) but services searches barely exist. The few that do are product, robotics or navigational. Pages here are sales collateral, which is consistent with construction being outbound-first.
- **Horizontal.** This is where the search volume is, and also where anti-ICP buyers come from. `dedicated development team` and `hire dedicated developers` attract offshore rate-shoppers. `saas development company` results skew toward founders building from scratch. The AI agent and AI integration results are listicles. The pages are needed for credibility, but their copy must qualify buyers. Treating them as neutral "high-intent" pages misses this.
- **Homepage and niche.** Agree with the memo: don't change either based on keyword data.

## Appendix A: volumes and checked intent

US, English, Google Ads data via DataForSEO, 28 Nov 2026. Volumes are Google's rounded monthly averages. "No data" means below Google's reporting threshold, not zero.

### Healthcare

| Keyword | Vol/mo | CPC | Results page intent |
|---|---:|---|---|
| revenue cycle management software | 4,400 | $16–$47 | Product directories (trap) |
| epic integration | 1,600 | $7–$26 | Navigational: epic.com, userweb.epic.com, news |
| fhir api | 1,000 | $6–$18 | Not checked; likely developer docs |
| smart on fhir | 1,000 | $8–$22 | Not checked; spec and developer research |
| healthcare interoperability | 880 | $5–$16 | Not checked |
| ehr integration | 480 | $13–$35 | Agency guides |
| healthcare software development company | 320 | $18–$85 | Agency "top 10" listicles |
| prior authorization software | 210 | $27–$102 | Product directories (trap) |
| healthcare software development | 210 | $16–$79 | Not checked |
| epic ehr integration | 170 | $11–$48 | News + agency how-tos |
| hl7 integration | 170 | $10–$27 | Not checked |
| cms interoperability and prior authorization final rule | 170 | $1–$5 | Not checked; CPC suggests informational |
| fhir integration | 140 | $9–$31 | Agency guides + one services page |
| ehr integration services | 110 | $21–$74 | Mixed; weak #1 |
| healthcare interoperability solutions | 110 | $15–$42 | Platform vendors + explainers |
| hl7 integration services | 90 | $13–$43 | Mixed: agency guides, products |
| cms prior authorization rule | 70 | $1–$4 | Not checked |
| healthcare integration services | 50 | $14–$55 | Not checked |
| epic api integration | 50 | $12–$26 | Not checked |
| fhir prior authorization | 40 | $4–$15 | Not checked |
| epic fhir integration | 30 | $11–$72 | Not checked |
| epic integration services | 20 | $16–$55 | Consultancies + reviews + explainers |
| healthtech software development | 20 | $22–$100 | Not checked |
| da vinci prior authorization, healthcare api integration | 10 | — | — |
| fhir development services | no data | — | — |

### Construction

| Keyword | Vol/mo | CPC | Results page intent |
|---|---:|---|---|
| construction software | 5,400 | $16–$57 | Not checked; product category |
| ai in construction | 2,400 | $7–$28 | Not checked; informational |
| construction automation | 1,000 | $4–$19 | Robotics (automate.org, Frost, AZoRobotics): wrong industry |
| construction ai software | 720 | $15–$59 | Not checked |
| procore api | 480 | $9–$59 | Not checked; likely Procore developer docs |
| construction erp | 390 | $20–$69 | Not checked; product category |
| procore integration | 210 | $3–$33 | Navigational: Procore marketplace and support, vendor setup docs |
| ai construction software | 170 | $11–$53 | Not checked |
| custom construction software | 50 | — | Product roundups (trap) |
| procore quickbooks integration | 50 | $21–$70 | Mixed; a services firm ranks #1 |
| construction software development company | 40 | — | Vendor and product lists (trap) |
| construction software development | 40 | $37–$184 | Dev agencies: the real services keyword |
| ai agents for construction | 40 | $8–$39 | Informational, open |
| construction technology consulting | 30 | $6–$34 | Mixed: local pack, jobs, building-diagnostics firms |
| construction workflow automation | 20 | — | Articles + automation agencies |
| construction software integration | 20 | $8–$20 | Construction-management software listicles |
| procore api integration | 10 | $3–$17 | Developer docs + one consultant |
| procore sage integration, construction app development, construction automation software | 10 | — | — |
| procore integration services, procore erp integration, construction document automation, rfi automation software, construction erp integration, construction process automation, custom software for contractors | no data | — | — |

### Horizontal

| Keyword | Vol/mo | CPC | Results page intent |
|---|---:|---|---|
| ai development company | 2,400 | $13–$45 | Not checked |
| custom software development company | 2,400 | $19–$85 | Not checked |
| ai development services | 1,600 | $20–$40 | Not checked |
| ai consulting services | 1,600 | $18–$51 | Not checked |
| hire dedicated developers | 880 | $20–$120 | Offshore dev shops |
| staff augmentation services | 720 | $10–$59 | Not checked |
| ai agent development company | 590 | $13–$45 | 100% listicles + ads |
| ai integration services | 590 | $13–$28 | Agencies + G2 + listicles |
| ai agent development services | 480 | $14–$58 | Not checked |
| software development outsourcing | 480 | $21–$122 | Not checked |
| saas development company | 320 | $16–$91 | Listicles + agencies |
| saas development services | 260 | $12–$27 | Not checked |
| dedicated software development team | 210 | $22–$130 | Not checked |
| product engineering services | 210 | $5–$38 | Not checked |
| dedicated development team | 140 | $14–$84 | Offshore dev shops |
| software integration services | 140 | — | Not checked |
| rag development services | 90 | $9–$35 | Not checked |
| saas product development company | 70 | $16–$32 | Listicles; overlaps `saas development company` |
| llm integration services, software team augmentation | 20 | — | — |
| embedded engineering team | no data | — | — |

## Appendix B: results-page overlap

Shared URLs in the top 10 for each pair:

| Pair | Shared URLs |
|---|---:|
| saas development company / saas product development company | 2 |
| custom construction software / construction software development | 0 |
| custom construction software / construction software development company | 0 |
| ehr integration services / healthcare interoperability solutions | 0 |
| ehr integration services / epic integration services | 0 |
| ehr integration services / hl7 integration services | 0 |
| construction software integration / construction workflow automation | 0 |
| procore api integration / procore integration | 0 |
| ai integration services / ai agent development company | 0 |
| dedicated development team / hire dedicated developers | 0 |
| epic integration / epic integration services | 0 |

At these volumes Google's results are fragmented, so zero overlap is weak evidence on its own. The merge decisions above rest on volume and offer fit. Overlap only shows where the memo's claim that intents "overlap heavily" is unsupported.

## Method and limits

- **Volumes:** Google Ads search volume (DataForSEO `keywords_data/google_ads/search_volume/live`), US, English. These are Google's rounded buckets, so 40 versus 50 is noise.
- **Results pages:** DataForSEO `serp/google/organic/live/regular`, Google US desktop, one snapshot on 28 Nov 2026, top 10 organic results, with domains read from breadcrumbs. Rankings change; recheck before building.
- **No keyword difficulty scores:** DataForSEO Labs endpoints are blocked on this trial account until it is verified.
- **Authority:** `docs/RHINON_LABS_AUDIT.md` (23 Nov 2026) found 0 ranking keywords in the US or India top 100, 31 referring domains that are all spam (spam score 63/100), and 0 editorial links. Its own estimate is 6–12 months to steady organic lead flow.
- **Search-channel estimate (assumption, not measured):** if Rhinon reached the top 5 on the healthcare terms above, assume 3–20% click-through (AI Overviews on every page) and 0.5–3% inquiry conversion. That gives roughly 0.5–2.5 inquiries a month at maturity: enough to justify the content, not enough to replace outbound.
- **Cost:** about $0.23 of the trial account's $1.00.
