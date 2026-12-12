import { sequelize } from "./database";
import { IndustryPage, ServicePage, SolutionPage, ServiceSettings, ServiceProject, ServiceTestimonial } from "../models";
import { seedServiceDrafts } from "./seedServiceDrafts";
import { seedSolutionDrafts } from "./seedSolutionDrafts";
import { seedIndustryDrafts } from "./seedIndustryDrafts";

async function run() {
  await sequelize.authenticate();
  await ServicePage.sync();
  await SolutionPage.sync();
  await IndustryPage.sync();
  await ServiceSettings.sync();
  await ServiceProject.sync();
  await ServiceTestimonial.sync();
  await seedServiceDrafts();
  await seedSolutionDrafts();
  await seedIndustryDrafts();
  console.log("All Services, Solutions & Industries seeded successfully!");
  process.exit(0);
}

run().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
