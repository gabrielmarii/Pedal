import { computeDashboard, computeRecords, startOfWeek } from '@/domain/stats';
import { formatDuration, formatKm } from '@/domain/format';
import type { Activity, Goal } from '@/domain/types';

const mk = (id: string, start: Date, over: Partial<Activity> = {}): Activity => ({
  id,
  name: id,
  startedAt: start.toISOString(),
  endedAt: new Date(start.getTime() + 3600_000).toISOString(),
  distanceM: 10_000,
  durationS: 3600,
  movingS: 3000,
  maxSpeedKmh: 30,
  elevationGainM: 100,
  caloriesEst: 300,
  bikeId: null,
  notes: null,
  ...over,
});

// Sábado, 12/12/2026 13:00 (horário local do processo)
const NOW = new Date(2026, 11, 12, 13, 0, 0);

describe('startOfWeek', () => {
  it('usa segunda-feira como início', () => {
    const s = startOfWeek(NOW);
    expect(s.getDay()).toBe(1);
    expect(s.getDate()).toBe(7);
  });
  it('domingo pertence à semana que começou na segunda anterior', () => {
    expect(startOfWeek(new Date(2026, 11, 13)).getDate()).toBe(7);
  });
});

describe('computeDashboard', () => {
  it('sem atividades: zeros, sem inventar médias, recordes ou última pedalada', () => {
    const s = computeDashboard([], NOW);
    expect(s.totalM).toBe(0);
    expect(s.count).toBe(0);
    expect(s.avgSpeedKmh).toBeNull();
    expect(s.caloriesEst).toBeNull();
    expect(s.last).toBeNull();
    expect(s.records).toBeNull();
    expect(s.weeklyGoal).toBeNull();
  });

  it('separa hoje, semana, mês e ano', () => {
    const list = [
      mk('hoje', new Date(2026, 11, 12, 7)),
      mk('seg', new Date(2026, 11, 7, 7)),
      mk('semana-passada', new Date(2026, 11, 5, 7)),
      mk('mes-passado', new Date(2026, 10, 20, 7)),
      mk('ano-passado', new Date(2025, 5, 1, 7)),
    ];
    const s = computeDashboard(list, NOW);
    expect(s.todayM).toBe(10_000);
    expect(s.weekM).toBe(20_000);
    expect(s.monthM).toBe(30_000);
    expect(s.yearM).toBe(40_000);
    expect(s.totalM).toBe(50_000);
    expect(s.count).toBe(5);
    expect(s.last?.id).toBe('hoje');
  });

  it('velocidade média é ponderada por tempo em movimento', () => {
    const list = [
      mk('a', new Date(2026, 11, 1), { distanceM: 20_000, movingS: 3600 }),
      mk('b', new Date(2026, 11, 2), { distanceM: 10_000, movingS: 3600 }),
    ];
    expect(computeDashboard(list, NOW).avgSpeedKmh).toBeCloseTo(15);
  });

  it('calorias ignoram atividades sem estimativa', () => {
    const list = [
      mk('a', new Date(2026, 11, 1), { caloriesEst: 200 }),
      mk('b', new Date(2026, 11, 2), { caloriesEst: null }),
    ];
    expect(computeDashboard(list, NOW).caloriesEst).toBe(200);
  });

  it('progresso da meta semanal é limitado a 100%', () => {
    const goals: Goal[] = [{ id: 'g', period: 'weekly', targetM: 15_000 }];
    const list = [mk('a', new Date(2026, 11, 8)), mk('b', new Date(2026, 11, 9))];
    const s = computeDashboard(list, NOW, goals);
    expect(s.weeklyGoal?.doneM).toBe(20_000);
    expect(s.weeklyGoal?.progress).toBe(1);
  });
});

describe('computeRecords', () => {
  it('encontra máximos e melhores semana/mês', () => {
    const list = [
      mk('a', new Date(2026, 11, 7), { distanceM: 40_000, maxSpeedKmh: 45, elevationGainM: 500, durationS: 7200 }),
      mk('b', new Date(2026, 11, 8), { distanceM: 30_000 }),
      mk('c', new Date(2026, 10, 3), { distanceM: 60_000 }),
    ];
    const r = computeRecords(list)!;
    expect(r.longestDistanceM).toBe(60_000);
    expect(r.maxSpeedKmh).toBe(45);
    expect(r.maxElevationM).toBe(500);
    expect(r.longestDurationS).toBe(7200);
    expect(r.bestWeekDistanceM).toBe(70_000);
    expect(r.bestMonthDistanceM).toBe(70_000);
  });
});

describe('format', () => {
  it('formata duração', () => {
    expect(formatDuration(65)).toBe('01:05');
    expect(formatDuration(3725)).toBe('1:02:05');
  });
  it('formata km em pt-BR', () => {
    expect(formatKm(1500)).toMatch(/^1,5 km$/);
  });
});
