import type { Activity, DashboardStats, Goal, Records } from './types';

/** Início da semana (segunda-feira 00:00, horário local). */
export function startOfWeek(d: Date): Date {
  const x = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  const dow = (x.getDay() + 6) % 7; // segunda = 0
  x.setDate(x.getDate() - dow);
  return x;
}

export const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
export const startOfMonth = (d: Date) => new Date(d.getFullYear(), d.getMonth(), 1);
export const startOfYear = (d: Date) => new Date(d.getFullYear(), 0, 1);

const sumDistance = (list: Activity[]) => list.reduce((s, a) => s + a.distanceM, 0);
const since = (list: Activity[], from: Date) =>
  list.filter((a) => new Date(a.startedAt).getTime() >= from.getTime());

function bestBucket(list: Activity[], keyOf: (d: Date) => string): number {
  const buckets = new Map<string, number>();
  for (const a of list) {
    const k = keyOf(new Date(a.startedAt));
    buckets.set(k, (buckets.get(k) ?? 0) + a.distanceM);
  }
  let best = 0;
  for (const v of buckets.values()) best = Math.max(best, v);
  return best;
}

export function computeRecords(list: Activity[]): Records | null {
  if (list.length === 0) return null;
  return {
    longestDistanceM: Math.max(...list.map((a) => a.distanceM)),
    maxSpeedKmh: Math.max(...list.map((a) => a.maxSpeedKmh)),
    maxElevationM: Math.max(...list.map((a) => a.elevationGainM)),
    longestDurationS: Math.max(...list.map((a) => a.durationS)),
    bestWeekDistanceM: bestBucket(list, (d) => {
      const s = startOfWeek(d);
      return `${s.getFullYear()}-${s.getMonth()}-${s.getDate()}`;
    }),
    bestMonthDistanceM: bestBucket(list, (d) => `${d.getFullYear()}-${d.getMonth()}`),
  };
}

export function computeDashboard(
  activities: Activity[],
  now: Date,
  goals: Goal[] = [],
): DashboardStats {
  const sorted = [...activities].sort(
    (a, b) => new Date(b.startedAt).getTime() - new Date(a.startedAt).getTime(),
  );
  const weekM = sumDistance(since(activities, startOfWeek(now)));
  const movingS = activities.reduce((s, a) => s + a.movingS, 0);
  const totalM = sumDistance(activities);
  const withCal = activities.filter((a) => a.caloriesEst != null);
  const weekly = goals.find((g) => g.period === 'weekly');

  return {
    todayM: sumDistance(since(activities, startOfDay(now))),
    weekM,
    monthM: sumDistance(since(activities, startOfMonth(now))),
    yearM: sumDistance(since(activities, startOfYear(now))),
    totalM,
    count: activities.length,
    totalDurationS: activities.reduce((s, a) => s + a.durationS, 0),
    avgSpeedKmh: movingS > 0 ? totalM / 1000 / (movingS / 3600) : null,
    maxSpeedKmh: activities.reduce((m, a) => Math.max(m, a.maxSpeedKmh), 0),
    elevationGainM: activities.reduce((s, a) => s + a.elevationGainM, 0),
    caloriesEst: withCal.length ? withCal.reduce((s, a) => s + (a.caloriesEst ?? 0), 0) : null,
    last: sorted[0] ?? null,
    weeklyGoal: weekly
      ? { targetM: weekly.targetM, doneM: weekM, progress: Math.min(1, weekM / weekly.targetM) }
      : null,
    records: computeRecords(activities),
  };
}
