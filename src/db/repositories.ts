import type { SQLiteDatabase } from 'expo-sqlite';
import type { Activity, Goal } from '@/domain/types';

interface ActivityRow {
  id: string;
  name: string;
  started_at: string;
  ended_at: string;
  distance_m: number;
  duration_s: number;
  moving_s: number;
  max_speed_kmh: number;
  elevation_gain_m: number;
  calories_est: number | null;
  bike_id: string | null;
  notes: string | null;
}

const toActivity = (r: ActivityRow): Activity => ({
  id: r.id,
  name: r.name,
  startedAt: r.started_at,
  endedAt: r.ended_at,
  distanceM: r.distance_m,
  durationS: r.duration_s,
  movingS: r.moving_s,
  maxSpeedKmh: r.max_speed_kmh,
  elevationGainM: r.elevation_gain_m,
  caloriesEst: r.calories_est,
  bikeId: r.bike_id,
  notes: r.notes,
});

export async function listActivities(db: SQLiteDatabase): Promise<Activity[]> {
  const rows = await db.getAllAsync<ActivityRow>('SELECT * FROM activities ORDER BY started_at DESC');
  return rows.map(toActivity);
}

export async function insertActivity(db: SQLiteDatabase, a: Activity): Promise<void> {
  await db.runAsync(
    `INSERT INTO activities (id,name,started_at,ended_at,distance_m,duration_s,moving_s,max_speed_kmh,elevation_gain_m,calories_est,bike_id,notes)
     VALUES (?,?,?,?,?,?,?,?,?,?,?,?)`,
    [a.id, a.name, a.startedAt, a.endedAt, a.distanceM, a.durationS, a.movingS, a.maxSpeedKmh,
     a.elevationGainM, a.caloriesEst, a.bikeId, a.notes],
  );
}

export async function listGoals(db: SQLiteDatabase): Promise<Goal[]> {
  const rows = await db.getAllAsync<{ id: string; period: Goal['period']; target_m: number }>(
    'SELECT * FROM goals',
  );
  return rows.map((r) => ({ id: r.id, period: r.period, targetM: r.target_m }));
}

/** Define (ou substitui) a meta de um período. */
export async function setGoal(db: SQLiteDatabase, period: Goal['period'], targetM: number): Promise<void> {
  if (!Number.isFinite(targetM) || targetM <= 0) throw new Error('A meta precisa ser maior que zero.');
  await db.runAsync(
    `INSERT INTO goals (id, period, target_m) VALUES (?, ?, ?)
     ON CONFLICT(period) DO UPDATE SET target_m = excluded.target_m`,
    [`goal-${period}`, period, targetM],
  );
}

export async function clearGoal(db: SQLiteDatabase, period: Goal['period']): Promise<void> {
  await db.runAsync('DELETE FROM goals WHERE period = ?', [period]);
}
