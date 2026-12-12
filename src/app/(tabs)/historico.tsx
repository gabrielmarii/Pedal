import React from 'react';
import { Text, View } from 'react-native';
import { Screen } from '@/components/Screen';
import { Card, EmptyState, ErrorState, Loading } from '@/components/ui';
import { useDashboard } from '@/hooks/useDashboard';
import { formatDateTime, formatDuration, formatKm, formatSpeed } from '@/domain/format';
import { spacing, useTheme } from '@/theme';

export default function Historico() {
  const { colors } = useTheme();
  const { loading, error, activities, reload } = useDashboard();

  return (
    <Screen title="Histórico" subtitle="Todas as suas pedaladas, salvas neste aparelho">
      {loading ? (
        <Loading />
      ) : error ? (
        <ErrorState message={error} onRetry={reload} />
      ) : activities.length === 0 ? (
        <EmptyState
          icon="time-outline"
          title="Seu histórico está vazio"
          message="Finalize uma pedalada para vê-la aqui. Busca, filtros, calendário e gráficos chegam nas próximas etapas."
        />
      ) : (
        <View style={{ gap: spacing.sm }}>
          {activities.map((a) => (
            <Card key={a.id}>
              <Text style={{ color: colors.text, fontWeight: '700', fontSize: 16 }}>{a.name}</Text>
              <Text style={{ color: colors.textMuted, marginBottom: 4 }}>{formatDateTime(a.startedAt)}</Text>
              <Text style={{ color: colors.text }}>
                {formatKm(a.distanceM)} · {formatDuration(a.durationS)} ·{' '}
                {formatSpeed(a.movingS > 0 ? a.distanceM / 1000 / (a.movingS / 3600) : null)}
              </Text>
            </Card>
          ))}
        </View>
      )}
    </Screen>
  );
}
