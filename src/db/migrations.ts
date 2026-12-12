import type { SQLiteDatabase } from 'expo-sqlite';

/**
 * Migrações versionadas via PRAGMA user_version.
 * Para mudar o schema, ADICIONE um item ao fim da lista; nunca edite os antigos.
 */
export const MIGRATIONS: string[] = [
  // v1 — base da Etapa 1
  `
  CREATE TABLE activities (
    id TEXT PRIMARY KEY NOT NULL,
    name TEXT NOT NULL,
    started_at TEXT NOT NULL,
    ended_at TEXT NOT NULL,
    distance_m REAL NOT NULL DEFAULT 0,
    duration_s INTEGER NOT NULL DEFAULT 0,
    moving_s INTEGER NOT NULL DEFAULT 0,
    max_speed_kmh REAL NOT NULL DEFAULT 0,
    elevation_gain_m REAL NOT NULL DEFAULT 0,
    calories_est REAL,
    bike_id TEXT,
    notes TEXT,
    created_at TEXT NOT NULL DEFAULT (datetime('now'))
  );
  CREATE INDEX idx_activities_started ON activities(started_at DESC);

  CREATE TABLE track_points (
    activity_id TEXT NOT NULL REFERENCES activities(id) ON DELETE CASCADE,
    seq INTEGER NOT NULL,
    lat REAL NOT NULL,
    lng REAL NOT NULL,
    alt REAL,
    speed_ms REAL,
    accuracy_m REAL,
    t TEXT NOT NULL,
    PRIMARY KEY (activity_id, seq)
  );

  CREATE TABLE goals (
    id TEXT PRIMARY KEY NOT NULL,
    period TEXT NOT NULL CHECK (period IN ('weekly','monthly','yearly')),
    target_m REAL NOT NULL CHECK (target_m > 0)
  );
  CREATE UNIQUE INDEX idx_goals_period ON goals(period);

  CREATE TABLE settings (
    key TEXT PRIMARY KEY NOT NULL,
    value TEXT NOT NULL
  );
  `,
];

export async function migrate(db: SQLiteDatabase): Promise<void> {
  await db.execAsync('PRAGMA journal_mode = WAL; PRAGMA foreign_keys = ON;');
  const row = await db.getFirstAsync<{ user_version: number }>('PRAGMA user_version');
  const current = row?.user_version ?? 0;
  for (let v = current; v < MIGRATIONS.length; v++) {
    await db.withTransactionAsync(async () => {
      await db.execAsync(MIGRATIONS[v]);
      await db.execAsync(`PRAGMA user_version = ${v + 1}`);
    });
  }
}
