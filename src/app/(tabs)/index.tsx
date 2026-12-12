import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { router } from 'expo-router';
import { Screen } from '@/components/Screen';
import { Card, EmptyState, ErrorState, Loading, PrimaryButton, ProgressBar, SectionTitle, StatCard } from '@/components/ui';
import { useDashboard } from '@/hooks/useDashboard';
import { formatDateTime, formatDuration, formatKm, formatMeters, formatSpeed } from '@/domain/format';
import { spacing, useTheme } from '@/theme';

export default function Inicio() {
  const { colors } = useTheme();
  const { loading, error, stats, reload } = useDashboard();

  return (
    <Screen title="PEDAL+" subtitle="Sua bike. Seus caminhos. Sua evolução.">
      <PrimaryButton title="INICIAR PEDAL" icon="play" onPress={() => router.navigate('/pedalar')} />

      {loading ? <Loading /> : error ? <ErrorState message={error} onRetry={reload} /> : stats && (
        <>
          {stats.count === 0 && (
            <EmptyState
              icon="bicycle"
              title="Nenhuma pedalada registrada ainda"
              message="Seus números aparecem aqui assim que você finalizar a primeira pedalada. Nada neste painel é exemplo: tudo vem do seu histórico."
            />
          )}

          <SectionTitle>Distância</SectionTitle>
          <View style={styles.grid}>
            <StatCard label="Hoje" value={formatKm(stats.todayM)} icon="today-outline" highlight />
            <StatCard label="Semana" value={formatKm(stats.weekM)} />
            <StatCard label="Mês" value={formatKm(stats.monthM)} />
            <StatCard label="Ano" value={formatKm(stats.yearM)} />
            <StatCard label="Total" value={formatKm(stats.totalM)} icon="infinite-outline" />
          </View>

          <SectionTitle>Desempenho</SectionTitle>
          <View style={styles.grid}>
            <StatCard label="Pedaladas" value={String(stats.count)} icon="bicycle-outline" />
            <StatCard label="Tempo total" value={formatDuration(stats.totalDurationS)} icon="time-outline" />
            <StatCard label="Vel. média" value={formatSpeed(stats.avgSpeedKmh)} icon="speedometer-outline" />
            <StatCard label="Vel. máxima" value={formatSpeed(stats.count ? stats.maxSpeedKmh : null)} icon="flash-outline" />
            <StatCard label="Elevação" value={formatMeters(stats.elevationGainM)} icon="trending-up-outline" />
            <StatCard
              label="Calorias (estim.)"
              value={stats.caloriesEst == null ? '—' : `${Math.round(stats.caloriesEst)} kcal`}
              icon="flame-outline"
            />
          </View>

          <SectionTitle>Meta semanal</SectionTitle>
          <Card>
            {stats.weeklyGoal ? (
              <View style={{ gap: spacing.sm }}>
                <Text style={{ color: colors.text, fontSize: 16, fontWeight: '600' }}>
                  {formatKm(stats.weeklyGoal.doneM)} de {formatKm(stats.weeklyGoal.targetM, 0)}
                </Text>
                <ProgressBar progress={stats.weeklyGoal.progress} />
                <Text style={{ color: colors.textMuted }}>
                  {Math.round(stats.weeklyGoal.progress * 100)}% concluído
                </Text>
              </View>
            ) : (
              <View style={{ gap: spacing.md }}>
                <Text style={{ color: colors.textMuted }}>Você ainda não definiu uma meta semanal.</Text>
                <PrimaryButton title="Definir meta" icon="flag-outline" onPress={() => router.navigate('/minha-bike')} />
              </View>
            )}
          </Card>

          <SectionTitle>Última pedalada</SectionTitle>
          <Card>
            {stats.last ? (
              <View style={{ gap: 4 }}>
                <Text style={{ color: colors.text, fontSize: 16, fontWeight: '700' }}>{stats.last.name}</Text>
                <Text style={{ color: colors.textMuted }}>{formatDateTime(stats.last.startedAt)}</Text>
                <Text style={{ color: colors.text }}>
                  {formatKm(stats.last.distanceM)} · {formatDuration(stats.last.durationS)}
                </Text>
              </View>
            ) : (
              <Text style={{ color: colors.textMuted }}>Sem pedaladas registradas.</Text>
            )}
          </Card>

          <SectionTitle>Recordes pessoais</SectionTitle>
          <Card>
            {stats.records ? (
              <View style={{ gap: spacing.sm }}>
                <Row label="Maior distância" value={formatKm(stats.records.longestDistanceM)} />
                <Row label="Maior velocidade" value={formatSpeed(stats.records.maxSpeedKmh)} />
                <Row label="Maior elevação" value={formatMeters(stats.records.maxElevationM)} />
                <Row label="Maior duração" value={formatDuration(stats.records.longestDurationS)} />
                <Row label="Melhor semana" value={formatKm(stats.records.bestWeekDistanceM)} />
                <Row label="Melhor mês" value={formatKm(stats.records.bestMonthDistanceM)} />
              </View>
            ) : (
              <Text style={{ color: colors.textMuted }}>Os recordes aparecem após a primeira pedalada.</Text>
            )}
          </Card>
        </>
      )}
    </Screen>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  const { colors } = useTheme();
  return (
    <View style={styles.row}>
      <Text style={{ color: colors.textMuted }}>{label}</Text>
      <Text style={{ color: colors.text, fontWeight: '700' }}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.sm },
  row: { flexDirection: 'row', justifyContent: 'space-between' },
});
