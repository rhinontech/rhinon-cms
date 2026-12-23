import { sequelize } from "./database";
import { IndustryPage, ServicePage, SolutionPage } from "../models";
import { seedServiceDrafts } from "./seedServiceDrafts";
import { seedLabsPages } from "./seedLabsPages";
import { seedCaseStudies } from "./seedCaseStudies";

// SEED_SAMPLE_PROOF=1 → create the development-only placeholder project/testimonial.
const sampleProof = process.env.SEED_SAMPLE_PROOF === "1";

async function run() {
  await sequelize.authenticate();
  await ServicePage.sync();
  await SolutionPage.sync();
  await IndustryPage.sync();
  // The generic placeholder pages in seed*Drafts are retired: they overwrote real
  // copy on re-run. Pages now come from labsPages/content (seedLabsPages), which
  // never overwrites a page edited in admin. limit=0 → shared settings only.
  await seedServiceDrafts(0, sampleProof);
  await seedLabsPages();
  // Create-only: adds missing Rhinon Labs case studies as Drafts, never edits existing ones.
  await seedCaseStudies();
  console.log(`Labs pages + shared settings seeded (sampleProof=${sampleProof})`);
  process.exit(0);
}

run().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
