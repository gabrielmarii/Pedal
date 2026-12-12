/** Uma pedalada registrada. Todas as distâncias em metros, tempos em segundos. */
export interface Activity {
  id: string;
  name: string;
  /** ISO 8601 */
  startedAt: string;
  /** ISO 8601 */
  endedAt: string;
  distanceM: number;
  durationS: number;
  movingS: number;
  maxSpeedKmh: number;
  elevationGainM: number;
  /** Estimativa (nunca medição); null quando não há peso/dados para estimar. */
  caloriesEst: number | null;
  bikeId: string | null;
  notes: string | null;
}

export interface Goal {
  id: string;
  period: 'weekly' | 'monthly' | 'yearly';
  /** meta em metros */
  targetM: number;
}

export interface Records {
  longestDistanceM: number;
  maxSpeedKmh: number;
  maxElevationM: number;
  longestDurationS: number;
  bestWeekDistanceM: number;
  bestMonthDistanceM: number;
}

export interface DashboardStats {
  todayM: number;
  weekM: number;
  monthM: number;
  yearM: number;
  totalM: number;
  count: number;
  totalDurationS: number;
  /** velocidade média ponderada (distância total / tempo em movimento) */
  avgSpeedKmh: number | null;
  maxSpeedKmh: number;
  elevationGainM: number;
  /** soma das estimativas; null se nenhuma atividade tem estimativa */
  caloriesEst: number | null;
  last: Activity | null;
  weeklyGoal: { targetM: number; doneM: number; progress: number } | null;
  records: Records | null;
}
