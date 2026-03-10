"use client";

import Link from "next/link";
import { ColumnDef, flexRender, getCoreRowModel, useReactTable } from "@tanstack/react-table";

type Row = {
  id: string;
  name: string;
  corporateNumber: string;
  websiteUrl: string | null;
  prefecture: string | null;
  listedType: string;
  industryLarge: string | null;
  employeeCount: number | null;
  relationChildren: { id: string }[];
  contacts: { email: string | null; contactFormUrl: string | null }[];
  leadTarget: { isTarget: boolean } | null;
};

const columns: ColumnDef<Row>[] = [
  { header: "企業名", accessorKey: "name", cell: ({ row }) => <Link className="text-blue-700 underline" href={`/companies/${row.original.id}`}>{row.original.name}</Link> },
  { header: "法人番号", accessorKey: "corporateNumber" },
  { header: "公式URL", accessorKey: "websiteUrl" },
  { header: "都道府県", accessorKey: "prefecture" },
  { header: "上場", accessorKey: "listedType" },
  { header: "業界", accessorKey: "industryLarge" },
  { header: "従業員数", accessorKey: "employeeCount" },
  { header: "子会社数", cell: ({ row }) => row.original.relationChildren.length },
  { header: "フォーム", cell: ({ row }) => (row.original.contacts[0]?.contactFormUrl ? "有" : "無") },
  { header: "メール", cell: ({ row }) => (row.original.contacts[0]?.email ? "有" : "無") },
  { header: "営業対象", cell: ({ row }) => (row.original.leadTarget?.isTarget ? "対象" : "-") }
];

export function CompanyTable({ data }: { data: Row[] }) {
  const table = useReactTable({ data, columns, getCoreRowModel: getCoreRowModel() });

  return (
    <table className="w-full border bg-white text-sm">
      <thead className="bg-slate-100">
        {table.getHeaderGroups().map((hg) => (
          <tr key={hg.id}>
            {hg.headers.map((h) => (
              <th key={h.id} className="border px-2 py-2 text-left">
                {flexRender(h.column.columnDef.header, h.getContext())}
              </th>
            ))}
          </tr>
        ))}
      </thead>
      <tbody>
        {table.getRowModel().rows.map((row) => (
          <tr key={row.id}>
            {row.getVisibleCells().map((cell) => (
              <td key={cell.id} className="border px-2 py-2">
                {flexRender(cell.column.columnDef.cell, cell.getContext())}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
