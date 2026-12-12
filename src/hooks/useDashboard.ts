import { useCallback, useState } from 'react';
import { useFocusEffect } from 'expo-router';
import { useSQLiteContext } from 'expo-sqlite';
import { listActivities, listGoals } from '@/db/repositories';
import { computeDashboard } from '@/domain/stats';
import type { Activity, DashboardStats, Goal } from '@/domain/types';

interface State {
  loading: boolean;
  error: string | null;
  stats: DashboardStats | null;
  activities: Activity[];
  goals: Goal[];
}

/** Recarrega do SQLite toda vez que a tela ganha foco: o painel reflete sempre o histórico real. */
export function useDashboard() {
  const db = useSQLiteContext();
  const [state, setState] = useState<State>({ loading: true, error: null, stats: null, activities: [], goals: [] });

  const load = useCallback(async () => {
    try {
      const [activities, goals] = await Promise.all([listActivities(db), listGoals(db)]);
      setState({ loading: false, error: null, activities, goals, stats: computeDashboard(activities, new Date(), goals) });
    } catch (e) {
      setState((s) => ({ ...s, loading: false, error: e instanceof Error ? e.message : 'Falha ao ler o banco local.' }));
    }
  }, [db]);

  useFocusEffect(
    useCallback(() => {
      load();
    }, [load]),
  );

  return { ...state, reload: load };
}
