import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { toCsv } from "@/lib/csv";

export async function GET() {
  const companies = await prisma.company.findMany({
    include: {
      contacts: true,
      leadTarget: true,
      relationParents: { include: { parentCompany: true } }
    },
    where: {
      leadTarget: {
        is: {
          isExcluded: false
        }
      }
    },
    take: 1000
  });

  const rows = companies.map((c) => ({
    companyName: c.name,
    corporateNumber: c.corporateNumber,
    parentCompanyName: c.relationParents[0]?.parentCompany.name ?? "",
    relationType: c.relationParents[0]?.relationType ?? "",
    websiteUrl: c.websiteUrl ?? "",
    contactFormUrl: c.contacts[0]?.contactFormUrl ?? "",
    email: c.contacts[0]?.email ?? "",
    phone: c.contacts[0]?.phone ?? "",
    address: `${c.prefecture ?? ""}${c.address ?? ""}`,
    industry: `${c.industryLarge ?? ""}/${c.industryMedium ?? ""}`,
    employeeCount: c.employeeCount ?? "",
    revenue: c.revenue?.toString() ?? "",
    priorityRank: c.leadTarget?.priorityRank ?? "",
    ownerName: c.leadTarget?.ownerName ?? "",
    notes: c.leadTarget?.notes ?? ""
  }));

  const csv = toCsv(rows);

  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": "attachment; filename=target-companies.csv"
    }
  });
}
