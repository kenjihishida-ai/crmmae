import { ListedType, PrismaClient, RelationType } from "@prisma/client";

const prisma = new PrismaClient();

const prefectures = ["東京都", "大阪府", "愛知県", "福岡県", "神奈川県"];
const industries = [
  ["製造", "電子機器", "半導体"],
  ["IT", "SaaS", "CRM"],
  ["物流", "倉庫", "配送"],
  ["小売", "EC", "B2B"],
  ["金融", "保険", "法人保険"]
];

async function main() {
  await prisma.corporateRelation.deleteMany();
  await prisma.companyContact.deleteMany();
  await prisma.leadTarget.deleteMany();
  await prisma.updateLog.deleteMany();
  await prisma.companySource.deleteMany();
  await prisma.ingestionJob.deleteMany();
  await prisma.dataSource.deleteMany();
  await prisma.company.deleteMany();

  const source = await prisma.dataSource.create({
    data: {
      name: "seed-catalog",
      sourceType: "manual_seed",
      baseUrl: "https://example.com"
    }
  });

  const companies = await Promise.all(
    Array.from({ length: 36 }).map((_, i) => {
      const industry = industries[i % industries.length];
      return prisma.company.create({
        data: {
          corporateNumber: `1000000000${String(i).padStart(3, "0")}`,
          name: `サンプルホールディングス${i + 1}`,
          domain: `sample${i + 1}.co.jp`,
          websiteUrl: `https://sample${i + 1}.co.jp`,
          postalCode: `100-${String(i).padStart(4, "0")}`,
          prefecture: prefectures[i % prefectures.length],
          address: `テスト区${i + 1}-1-1`,
          listedType: i % 3 === 0 ? ListedType.LISTED : ListedType.UNLISTED,
          establishedDate: new Date(1990 + (i % 25), 0, 1),
          revenue: BigInt(5_000_000_000 + i * 200_000_000),
          employeeCount: 50 + i * 40,
          industryLarge: industry[0],
          industryMedium: industry[1],
          industrySmall: industry[2],
          representativeName: `代表者${i + 1}`,
          contacts: {
            create: {
              phone: `03-0000-${String(i).padStart(4, "0")}`,
              email: `info${i + 1}@sample.co.jp`,
              contactFormUrl: `https://sample${i + 1}.co.jp/contact`,
              recruitPageUrl: `https://sample${i + 1}.co.jp/recruit`,
              sourceType: "seed",
              sourceUrl: "https://example.com/source",
              lastVerifiedAt: new Date()
            }
          },
          leadTarget: {
            create: {
              isTarget: i % 2 === 0,
              isExcluded: i % 11 === 0,
              priorityRank: (i % 5) + 1,
              ownerName: `担当${(i % 4) + 1}`,
              status: i % 2 === 0 ? "未接触" : "接触済",
              notes: "seed data"
            }
          },
          sources: {
            create: {
              sourceId: source.id,
              sourceUrl: "https://example.com/source",
              fetchedAt: new Date(),
              confidence: 0.8
            }
          }
        }
      });
    })
  );

  await Promise.all(
    companies.slice(1).map((company, idx) =>
      prisma.corporateRelation.create({
        data: {
          parentCompanyId: companies[Math.floor(idx / 3)].id,
          childCompanyId: company.id,
          relationType: idx % 4 === 0 ? RelationType.AFFILIATE : RelationType.SUBSIDIARY,
          ownershipRatio: 50,
          confidenceScore: 0.75,
          sourceType: "seed",
          sourceUrl: "https://example.com/relations",
          discoveredAt: new Date()
        }
      })
    )
  );

  await prisma.ingestionJob.createMany({
    data: [
      { sourceId: source.id, jobType: "company_profile", status: "SUCCESS", message: "seeded", startedAt: new Date(), finishedAt: new Date() },
      { sourceId: source.id, jobType: "relation_discovery", status: "PENDING" }
    ]
  });

  await prisma.updateLog.createMany({
    data: companies.slice(0, 5).map((company) => ({
      companyId: company.id,
      jobType: "seed_import",
      status: "success",
      message: "初期取り込み",
      startedAt: new Date(),
      finishedAt: new Date()
    }))
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
