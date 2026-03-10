import { getCompanies } from "@/lib/company-query";
import { CompanyTable } from "@/components/companies/company-table";

export default async function CompaniesPage({
  searchParams
}: {
  searchParams: { page?: string; q?: string; prefecture?: string; listedType?: string };
}) {
  const page = Number(searchParams.page ?? "1");
  const result = await getCompanies(searchParams, page);

  return (
    <div className="grid grid-cols-[280px_1fr] gap-4">
      <aside className="space-y-3 rounded border bg-white p-4 text-sm">
        <h2 className="font-semibold">絞り込み</h2>
        <p>企業名: {searchParams.q ?? "-"}</p>
        <p>都道府県: {searchParams.prefecture ?? "-"}</p>
        <p>上場区分: {searchParams.listedType ?? "-"}</p>
        <p className="text-xs text-slate-500">MVPではURLクエリで絞り込み</p>
      </aside>
      <section className="space-y-3">
        <CompanyTable data={result.rows} />
        <p className="text-sm text-slate-600">{result.total}件 / {result.page}ページ目</p>
      </section>
    </div>
  );
}
