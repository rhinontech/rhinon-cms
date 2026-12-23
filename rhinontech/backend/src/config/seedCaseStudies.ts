import { CaseStudy } from "../models";
import { sequelize } from "./database";
import { runAsSystem, runForOrg } from "../services/tenantContext";

/**
 * Rhinon Labs case studies written in the repo. The reviewable copy of each one
 * lives in docs/Rhinon Labs/case-studies/.
 *
 * Create-only and safe to re-run: a slug that already exists is never touched, so
 * edits made in the admin always win. New entries are created as Drafts. Open one in
 * Admin → Content → Case studies, add the cover image (and the quote once the client
 * approves it), then Publish.
 *
 * Each entry is filed under the same organization and site as Apexis Pro, so it is
 * listed with the other Rhinon Labs case studies in the admin.
 */
const REFERENCE_SLUG = "apexispro";

const CASE_STUDIES = [
  {
    slug: "the-product-space",
    title: "The Product Space — One Platform for India's Product Community",
    description: "We're The Product Space's ongoing technology partner. We built their websites, rebuilt their sales CRM, and brought every product onto one platform with one admin and one login.",
    client: "The Product Space",
    industry: "EdTech",
    category: "Website, CRM & platform",
    timeline: "Ongoing since 2025",
    liveLink: "https://theproductspace.in/",
    date: "2026",
    result: "Their website, Gradient Learnings and the sales CRM now run on one shared platform with one admin and one login, and new features ship every week.",
    // Empty until The Product Space approves a quote (proposed wording is in the docs file).
    quote: null,
    // Uploaded in the admin before publishing.
    image: null,
    images: [],
    stats: [
      { value: "Since 2025", suffix: "", label: "ongoing tech partner" },
      { value: "3", suffix: "", label: "products on one shared platform" },
      { value: "1 lakh+", suffix: "", label: "members in the community" },
    ],
    displayOrder: 0,
    // Markdown copy plus the single HTML block the admin editor loads, the same shape as Apexis Pro.
    content: "## The Challenge\n\nThe Product Space is a community of 1 lakh+ product professionals in India, built around courses, AI programs, live sessions, mentorship, a jobs board and community meetups. Alongside it sit Gradient Learnings, their sister brand for software engineers, and an in-house CRM for the sales team.\n\nEach of those products had grown up on its own. Each had its own admin, its own login, and its own way of handling the same jobs, such as leads, events and campaigns. A fix made in one product had to be made again in the others, and the team switched between separate tools to run one business.\n\n## What We Do\n\nWe've been their technology partner since 2025:\n\n- **Their websites.** We built theproductspace.in and the Gradient Learnings site, and we keep developing both, along with the admin behind them. The Product Space site covers courses and AI programs, hackathons and events, a jobs board, interview prep and project showcases.\n- **One platform for every product.** We brought The Product Space, Gradient Learnings and the CRM onto one shared platform. It has one admin, one login, and roles and permissions set per brand and per feature. Migrations were rehearsed first and switched over in stages, so old links, sites and integrations kept working.\n- **Their sales CRM.** We've worked on it since its first version, rebuilt it inside the shared admin, and keep adding to it:\n  - lead automation and routing\n  - alerts for leads nobody has reached yet\n  - meeting transcripts\n  - AI help with each lead's LinkedIn profile and résumé\n  - direct enrollment into courses\n  - team performance reports\n- **New features, week after week.** Recent work includes:\n  - assignment controls and certificates in the learning platform\n  - search and sorting for jobs and resources\n  - calendar booking and an email-template library\n  - ad-conversion tracking\n- **Day-to-day support.** Fixes, updates and help for their team across all of it.\n\n## The Outcome\n\n- **One place to run the business.** Their products share one platform, one admin and one login.\n- **Less to maintain.** A fix or an access rule is made once and applies everywhere, instead of being repeated product by product.\n- **A steady release rhythm.** Improvements reach their team and learners every week, from a partner who already knows the system.\n\n> One platform for every product, and a tech partner who keeps shipping.\n",
    contentBlocks: [{ id: "e765946f-ab23-4e9b-8761-60b9dcafcb59", type: "paragraph", html: "<h2>The Challenge</h2><p>The Product Space is a community of 1 lakh+ product professionals in India, built around courses, AI programs, live sessions, mentorship, a jobs board and community meetups. Alongside it sit Gradient Learnings, their sister brand for software engineers, and an in-house CRM for the sales team.</p><p>Each of those products had grown up on its own. Each had its own admin, its own login, and its own way of handling the same jobs, such as leads, events and campaigns. A fix made in one product had to be made again in the others, and the team switched between separate tools to run one business.</p><h2>What We Do</h2><p>We've been their technology partner since 2025:</p><ul><li><strong>Their websites.</strong> We built theproductspace.in and the Gradient Learnings site, and we keep developing both, along with the admin behind them. The Product Space site covers courses and AI programs, hackathons and events, a jobs board, interview prep and project showcases.</li><li><strong>One platform for every product.</strong> We brought The Product Space, Gradient Learnings and the CRM onto one shared platform. It has one admin, one login, and roles and permissions set per brand and per feature. Migrations were rehearsed first and switched over in stages, so old links, sites and integrations kept working.</li><li><strong>Their sales CRM.</strong> We've worked on it since its first version, rebuilt it inside the shared admin, and keep adding to it:<ul><li>lead automation and routing</li><li>alerts for leads nobody has reached yet</li><li>meeting transcripts</li><li>AI help with each lead's LinkedIn profile and résumé</li><li>direct enrollment into courses</li><li>team performance reports</li></ul></li><li><strong>New features, week after week.</strong> Recent work includes:<ul><li>assignment controls and certificates in the learning platform</li><li>search and sorting for jobs and resources</li><li>calendar booking and an email-template library</li><li>ad-conversion tracking</li></ul></li><li><strong>Day-to-day support.</strong> Fixes, updates and help for their team across all of it.</li></ul><h2>The Outcome</h2><ul><li><strong>One place to run the business.</strong> Their products share one platform, one admin and one login.</li><li><strong>Less to maintain.</strong> A fix or an access rule is made once and applies everywhere, instead of being repeated product by product.</li><li><strong>A steady release rhythm.</strong> Improvements reach their team and learners every week, from a partner who already knows the system.</li></ul><blockquote><p>One platform for every product, and a tech partner who keeps shipping.</p></blockquote>" }],
  },
];

export async function seedCaseStudies(opts: { dryRun?: boolean } = {}): Promise<void> {
  const reference = await runAsSystem("seedCaseStudies: find reference", () =>
    CaseStudy.findOne({ where: { slug: REFERENCE_SLUG } })
  );
  const organizationId = (reference as { organizationId?: string } | null)?.organizationId;
  if (!reference || !organizationId) {
    console.log(`Case studies: '${REFERENCE_SLUG}' not found, so the Rhinon Labs workspace is unknown. Nothing seeded.`);
    return;
  }

  for (const item of CASE_STUDIES) {
    const existing = await runAsSystem("seedCaseStudies: check slug", () =>
      CaseStudy.findOne({ where: { slug: item.slug } })
    );
    if (existing) {
      console.log(`Case study '${item.slug}' already exists (${existing.status}), left as is`);
      continue;
    }
    if (opts.dryRun) {
      console.log(`[dry-run] would create case study '${item.slug}' as a Draft`);
      continue;
    }
    await runForOrg(
      organizationId,
      () => CaseStudy.create({ ...item, status: "Draft", siteId: reference.siteId } as never),
      { label: "seedCaseStudies" }
    );
    console.log(`Created case study '${item.slug}' as a Draft`);
  }
}

if (require.main === module) {
  const dryRun = process.argv.includes("--dry-run");
  sequelize
    .authenticate()
    .then(() => seedCaseStudies({ dryRun }))
    .then(() => process.exit(0))
    .catch((err) => {
      console.error("Case study seed failed:", err);
      process.exit(1);
    });
}
