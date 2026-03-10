import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { formatCurrency } from "@/lib/utils";

export default async function CompanyDetail({ params }: { params: { id: string } }) {
  const company = await prisma.company.findUnique({
    where: { id: params.id },
    include: {
      contacts: true,
      leadTarget: true,
      relationChildren: { include: { childCompany: true } },
      relationParents: { include: { parentCompany: true } },
      updateLogs: { orderBy: { createdAt: "desc" }, take: 10 }
    }
  });

  if (!company) notFound();

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">{company.name}</h2>
      <div className="grid grid-cols-5 gap-2 text-sm">
        <section className="col-span-2 rounded border bg-white p-3">
          <h3 className="mb-2 font-medium">企業情報</h3>
          <p>法人番号: {company.corporateNumber}</p>
          <p>URL: {company.websiteUrl ?? "-"}</p>
          <p>住所: {company.prefecture} {company.address}</p>
          <p>従業員数: {company.employeeCount}</p>
          <p>売上: {formatCurrency(company.revenue)}</p>
        </section>
        <section className="rounded border bg-white p-3">
          <h3 className="mb-2 font-medium">連絡先</h3>
          <p>TEL: {company.contacts[0]?.phone ?? "-"}</p>
          <p>Email: {company.contacts[0]?.email ?? "-"}</p>
          <p>フォーム: {company.contacts[0]?.contactFormUrl ?? "-"}</p>
        </section>
        <section className="rounded border bg-white p-3">
          <h3 className="mb-2 font-medium">営業管理</h3>
          <p>対象: {company.leadTarget?.isTarget ? "はい" : "いいえ"}</p>
          <p>除外: {company.leadTarget?.isExcluded ? "はい" : "いいえ"}</p>
          <p>優先度: {company.leadTarget?.priorityRank ?? "-"}</p>
          <p>担当: {company.leadTarget?.ownerName ?? "-"}</p>
        </section>
        <section className="rounded border bg-white p-3">
          <h3 className="mb-2 font-medium">更新履歴</h3>
          {company.updateLogs.map((log) => (
            <p key={log.id}>{log.jobType}: {log.status}</p>
          ))}
        </section>
      </div>
      <section className="rounded border bg-white p-3 text-sm">
        <h3 className="mb-2 font-medium">関係会社（ツリー簡易表示）</h3>
        <p>親会社</p>
        <ul className="mb-2 list-disc pl-5">
          {company.relationParents.map((r) => <li key={r.id}><Link className="underline" href={`/companies/${r.parentCompanyId}`}>{r.parentCompany.name}</Link></li>)}
        </ul>
        <p>子会社・関連会社</p>
        <ul className="list-disc pl-5">
          {company.relationChildren.map((r) => <li key={r.id}><Link className="underline" href={`/companies/${r.childCompanyId}`}>{r.childCompany.name}</Link> ({r.relationType})</li>)}
        </ul>
      </section>
    </div>
  );
}
