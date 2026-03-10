export type IngestionRecord<T> = {
  sourceUrl: string;
  fetchedAt: Date;
  confidenceScore: number;
  payload: T;
};

export interface IngestionAdapter<TFilter, TPayload> {
  name: string;
  fetch(filter: TFilter): Promise<IngestionRecord<TPayload>[]>;
}
