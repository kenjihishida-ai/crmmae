export type JobContext = {
  triggeredBy: "manual" | "cron" | "queue";
  jobId?: string;
};

export interface RunnableJob {
  key: string;
  run(context: JobContext): Promise<void>;
}
