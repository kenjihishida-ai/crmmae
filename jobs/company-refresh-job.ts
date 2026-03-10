import { prisma } from "@/lib/prisma";
import { DummyCompanyAdapter } from "@/ingestion/adapters/company-adapter";
import { RunnableJob, JobContext } from "@/jobs/interfaces";

export class CompanyRefreshJob implements RunnableJob {
  key = "company_refresh";

  async run(context: JobContext): Promise<void> {
    const adapter = new DummyCompanyAdapter();
    const records = await adapter.fetch({ keyword: "更新" });

    for (const record of records) {
      await prisma.company.upsert({
        where: { corporateNumber: record.payload.corporateNumber },
        update: { name: record.payload.name, websiteUrl: record.payload.websiteUrl },
        create: {
          corporateNumber: record.payload.corporateNumber,
          name: record.payload.name,
          websiteUrl: record.payload.websiteUrl,
          sources: {
            create: {
              sourceId: (await prisma.dataSource.findFirstOrThrow()).id,
              sourceUrl: record.sourceUrl,
              fetchedAt: record.fetchedAt,
              confidence: record.confidenceScore
            }
          }
        }
      });
    }

    await prisma.ingestionJob.create({
      data: {
        sourceId: (await prisma.dataSource.findFirstOrThrow()).id,
        jobType: this.key,
        status: "SUCCESS",
        message: `triggered by ${context.triggeredBy}`,
        startedAt: new Date(),
        finishedAt: new Date()
      }
    });
  }
}
