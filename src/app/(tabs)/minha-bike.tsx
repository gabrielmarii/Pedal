import React, { useEffect, useState } from 'react';
import { Switch, Text, TextInput, View } from 'react-native';
import { useSQLiteContext } from 'expo-sqlite';
import { Screen } from '@/components/Screen';
import { Card, PrimaryButton, SectionTitle } from '@/components/ui';
import { clearGoal, listGoals, setGoal } from '@/db/repositories';
import { radius, spacing, useTheme } from '@/theme';

export default function MinhaBike() {
  const db = useSQLiteContext();
  const { colors, mode, setMode } = useTheme();
  const [km, setKm] = useState('');
  const [saved, setSaved] = useState<number | null>(null);
  const [msg, setMsg] = useState<string | null>(null);

  useEffect(() => {
    listGoals(db).then((g) => {
      const w = g.find((x) => x.period === 'weekly');
      if (w) {
        setSaved(w.targetM);
        setKm(String(w.targetM / 1000));
      }
    });
  }, [db]);

  async function save() {
    const value = Number(km.replace(',', '.'));
    if (!Number.isFinite(value) || value <= 0 || value > 2000) {
      setMsg('Informe uma meta entre 1 e 2000 km.');
      return;
    }
    try {
      await setGoal(db, 'weekly', value * 1000);
      setSaved(value * 1000);
      setMsg('Meta semanal salva.');
    } catch (e) {
      setMsg(e instanceof Error ? e.message : 'Não foi possível salvar.');
    }
  }

  async function remove() {
    await clearGoal(db, 'weekly');
    setSaved(null);
    setKm('');
    setMsg('Meta removida.');
  }

  return (
    <Screen title="Minha bike" subtitle="Ajustes, metas e privacidade">
      <SectionTitle>Aparência</SectionTitle>
      <Card>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
          <Text style={{ color: colors.text, fontSize: 16 }}>Tema escuro</Text>
          <Switch
            accessibilityLabel="Tema escuro"
            value={mode === 'dark'}
            onValueChange={(v) => setMode(v ? 'dark' : 'light')}
            trackColor={{ true: colors.primary }}
          />
        </View>
      </Card>

      <SectionTitle>Meta semanal (km)</SectionTitle>
      <Card style={{ gap: spacing.md }}>
        <TextInput
          accessibilityLabel="Meta semanal em quilômetros"
          value={km}
          onChangeText={setKm}
          keyboardType="decimal-pad"
          placeholder="Ex.: 100"
          placeholderTextColor={colors.textMuted}
          style={{
            color: colors.text,
            backgroundColor: colors.surfaceAlt,
            borderRadius: radius.md,
            padding: spacing.md,
            fontSize: 16,
          }}
        />
        <PrimaryButton title="Salvar meta" icon="checkmark" onPress={save} />
        {saved != null && <PrimaryButton title="Remover meta" icon="trash-outline" onPress={remove} />}
        {msg ? <Text style={{ color: colors.textMuted }}>{msg}</Text> : null}
      </Card>

      <SectionTitle>Privacidade</SectionTitle>
      <Card style={{ gap: spacing.sm }}>
        <Text style={{ color: colors.text, fontWeight: '700' }}>Hoje, tudo fica só neste aparelho.</Text>
        <Text style={{ color: colors.textMuted, lineHeight: 20 }}>
          Pedaladas, metas e preferências ficam em um banco SQLite local. Nenhum dado é enviado a serviços externos
          nesta etapa. Quando mapas, clima ou sincronização forem ativados, esta tela vai listar exatamente o que sai
          do aparelho.
        </Text>
      </Card>
    </Screen>
  );
}
