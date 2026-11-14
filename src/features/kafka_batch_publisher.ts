/**
 * kafka-batch-publisher — branch-only module (HEL-644).
 */
export interface Record { score: number; [k: string]: unknown }

export const DEFAULT_THRESHOLD = 0.5;

export function applyKafkaBatchPublisher(payload: Record): Record {
  return { ...payload, processedBy: "kafka-batch-publisher" };
}

export class KafkaBatchPublisherPolicy {
  constructor(private threshold = DEFAULT_THRESHOLD) {}

  applies(record: Record): boolean {
    return record.score >= this.threshold;
  }
}

# review follow-up: addressed naming nits
