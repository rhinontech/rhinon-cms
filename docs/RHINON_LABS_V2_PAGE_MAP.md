# Rhinon Labs v2: page map

_Generated 2026-12-12 from `Rhinon_Labs_Final_Keyword_Map_All_Pages.xlsx` (187 pages), `rhinonlabs-v2/data/navData.ts`, the coded routes in `rhinonlabs-v2/app/`, and what is published in the prod CMS (`api.rhinontech.in/content/*`)._

## Source-tree implementation

The workbook defines 187 URLs. The backend seed contains 163 CMS pages and the v2 app implements the other 24 pages. The keyword manifest and static page content use the workbook’s title, H1, H2, H3 and body placements.

V2 uses the sheet URLs as canonical. Previously used root aliases for CMS pages redirect after resolving a published page. `/about`, `/schedule-call` and `/build` also redirect to the corresponding workbook URLs. Services and Industries use their own detail templates. Solutions, Healthcare, AI Platforms, Technologies, Hire Developers and Regional pages share the solution template. AI/ML pages use the service or solution template according to their menu.

Run `npm run db:seed:labs-pages` from `rhinontech/backend` after provisioning the content tables. Prefix it with `LABS_DRY_RUN=1` to preview. New records default to published. The seed preserves edited rows and retains existing publication status, so existing drafts and live copy should be reviewed in the CMS. The source-tree implementation is independent of the production publishing snapshot below.

## Original production snapshot

## Why it feels confusing

The same 187 pages are grouped four different ways:

| Source | How it groups pages | Example: "AI Voice Agent" |
|---|---|---|
| Keyword sheet, **Section** column | 13 SEO sections (Services, Solutions, AI / ML, Healthcare, ...) | Section "AI / ML" |
| Keyword sheet, **URL** column | URL folders: `/services/`, `/solutions/`, `/industries/`, `/healthcare/`, `/ai-platforms/`, `/hire-developers/`, or the root | `/ai-voice-agent` |
| v2 header menu (`navData.ts`) | 4 menus with 3 columns each | AI Solutions → Business Automation |
| v2 CMS (admin editor) | 5 page types: service (`services`), solution (`solutions` / `healthcare` / `ai-ml`), industry | would need to be a solution, category `ai-ml` |

This file uses **one** scheme, the v2 menu, because that is what visitors see. Every page sits in one menu and one column. The sheet section is kept next to each page so you can still trace it back.

## Status at a glance

| Status | Pages | Meaning |
|---|---|---|
| ✅ Built | 15 | Hard-coded page in `rhinonlabs-v2/app/` |
| ✅ Live (CMS) | 6 | Published in the CMS and served by a `[slug]` route |
| 🟡 In nav plan, no page | 59 | Listed in `navData.ts` but not published, so its URL returns 404 |
| ⬜ Not started | 107 | Only exists in the keyword sheet |
| **Total** | **187** | |

| Menu | Pages | ✅ | 🟡 | ⬜ |
|---|---|---|---|---|
| Hubs | 6 | 4 | 1 | 1 |
| Services | 48 | 2 | 27 | 19 |
| AI Solutions | 31 | 2 | 14 | 15 |
| Industries | 37 | 2 | 14 | 21 |
| AI Platforms | 20 | 0 | 0 | 20 |
| Technologies | 4 | 0 | 1 | 3 |
| Hire Developers | 23 | 0 | 0 | 23 |
| Company | 17 | 11 | 2 | 4 |
| Regional | 1 | 0 | 0 | 1 |

## Decisions to make first

1. **One URL format.** The sheet uses folders (`/services/mvp-development`). The v2 menu links to the root (`/mvp-development`). The v2 sitemap uses folders for services and solutions. Right now v2 serves **both** URLs for the same page and sets no canonical tag, so Google sees duplicate pages. Pick one format and redirect the other.
2. **The "AI Solutions" menu has no place for product-type pages.** CRM Software Development and SaaS App Development are already live as solutions, alongside 4 more planned (Startup, Enterprise, On-Demand, Architecture as a Service). None of them is an AI solution. Until a column is added to `navData.ts`, they appear under a "MORE" column. Either add a "Product types" column or move these 6 pages under Services → Product Engineering.
3. **Healthcare is split across two menus.** Pages about building software for healthcare go under Industries → Healthcare. AI products (AI Scribe, Prior Auth, RCM, Healthcare AI, Healthcare Data Analytics) go under AI Solutions → Healthcare & Regulated. In the code, `/healthcare/[slug]` only renders *solution* pages, so the industry-style healthcare pages need the industry template, or the route needs changing.
4. **The backend cannot store AI service pages yet.** v2 asks for `services` with category `ai-ml` (for root URLs such as `/ai-chatbot-development`), but the backend `ServicePage` model has no `ai-ml` category. On prod, `GET /content/services?category=ai-ml` returns an error.
5. **The dropdowns only show published pages.** The Services, AI Solutions and Industries dropdowns are built from the CMS. The lists in `navData.ts` only set the column order. Today the live Services menu shows 2 links, not 27.

## Links in v2 that lead nowhere

The Company menu and the promo cards are hard-coded, so these links show today and return 404:

`/build`, `/discovery-workshop`, `/ai-cost-calculator`, `/faqs`, `/hire-developers`, `/ai-platforms`, `/technologies`

## v2 pages that are not in the sheet

| URL | Note |
|---|---|
| `/schedule-call` | Same as "Book a Discovery Call" (sheet wants `/book-a-discovery-call`) |
| `/about` | Sheet wants `/about-us` |
| `/healthcare` | Healthcare hub; the sheet has no hub row for it |
| `/privacy-terms` | Legal page |
| `/unsubscribe` | Utility, noindex |
| `/tools/crm-roi-calculator` | Tool page from the SEO lead-gen plan |
| `/tools/employee-onboarding-checklist` | Tool page from the SEO lead-gen plan |
| /blogs, /blogs/[slug], /blogs/category/[slug] | The sheet leaves blogs out on purpose |
| /case-studies, /case-studies/[slug] | The sheet leaves case studies out on purpose |
| `/build` | Linked from the menu but has no route (see above) |

## Full map

Key: ✅ built or live · 🟡 in nav plan, no page · ⬜ not started. **Sheet URL** is the URL the keyword sheet targets. **v2 URL** is where v2 serves the page today, or the URL the menu links to.

### Hubs (6)

**Top-level hubs** (6)

| # | Page | Status | Sheet URL | v2 URL | Sheet section |
|---|---|---|---|---|---|
| 1 | Homepage | ✅ Built | `/` | `/` | Core & Hub Pages |
| 2 | Services Hub | ✅ Built | `/services` | `/services` | Core & Hub Pages |
| 3 | Solutions Hub | ✅ Built | `/solutions` | `/solutions` | Core & Hub Pages |
| 4 | Industries Hub | ✅ Built | `/industries` | `/industries` | Core & Hub Pages |
| 5 | AI Platforms Hub | 🟡 In nav plan, no page | `/ai-platforms` | `/ai-platforms` | Core & Hub Pages |
| 6 | Hire Developers Hub | ⬜ Not started | `/hire-developers` |  | Core & Hub Pages |

### Services (48)

**Category landing pages** (5)

| # | Page | Status | Sheet URL | v2 URL | Sheet section |
|---|---|---|---|---|---|
| 7 | Product Development (Category) | ✅ Live (CMS) | `/services/product-development` | `/services/product-development` | Service Categories |
| 8 | AI and Automation (Category) | ✅ Live (CMS) | `/services/ai-automation` | `/services/ai-automation` | Service Categories |
| 9 | Automation and Integration (Category) | ⬜ Not started | `/services/automation-integration` |  | Service Categories |
| 10 | Internal Systems (Category) | ⬜ Not started | `/services/internal-systems` |  | Service Categories |
| 11 | Web and Mobile (Category) | ⬜ Not started | `/services/web-mobile` |  | Service Categories |

**Product Engineering** (18)

| # | Page | Status | Sheet URL | v2 URL | Sheet section |
|---|---|---|---|---|---|
| 12 | MVP Development | 🟡 In nav plan, no page | `/services/mvp-development` | `/mvp-development` ⚠️ | Services |
| 16 | Mobile App Development | 🟡 In nav plan, no page | `/services/mobile-app-development` | `/mobile-app-development` ⚠️ | Services |
| 18 | UI/UX Design | 🟡 In nav plan, no page | `/services/ui-ux-design` | `/ui-ux-design` ⚠️ | Services |
| 20 | Web Application Development | 🟡 In nav plan, no page | `/services/web-application-development` | `/web-application-development` ⚠️ | Services |
| 21 | Android Application Development | 🟡 In nav plan, no page | `/services/android-application-development` | `/android-application-development` ⚠️ | Services |
| 22 | iPhone Application Development | 🟡 In nav plan, no page | `/services/iphone-application-development` | `/iphone-application-development` ⚠️ | Services |
| 23 | Flutter Application Development | 🟡 In nav plan, no page | `/services/flutter-application-development` | `/flutter-application-development` ⚠️ | Services |
| 28 | Discovery Workshop | 🟡 In nav plan, no page | `/services/discovery-workshop` | `/discovery-workshop` ⚠️ | Services |
| 37 | Custom Software Development | 🟡 In nav plan, no page | `/services/custom-software-development` | `/custom-software-development` ⚠️ | Services |
| 17 | Web Development | ⬜ Not started | `/services/web-development` |  | Services |
| 19 | Website Design and Development | ⬜ Not started | `/services/website-design-and-development` |  | Services |
| 25 | Shopify App Development | ⬜ Not started | `/services/shopify-app-development` |  | Services |
| 31 | Native Application Development | ⬜ Not started | `/services/native-application-development` |  | Services |
| 33 | Blockchain Development Company | ⬜ Not started | `/services/blockchain-development-company` |  | Services |
| 34 | AR/VR App Development | ⬜ Not started | `/services/ar-vr-app-development` |  | Services |
| 35 | OTT App Development | ⬜ Not started | `/services/ott-app-development` |  | Services |
| 36 | IoT Development Services | ⬜ Not started | `/services/iot-development-services` |  | Services |
| 38 | Product Discovery and Prototyping | ⬜ Not started | `/services/product-discovery-prototyping` |  | Services |

**AI Development** (14)

| # | Page | Status | Sheet URL | v2 URL | Sheet section |
|---|---|---|---|---|---|
| 13 | AI Agents | 🟡 In nav plan, no page | `/services/ai-agents` | `/ai-agents` ⚠️ | Services |
| 39 | AI Integration Services | 🟡 In nav plan, no page | `/services/ai-integration` | `/ai-integration` ⚠️ | Services |
| 106 | AI Chatbot Development | 🟡 In nav plan, no page | `/ai-chatbot-development` | `/ai-chatbot-development` | AI / ML |
| 107 | AI Consulting Services | 🟡 In nav plan, no page | `/ai-consulting-services` | `/ai-consulting-services` | AI / ML |
| 109 | Generative AI Development | 🟡 In nav plan, no page | `/generative-ai-development` | `/generative-ai-development` | AI / ML |
| 110 | Enterprise RAG Development | 🟡 In nav plan, no page | `/enterprise-rag-development` | `/enterprise-rag-development` | AI / ML |
| 111 | LLM Development Company | 🟡 In nav plan, no page | `/llm-development-company` | `/llm-development-company` | AI / ML |
| 113 | Private AI Deployment | 🟡 In nav plan, no page | `/private-ai-deployment` | `/private-ai-deployment` | AI / ML |
| 114 | Machine Learning Development | 🟡 In nav plan, no page | `/machine-learning-development` | `/machine-learning-development` | AI / ML |
| 121 | Computer Vision Software Development | 🟡 In nav plan, no page | `/computer-vision-software-development` | `/computer-vision-software-development` | AI / ML |
| 115 | Artificial Intelligence Development | ⬜ Not started | `/artificial-intelligence-development` |  | AI / ML |
| 117 | Vibe Code Cleanup Services | ⬜ Not started | `/vibe-code-cleanup-services` |  | AI / ML |
| 120 | AI Transformation | ⬜ Not started | `/ai-transformation` |  | AI / ML |
| 122 | Legacy AI Modernization | ⬜ Not started | `/legacy-ai-modernization` |  | AI / ML |

**AI, Internal Systems & Support** (11)

| # | Page | Status | Sheet URL | v2 URL | Sheet section |
|---|---|---|---|---|---|
| 15 | Internal Dashboards | 🟡 In nav plan, no page | `/services/internal-dashboards` | `/internal-dashboards` ⚠️ | Services |
| 24 | Cloud Application Development | 🟡 In nav plan, no page | `/services/cloud-application-development` | `/cloud-application-development` ⚠️ | Services |
| 30 | QA Services | 🟡 In nav plan, no page | `/services/qa-services` | `/qa-services` ⚠️ | Services |
| 32 | DevOps Consulting Services | 🟡 In nav plan, no page | `/services/devops-consulting-services` | `/devops-consulting-services` ⚠️ | Services |
| 40 | API and Systems Integration | 🟡 In nav plan, no page | `/services/api-integration` | `/api-integration` ⚠️ | Services |
| 41 | Internal Tools Development | 🟡 In nav plan, no page | `/services/internal-tools-development` | `/internal-tools-development` ⚠️ | Services |
| 42 | Client Portal Development | 🟡 In nav plan, no page | `/services/client-portal-development` | `/client-portal-development` ⚠️ | Services |
| 43 | Admin Panel Development | 🟡 In nav plan, no page | `/services/admin-panel-development` | `/admin-panel-development` ⚠️ | Services |
| 14 | Workflow Automation | ⬜ Not started | `/services/workflow-automation` |  | Services |
| 26 | App Maintenance | ⬜ Not started | `/services/app-maintenance` |  | Services |
| 27 | Business Process Automation | ⬜ Not started | `/services/business-process-automation` |  | Services |

### AI Solutions (31)

**Business Automation** (12)

| # | Page | Status | Sheet URL | v2 URL | Sheet section |
|---|---|---|---|---|---|
| 52 | Operations Automation | 🟡 In nav plan, no page | `/solutions/operations-automation` | `/operations-automation` ⚠️ | Solutions |
| 55 | Document Intelligence | 🟡 In nav plan, no page | `/solutions/document-intelligence` | `/document-intelligence` ⚠️ | Solutions |
| 56 | AI Knowledge Assistant | 🟡 In nav plan, no page | `/solutions/ai-knowledge-assistant` | `/ai-knowledge-assistant` ⚠️ | Solutions |
| 108 | AI Voice Agent | 🟡 In nav plan, no page | `/ai-voice-agent` | `/ai-voice-agent` | AI / ML |
| 112 | Intelligent Document Processing | 🟡 In nav plan, no page | `/intelligent-document-processing` | `/intelligent-document-processing` | AI / ML |
| 29 | Ecommerce Customer Service Automation | ⬜ Not started | `/services/ecommerce-customer-service-automation` |  | Services |
| 58 | AI Email Assistant | ⬜ Not started | `/solutions/ai-email-assistant` |  | Solutions |
| 59 | Client Portal | ⬜ Not started | `/solutions/client-portal` |  | Solutions |
| 60 | Business KPI Dashboard | ⬜ Not started | `/solutions/business-kpi-dashboard` |  | Solutions |
| 61 | Field Operations App | ⬜ Not started | `/solutions/field-operations-app` |  | Solutions |
| 62 | Booking and Intake System | ⬜ Not started | `/solutions/booking-intake-system` |  | Solutions |
| 63 | CRM and Tool Integration | ⬜ Not started | `/solutions/crm-tool-integration` |  | Solutions |

**Product types (NEW column needed)** (6)

| # | Page | Status | Sheet URL | v2 URL | Sheet section |
|---|---|---|---|---|---|
| 44 | CRM Software Development | ✅ Live (CMS) | `/solutions/crm-software-development` | `/solutions/crm-software-development` | Solutions |
| 45 | SaaS App Development | ✅ Live (CMS) | `/solutions/saas-app-development` | `/solutions/saas-app-development` | Solutions |
| 46 | Startup App Development | ⬜ Not started | `/solutions/startup-app-development` |  | Solutions |
| 47 | Enterprise Software Development | ⬜ Not started | `/solutions/enterprise-software-development` |  | Solutions |
| 48 | On-Demand App Development | ⬜ Not started | `/solutions/on-demand-app-development` |  | Solutions |
| 49 | Architecture as a Service | ⬜ Not started | `/solutions/architecture-as-a-service` |  | Solutions |

**HR & Operations** (7)

| # | Page | Status | Sheet URL | v2 URL | Sheet section |
|---|---|---|---|---|---|
| 50 | Sales Automation | 🟡 In nav plan, no page | `/solutions/sales-automation` | `/sales-automation` ⚠️ | Solutions |
| 51 | Customer Support Automation | 🟡 In nav plan, no page | `/solutions/customer-support-automation` | `/customer-support-automation` ⚠️ | Solutions |
| 53 | Finance and Invoice Automation | 🟡 In nav plan, no page | `/solutions/finance-invoice-automation` | `/finance-invoice-automation` ⚠️ | Solutions |
| 116 | AI Recruitment Automation | 🟡 In nav plan, no page | `/ai-recruitment-automation` | `/ai-recruitment-automation` | AI / ML |
| 118 | AI Interview Automation | 🟡 In nav plan, no page | `/ai-interview-automation` | `/ai-interview-automation` | AI / ML |
| 54 | Employee Onboarding Automation | ⬜ Not started | `/solutions/employee-onboarding-automation` |  | Solutions |
| 57 | Lead Qualification Agent | ⬜ Not started | `/solutions/lead-qualification-agent` |  | Solutions |

**Healthcare & Regulated** (6)

| # | Page | Status | Sheet URL | v2 URL | Sheet section |
|---|---|---|---|---|---|
| 93 | Healthcare AI Solutions | 🟡 In nav plan, no page | `/healthcare/healthcare-ai-solutions` | `/healthcare-ai-solutions` ⚠️ | Healthcare |
| 103 | AI Scribe Clinical Documentation | 🟡 In nav plan, no page | `/healthcare/ai-scribe-clinical-documentation` | `/ai-scribe-clinical-documentation` ⚠️ | Healthcare |
| 105 | Prior Authorization Automation | 🟡 In nav plan, no page | `/healthcare/prior-authorization-automation` | `/prior-authorization-automation` ⚠️ | Healthcare |
| 119 | AI Regulatory Document Generation | 🟡 In nav plan, no page | `/ai-regulatory-document-generation` | `/ai-regulatory-document-generation` | AI / ML |
| 94 | Healthcare Data Analytics | ⬜ Not started | `/healthcare/healthcare-data-analytics` |  | Healthcare |
| 104 | AI Revenue Cycle Management | ⬜ Not started | `/healthcare/ai-revenue-cycle-management` |  | Healthcare |

### Industries (37)

**Commerce & Operations** (13)

| # | Page | Status | Sheet URL | v2 URL | Sheet section |
|---|---|---|---|---|---|
| 64 | Retail and Ecommerce App Development | ✅ Live (CMS) | `/industries/retail-ecommerce-app-development` | `/industries/retail-ecommerce-app-development` | Industries |
| 65 | Marketplace App Development | ✅ Live (CMS) | `/industries/marketplace-app-development` | `/industries/marketplace-app-development` | Industries |
| 66 | Logistics Software Development | 🟡 In nav plan, no page | `/industries/logistics-software-development` | `/logistics-software-development` ⚠️ | Industries |
| 70 | Real Estate App Development | 🟡 In nav plan, no page | `/industries/real-estate-app-development` | `/real-estate-app-development` ⚠️ | Industries |
| 74 | Manufacturing Software Development | 🟡 In nav plan, no page | `/industries/manufacturing-software-development` | `/manufacturing-software-development` ⚠️ | Industries |
| 77 | Construction Software Development | 🟡 In nav plan, no page | `/industries/construction-software-development` | `/construction-software-development` ⚠️ | Industries |
| 72 | Food Delivery App Development | ⬜ Not started | `/industries/food-delivery-app-development` |  | Industries |
| 76 | Agriculture Software Development | ⬜ Not started | `/industries/agriculture-software-development` |  | Industries |
| 80 | EV Charging App Development | ⬜ Not started | `/industries/ev-charging-app-development` |  | Industries |
| 82 | Restaurant Management Software Development | ⬜ Not started | `/industries/restaurant-management-software-development` |  | Industries |
| 85 | Startups and SaaS | ⬜ Not started | `/industries/startups-saas` |  | Industries |
| 86 | Interior Design and Fit-Out | ⬜ Not started | `/industries/interior-design-fitout` |  | Industries |
| 87 | Professional Services | ⬜ Not started | `/industries/professional-services` |  | Industries |

**Finance & Consumer** (12)

| # | Page | Status | Sheet URL | v2 URL | Sheet section |
|---|---|---|---|---|---|
| 67 | Fintech Software Development | 🟡 In nav plan, no page | `/industries/fintech-software-development` | `/fintech-software-development` ⚠️ | Industries |
| 68 | Banking Software Development | 🟡 In nav plan, no page | `/industries/banking-software-development` | `/banking-software-development` ⚠️ | Industries |
| 69 | Insurance Software Development | 🟡 In nav plan, no page | `/industries/insurance-software-development` | `/insurance-software-development` ⚠️ | Industries |
| 71 | eLearning App Development | 🟡 In nav plan, no page | `/industries/elearning-app-development` | `/elearning-app-development` ⚠️ | Industries |
| 73 | Fitness App Development | 🟡 In nav plan, no page | `/industries/fitness-app-development` | `/fitness-app-development` ⚠️ | Industries |
| 75 | TravelTech App Development | ⬜ Not started | `/industries/traveltech-app-development` |  | Industries |
| 78 | Entertainment App Development | ⬜ Not started | `/industries/entertainment-app-development` |  | Industries |
| 79 | Esports App Development | ⬜ Not started | `/industries/esport-app-development` |  | Industries |
| 81 | News and Magazine App Development | ⬜ Not started | `/industries/news-magazine-app-development` |  | Industries |
| 83 | Social Media App Development | ⬜ Not started | `/industries/social-media-app-development` |  | Industries |
| 84 | Wearable App Development | ⬜ Not started | `/industries/wearable-app-development` |  | Industries |
| 88 | Pet Care and Pet Tech | ⬜ Not started | `/industries/pet-tech` |  | Industries |

**Healthcare** (12)

| # | Page | Status | Sheet URL | v2 URL | Sheet section |
|---|---|---|---|---|---|
| 89 | Healthcare Software Development | 🟡 In nav plan, no page | `/healthcare/healthcare-software-development` | `/healthcare-software-development` ⚠️ | Healthcare |
| 90 | Healthcare App Development | 🟡 In nav plan, no page | `/healthcare/healthcare-app-development` | `/healthcare-app-development` ⚠️ | Healthcare |
| 95 | Telemedicine App Development | 🟡 In nav plan, no page | `/healthcare/telemedicine-app-development` | `/telemedicine-app-development` ⚠️ | Healthcare |
| 99 | EMR and EHR Software Development | 🟡 In nav plan, no page | `/healthcare/emr-and-ehr-software-development` | `/emr-and-ehr-software-development` ⚠️ | Healthcare |
| 102 | Medical Device Software Development | 🟡 In nav plan, no page | `/healthcare/medical-device-software-development` | `/medical-device-software-development` ⚠️ | Healthcare |
| 91 | Healthcare Software Developers | ⬜ Not started | `/healthcare/healthcare-software-developers` |  | Healthcare |
| 92 | HealthTech App Development | ⬜ Not started | `/healthcare/healthtech-app-development` |  | Healthcare |
| 96 | Doctor Appointment App Development | ⬜ Not started | `/healthcare/doctor-appointment-app-development` |  | Healthcare |
| 97 | Online Pharmacy App Development | ⬜ Not started | `/healthcare/online-pharmacy-app-development` |  | Healthcare |
| 98 | Mental Health App Development | ⬜ Not started | `/healthcare/mental-health-app-development` |  | Healthcare |
| 100 | Health Insurance Software Development | ⬜ Not started | `/healthcare/health-insurance-software-development` |  | Healthcare |
| 101 | HL7 FHIR Integration Services | ⬜ Not started | `/healthcare/hl7-fhir-integration-services` |  | Healthcare |

### AI Platforms (20)

**AI models** (8)

| # | Page | Status | Sheet URL | v2 URL | Sheet section |
|---|---|---|---|---|---|
| 123 | Anthropic Claude Integration | ⬜ Not started | `/ai-platforms/anthropic-claude-integration-services` |  | AI Platforms |
| 124 | OpenAI Consulting | ⬜ Not started | `/ai-platforms/openai-consulting-services` |  | AI Platforms |
| 125 | Google Gemini Integration | ⬜ Not started | `/ai-platforms/google-gemini-integration-services` |  | AI Platforms |
| 132 | Amazon Bedrock Development | ⬜ Not started | `/ai-platforms/amazon-bedrock-development-services` |  | AI Platforms |
| 133 | Azure OpenAI Integration | ⬜ Not started | `/ai-platforms/azure-openai-integration-services` |  | AI Platforms |
| 137 | DeepSeek Integration | ⬜ Not started | `/ai-platforms/deepseek-integration-services` |  | AI Platforms |
| 138 | Hugging Face Development | ⬜ Not started | `/ai-platforms/hugging-face-development-services` |  | AI Platforms |
| 141 | Open-Source LLM Development | ⬜ Not started | `/ai-platforms/open-source-llm-development-services` |  | AI Platforms |

**Frameworks & agents** (5)

| # | Page | Status | Sheet URL | v2 URL | Sheet section |
|---|---|---|---|---|---|
| 126 | LangChain Development | ⬜ Not started | `/ai-platforms/langchain-development-services` |  | AI Platforms |
| 127 | LangGraph Development | ⬜ Not started | `/ai-platforms/langgraph-development-services` |  | AI Platforms |
| 128 | CrewAI Development | ⬜ Not started | `/ai-platforms/crewai-development-services` |  | AI Platforms |
| 129 | MCP Server Development | ⬜ Not started | `/ai-platforms/mcp-server-development-services` |  | AI Platforms |
| 139 | LlamaIndex Development | ⬜ Not started | `/ai-platforms/llamaindex-development-services` |  | AI Platforms |

**Data & infrastructure** (7)

| # | Page | Status | Sheet URL | v2 URL | Sheet section |
|---|---|---|---|---|---|
| 130 | Vector Database Services | ⬜ Not started | `/ai-platforms/vector-database-services` |  | AI Platforms |
| 131 | Workflow Automation Platform | ⬜ Not started | `/ai-platforms/workflow-automation-platform` |  | AI Platforms |
| 134 | Data Integration Services | ⬜ Not started | `/ai-platforms/data-integration-services` |  | AI Platforms |
| 135 | Databricks Consulting | ⬜ Not started | `/ai-platforms/databricks-consulting-services` |  | AI Platforms |
| 136 | Snowflake Consulting | ⬜ Not started | `/ai-platforms/snowflake-consulting-services` |  | AI Platforms |
| 140 | LLMOps Services | ⬜ Not started | `/ai-platforms/llmops-services` |  | AI Platforms |
| 142 | Supabase Development | ⬜ Not started | `/ai-platforms/supabase-development-services` |  | AI Platforms |

### Technologies (4)

**Technologies** (4)

| # | Page | Status | Sheet URL | v2 URL | Sheet section |
|---|---|---|---|---|---|
| 143 | Technologies Hub | 🟡 In nav plan, no page | `/technologies` | `/technologies` | Technologies |
| 144 | AI Models and Platforms | ⬜ Not started | `/technologies/ai-models-platforms` |  | Technologies |
| 145 | Automation Platforms | ⬜ Not started | `/technologies/automation-platforms` |  | Technologies |
| 146 | Integrations | ⬜ Not started | `/technologies/integrations` |  | Technologies |

### Hire Developers (23)

**Teams & AI** (2)

| # | Page | Status | Sheet URL | v2 URL | Sheet section |
|---|---|---|---|---|---|
| 164 | AI Developers | ⬜ Not started | `/hire-developers/ai-developers` |  | Hire Developers |
| 171 | Hire Software Development Team | ⬜ Not started | `/hire-software-development-team` |  | Hire Developers |

**Backend** (11)

| # | Page | Status | Sheet URL | v2 URL | Sheet section |
|---|---|---|---|---|---|
| 165 | Python Developers | ⬜ Not started | `/hire-developers/python-developers` |  | Hire Developers |
| 166 | Node.js Developers | ⬜ Not started | `/hire-developers/nodejs-developers` |  | Hire Developers |
| 173 | Backend Developers | ⬜ Not started | `/hire-developers/backend-developers` |  | Hire Developers |
| 175 | Django Developers | ⬜ Not started | `/hire-developers/django-developers` |  | Hire Developers |
| 176 | .NET Developers | ⬜ Not started | `/hire-developers/dotnet-developers` |  | Hire Developers |
| 177 | Golang Developers | ⬜ Not started | `/hire-developers/golang-developers` |  | Hire Developers |
| 178 | Java Developers | ⬜ Not started | `/hire-developers/java-developers` |  | Hire Developers |
| 180 | Kotlin Developers | ⬜ Not started | `/hire-developers/kotlin-developers` |  | Hire Developers |
| 181 | Laravel Developers | ⬜ Not started | `/hire-developers/laravel-developers` |  | Hire Developers |
| 182 | Ruby on Rails Developers | ⬜ Not started | `/hire-developers/ruby-on-rails-developers` |  | Hire Developers |
| 183 | Rust Developers | ⬜ Not started | `/hire-developers/rust-developers` |  | Hire Developers |

**Frontend** (6)

| # | Page | Status | Sheet URL | v2 URL | Sheet section |
|---|---|---|---|---|---|
| 167 | React.js Developers | ⬜ Not started | `/hire-developers/reactjs-developers` |  | Hire Developers |
| 168 | Next.js Developers | ⬜ Not started | `/hire-developers/nextjs-developers` |  | Hire Developers |
| 172 | Angular Developers | ⬜ Not started | `/hire-developers/angular-developers` |  | Hire Developers |
| 174 | Frontend Developers | ⬜ Not started | `/hire-developers/frontend-developers` |  | Hire Developers |
| 179 | JavaScript Developers | ⬜ Not started | `/hire-developers/javascript-developers` |  | Hire Developers |
| 186 | Vue.js Developers | ⬜ Not started | `/hire-developers/vuejs-developers` |  | Hire Developers |

**Mobile & ecommerce** (4)

| # | Page | Status | Sheet URL | v2 URL | Sheet section |
|---|---|---|---|---|---|
| 169 | Android Developers | ⬜ Not started | `/hire-developers/android-developers` |  | Hire Developers |
| 170 | iOS Developers | ⬜ Not started | `/hire-developers/ios-developers` |  | Hire Developers |
| 184 | Shopify Developers | ⬜ Not started | `/hire-developers/shopify-developers` |  | Hire Developers |
| 185 | Swift Developers | ⬜ Not started | `/hire-developers/swift-developers` |  | Hire Developers |

### Company (17)

**About** (8)

| # | Page | Status | Sheet URL | v2 URL | Sheet section |
|---|---|---|---|---|---|
| 147 | How We Work | ✅ Built | `/how-we-work` | `/how-we-work` | How We Work |
| 148 | Fixed-Scope Development | ✅ Built | `/how-we-work/fixed-scope-development` | `/how-we-work/fixed-scope-development` | How We Work |
| 153 | Contact | ✅ Built | `/contact-us` | `/contact-us` | Company & Trust |
| 154 | About Us | ✅ Built | `/about-us` | `/about` ⚠️ | Company & Trust |
| 162 | Book a Discovery Call | ✅ Built | `/book-a-discovery-call` | `/schedule-call` ⚠️ | Company & Trust |
| 163 | Careers | ✅ Built | `/company/careers` | `/company/careers` | Company & Trust |
| 160 | Team | ⬜ Not started | `/company/team` |  | Company & Trust |
| 161 | Get a Proposal | ⬜ Not started | `/get-a-proposal` |  | Company & Trust |

**Resources & Proof** (5)

| # | Page | Status | Sheet URL | v2 URL | Sheet section |
|---|---|---|---|---|---|
| 150 | Tools | ✅ Built | `/tools` | `/tools` | Resources & Tools |
| 149 | AI Cost Calculator | 🟡 In nav plan, no page | `/ai-cost-calculator` | `/ai-cost-calculator` | Resources & Tools |
| 155 | FAQs | 🟡 In nav plan, no page | `/faqs` | `/faqs` | Company & Trust |
| 151 | Calculators | ⬜ Not started | `/resources/calculators` |  | Resources & Tools |
| 152 | Resources Hub | ⬜ Not started | `/resources` |  | Resources & Tools |

**Trust & Compliance** (4)

| # | Page | Status | Sheet URL | v2 URL | Sheet section |
|---|---|---|---|---|---|
| 156 | Security and Compliance | ✅ Built | `/security-and-compliance` | `/security-and-compliance` | Company & Trust |
| 157 | IP Protection | ✅ Built | `/ip-protection` | `/ip-protection` | Company & Trust |
| 158 | GDPR Compliance | ✅ Built | `/gdpr-compliance` | `/gdpr-compliance` | Company & Trust |
| 159 | HIPAA Compliance | ✅ Built | `/hipaa-compliance` | `/hipaa-compliance` | Company & Trust |

### Regional (1)

**Regional (footer only)** (1)

| # | Page | Status | Sheet URL | v2 URL | Sheet section |
|---|---|---|---|---|---|
| 187 | Software Development Company India | ⬜ Not started | `/software-development-company-india` |  | Regional |

⚠️ = the v2 URL differs from the sheet URL (see decision 1).

## How pages were placed

- If `navData.ts` already lists a page, it keeps that menu and column.
- The other pages go to the closest existing column. The only new column suggested is "Product types" under AI Solutions (decision 2).
- AI Platforms, Technologies and Hire Developers have no dropdown in v2. They are reached through hubs linked from Company → Resources & Proof and from the promo card. Their sub-groups here are for hub-page sections only.
- The 5 "Service Categories" rows (`/services/ai-automation` and the others) are landing pages for a group of services, not menu items.
