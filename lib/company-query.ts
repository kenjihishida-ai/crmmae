import { Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";

export type CompanyFilters = {
  q?: string;
  prefecture?: string;
  listedType?: string;
  hasParent?: boolean;
  hasChild?: boolean;
};

export async function getCompanies(filters: CompanyFilters, page = 1, pageSize = 15) {
  const where: Prisma.CompanyWhereInput = {
    name: filters.q ? { contains: filters.q } : undefined,
    prefecture: filters.prefecture || undefined,
    listedType: filters.listedType as never
  };

  const [rows, total] = await Promise.all([
    prisma.company.findMany({
      where,
      include: {
        contacts: true,
        leadTarget: true,
        relationChildren: true
      },
      orderBy: [{ employeeCount: "desc" }, { revenue: "desc" }],
      skip: (page - 1) * pageSize,
      take: pageSize
    }),
    prisma.company.count({ where })
  ]);

  return { rows, total, page, pageSize };
}
