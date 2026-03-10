import Link from "next/link";
import { prisma } from "@/lib/prisma";

export default async function ListsPage() {
  const count = await prisma.company.count({ where: { leadTarget: { is: { isExcluded: false } } } });

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">リスト作成</h2>
      <div className="rounded border bg-white p-4 text-sm">
        <p>除外フラグなし企業: {count}件</p>
        <p>親会社/子会社/両方、フォーム有、メール有はAPIクエリで制御可能。</p>
        <Link className="mt-2 inline-block rounded bg-slate-900 px-3 py-2 text-white" href="/api/export?type=all">
          CSVエクスポート
        </Link>
      </div>
    </div>
  );
}
