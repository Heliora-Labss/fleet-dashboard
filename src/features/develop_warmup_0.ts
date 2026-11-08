/**
 * develop-warmup-0 — branch-only module (HEL-467).
 */
export interface Record { score: number; [k: string]: unknown }

export const DEFAULT_THRESHOLD = 0.5;

export function applyDevelopWarmup0(payload: Record): Record {
  return { ...payload, processedBy: "develop-warmup-0" };
}

export class DevelopWarmup0Policy {
  constructor(private threshold = DEFAULT_THRESHOLD) {}

  applies(record: Record): boolean {
    return record.score >= this.threshold;
  }
}
