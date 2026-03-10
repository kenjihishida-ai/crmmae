# Architecture Notes

- UI: Next.js App Router + Tailwind + TanStack Table.
- Data: PostgreSQL / Prisma with audit-ready source tracking (`data_sources`, `company_sources`, `ingestion_jobs`, `update_logs`).
- Ingestion: adapter interface in `ingestion/` and executable jobs in `jobs/`.
- Future: plug cron/queue workers by calling the same job classes.
