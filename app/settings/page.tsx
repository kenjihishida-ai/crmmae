import { prisma } from "@/lib/prisma";

export default async function SettingsPage() {
  const jobs = await prisma.ingestionJob.findMany({ include: { source: true }, orderBy: { createdAt: "desc" }, take: 20 });

  return (
    <div className="space-y-3">
      <h2 className="text-xl font-semibold">設定 / 更新履歴</h2>
      <div className="rounded border bg-white p-4">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left">
              <th>Job</th><th>Source</th><th>Status</th><th>Message</th>
            </tr>
          </thead>
          <tbody>
            {jobs.map((job) => (
              <tr key={job.id} className="border-t">
                <td>{job.jobType}</td>
                <td>{job.source.name}</td>
                <td>{job.status}</td>
                <td>{job.message ?? "-"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
