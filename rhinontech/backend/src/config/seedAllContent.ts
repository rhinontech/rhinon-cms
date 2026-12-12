import { sequelize } from "./database";
import { IndustryPage, ServicePage, SolutionPage, ServiceSettings, ServiceProject, ServiceTestimonial } from "../models";
import { seedServiceDrafts } from "./seedServiceDrafts";
import { seedSolutionDrafts } from "./seedSolutionDrafts";
import { seedIndustryDrafts } from "./seedIndustryDrafts";

// SEED_CONTENT_LIMIT=2 → only the first N pages of each type.
// SEED_SAMPLE_PROOF=0 → skip the placeholder project/testimonial.
const limitEnv = Number(process.env.SEED_CONTENT_LIMIT);
const limit = Number.isInteger(limitEnv) && limitEnv > 0 ? limitEnv : Infinity;
const sampleProof = process.env.SEED_SAMPLE_PROOF !== "0";

async function run() {
  await sequelize.authenticate();
  await ServicePage.sync();
  await SolutionPage.sync();
  await IndustryPage.sync();
  await ServiceSettings.sync();
  await ServiceProject.sync();
  await ServiceTestimonial.sync();
  await seedServiceDrafts(limit, sampleProof);
  await seedSolutionDrafts(limit);
  await seedIndustryDrafts(limit);
  console.log(`Services, Solutions & Industries seeded (limit=${limit}, sampleProof=${sampleProof})`);
  process.exit(0);
}

run().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
