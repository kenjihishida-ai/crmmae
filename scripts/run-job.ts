import { CompanyRefreshJob } from "@/jobs/company-refresh-job";

async function main() {
  const job = new CompanyRefreshJob();
  await job.run({ triggeredBy: "manual" });
  console.log("job completed");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
