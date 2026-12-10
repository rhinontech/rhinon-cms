import { sequelize } from "./database";
import { ServicePage, SolutionPage } from "../models";
import { seedServiceDrafts } from "./seedServiceDrafts";
import { seedSolutionDrafts } from "./seedSolutionDrafts";

async function run() {
  await sequelize.authenticate();
  await ServicePage.sync();
  await SolutionPage.sync();
  await seedServiceDrafts();
  await seedSolutionDrafts();
  console.log("All Services & Solutions seeded successfully!");
  process.exit(0);
}

run().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
