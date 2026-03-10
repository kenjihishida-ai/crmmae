import { IngestionAdapter, IngestionRecord } from "@/ingestion/types";

type CompanyPayload = {
  corporateNumber: string;
  name: string;
  websiteUrl?: string;
};

export class DummyCompanyAdapter implements IngestionAdapter<{ keyword?: string }, CompanyPayload> {
  name = "dummy-company-adapter";

  async fetch(filter: { keyword?: string }): Promise<IngestionRecord<CompanyPayload>[]> {
    return [
      {
        sourceUrl: "https://example.com/api/company",
        fetchedAt: new Date(),
        confidenceScore: 0.6,
        payload: {
          corporateNumber: "1999999999999",
          name: `取得企業 ${filter.keyword ?? "sample"}`
        }
      }
    ];
  }
}
