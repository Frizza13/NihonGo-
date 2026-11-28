import type { ProgressStatus, SrsCardRecord } from '@/services/storage/types';

export type ReviewRating = ProgressStatus; // 'belum_hafal' | 'ragu' | 'hafal'

export interface SrsScheduleInput {
  ease: number;
  interval_days: number;
  repetitions: number;
  lapses: number;
}

export interface SrsScheduleOutput extends SrsScheduleInput {
  due_at: string;
  last_reviewed_at: string;
}

export interface SrsScheduler {
  schedule(
    current: SrsScheduleInput | null,
    rating: ReviewRating,
    now?: Date,
  ): SrsScheduleOutput;
}

export function createInitialSrsState(): SrsScheduleInput {
  return {
    ease: 2.5,
    interval_days: 0,
    repetitions: 0,
    lapses: 0,
  };
}

/**
 * Simple Phase 4 scheduler behind the SrsScheduler interface.
 * Will be swapped with the full SM-2 module in Phase 5 without changing callers.
 */
export class SimplePhase4Scheduler implements SrsScheduler {
  schedule(
    current: SrsScheduleInput | null,
    rating: ReviewRating,
    now = new Date(),
  ): SrsScheduleOutput {
    const prev = current ?? createInitialSrsState();
    const nowIso = now.toISOString();

    if (rating === 'belum_hafal') {
      const due = new Date(now.getTime() + 10 * 60 * 1000); // 10 minutes
      return {
        ease: Math.max(1.3, Number((prev.ease - 0.15).toFixed(2))),
        interval_days: 0,
        repetitions: 0,
        lapses: prev.lapses + 1,
        due_at: due.toISOString(),
        last_reviewed_at: nowIso,
      };
    }

    if (rating === 'ragu') {
      const due = new Date(now.getTime() + 24 * 60 * 60 * 1000); // 1 day
      return {
        ease: prev.ease,
        interval_days: 1,
        repetitions: Math.max(1, prev.repetitions),
        lapses: prev.lapses,
        due_at: due.toISOString(),
        last_reviewed_at: nowIso,
      };
    }

    // 'hafal'
    const nextReps = prev.repetitions + 1;
    const nextInterval =
      nextReps === 1 ? 3 : Math.max(4, Math.round(prev.interval_days * prev.ease));
    const due = new Date(now.getTime() + nextInterval * 24 * 60 * 60 * 1000);

    return {
      ease: Math.min(2.8, Number((prev.ease + 0.05).toFixed(2))),
      interval_days: nextInterval,
      repetitions: nextReps,
      lapses: prev.lapses,
      due_at: due.toISOString(),
      last_reviewed_at: nowIso,
    };
  }
}

export const defaultScheduler: SrsScheduler = new SimplePhase4Scheduler();

export function toSrsCardPayload(
  itemType: string,
  itemId: string,
  existing: SrsCardRecord | undefined,
  rating: ReviewRating,
  scheduler: SrsScheduler = defaultScheduler,
  now = new Date(),
): Omit<SrsCardRecord, 'id' | 'user_id'> {
  const scheduled = scheduler.schedule(existing ?? null, rating, now);
  return {
    item_type: itemType,
    item_id: itemId,
    ...scheduled,
  };
}
