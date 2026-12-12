import React from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View, type ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { radius, spacing, useTheme } from '@/theme';

export function Card({ children, style }: { children: React.ReactNode; style?: ViewStyle }) {
  const { colors } = useTheme();
  return (
    <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border }, style]}>
      {children}
    </View>
  );
}

export function StatCard({
  label,
  value,
  icon,
  highlight,
  style,
}: {
  label: string;
  value: string;
  icon?: keyof typeof Ionicons.glyphMap;
  highlight?: boolean;
  style?: ViewStyle;
}) {
  const { colors } = useTheme();
  const fg = highlight ? colors.primaryText : colors.text;
  return (
    <View
      accessible
      accessibilityLabel={`${label}: ${value}`}
      style={[
        styles.stat,
        { backgroundColor: highlight ? colors.primary : colors.surface, borderColor: colors.border },
        style,
      ]}
    >
      {icon ? <Ionicons name={icon} size={16} color={highlight ? colors.primaryText : colors.primary} /> : null}
      <Text style={[styles.statValue, { color: fg }]} numberOfLines={1} adjustsFontSizeToFit>
        {value}
      </Text>
      <Text style={[styles.statLabel, { color: highlight ? colors.primaryText : colors.textMuted }]}>{label}</Text>
    </View>
  );
}

export function PrimaryButton({
  title,
  onPress,
  icon,
  disabled,
  loading,
}: {
  title: string;
  onPress: () => void;
  icon?: keyof typeof Ionicons.glyphMap;
  disabled?: boolean;
  loading?: boolean;
}) {
  const { colors } = useTheme();
  const off = disabled || loading;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={title}
      accessibilityState={{ disabled: !!off }}
      onPress={onPress}
      disabled={off}
      style={({ pressed }) => [
        styles.button,
        { backgroundColor: colors.primary, opacity: off ? 0.5 : pressed ? 0.85 : 1 },
      ]}
    >
      {loading ? (
        <ActivityIndicator color={colors.primaryText} />
      ) : (
        <>
          {icon ? <Ionicons name={icon} size={22} color={colors.primaryText} /> : null}
          <Text style={[styles.buttonText, { color: colors.primaryText }]}>{title}</Text>
        </>
      )}
    </Pressable>
  );
}

export function ProgressBar({ progress }: { progress: number }) {
  const { colors } = useTheme();
  const pct = Math.round(Math.min(1, Math.max(0, progress)) * 100);
  return (
    <View
      accessibilityRole="progressbar"
      accessibilityValue={{ min: 0, max: 100, now: pct }}
      style={[styles.track, { backgroundColor: colors.surfaceAlt }]}
    >
      <View style={[styles.fill, { width: `${pct}%`, backgroundColor: colors.primary }]} />
    </View>
  );
}

export function SectionTitle({ children }: { children: string }) {
  const { colors } = useTheme();
  return <Text style={[styles.section, { color: colors.text }]} accessibilityRole="header">{children}</Text>;
}

export function EmptyState({
  icon,
  title,
  message,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  message: string;
}) {
  const { colors } = useTheme();
  return (
    <View style={styles.empty}>
      <Ionicons name={icon} size={40} color={colors.primary} />
      <Text style={[styles.emptyTitle, { color: colors.text }]}>{title}</Text>
      <Text style={[styles.emptyMsg, { color: colors.textMuted }]}>{message}</Text>
    </View>
  );
}

export function ErrorState({ message, onRetry }: { message: string; onRetry?: () => void }) {
  const { colors } = useTheme();
  return (
    <View style={styles.empty}>
      <Ionicons name="alert-circle-outline" size={40} color={colors.danger} />
      <Text style={[styles.emptyTitle, { color: colors.text }]}>Algo deu errado</Text>
      <Text style={[styles.emptyMsg, { color: colors.textMuted }]}>{message}</Text>
      {onRetry ? <PrimaryButton title="Tentar de novo" onPress={onRetry} icon="refresh" /> : null}
    </View>
  );
}

export function Loading() {
  const { colors } = useTheme();
  return (
    <View style={styles.empty} accessibilityLabel="Carregando">
      <ActivityIndicator size="large" color={colors.primary} />
    </View>
  );
}

const styles = StyleSheet.create({
  card: { borderRadius: radius.lg, borderWidth: StyleSheet.hairlineWidth, padding: spacing.lg },
  stat: {
    flex: 1,
    minWidth: '30%',
    borderRadius: radius.md,
    borderWidth: StyleSheet.hairlineWidth,
    padding: spacing.md,
    gap: 2,
  },
  statValue: { fontSize: 22, fontWeight: '700', marginTop: 4 },
  statLabel: { fontSize: 12 },
  button: {
    minHeight: 56,
    borderRadius: radius.pill,
    paddingHorizontal: spacing.xl,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  buttonText: { fontSize: 16, fontWeight: '800', letterSpacing: 0.8 },
  track: { height: 10, borderRadius: radius.pill, overflow: 'hidden' },
  fill: { height: '100%', borderRadius: radius.pill },
  section: { fontSize: 18, fontWeight: '700', marginTop: spacing.xl, marginBottom: spacing.sm },
  empty: { alignItems: 'center', gap: spacing.sm, padding: spacing.xxl },
  emptyTitle: { fontSize: 18, fontWeight: '700', textAlign: 'center' },
  emptyMsg: { fontSize: 14, textAlign: 'center', lineHeight: 20 },
});
