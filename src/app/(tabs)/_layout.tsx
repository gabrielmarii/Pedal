import React from 'react';
import { Pressable, StyleSheet, View, type ColorValue } from 'react-native';
import { Tabs } from 'expo-router/js-tabs';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/theme';

type IconName = keyof typeof Ionicons.glyphMap;

const tab = (title: string, icon: IconName, iconActive: IconName) => ({
  title,
  tabBarIcon: ({ color, focused, size }: { color: ColorValue; focused: boolean; size: number }) => (
    <Ionicons name={focused ? iconActive : icon} size={size} color={color as string} />
  ),
});

export default function TabsLayout() {
  const { colors } = useTheme();
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarStyle: { backgroundColor: colors.surface, borderTopColor: colors.border, height: 64, paddingBottom: 8 },
        tabBarLabelStyle: { fontSize: 11, fontWeight: '600' },
        sceneStyle: { backgroundColor: colors.bg },
      }}
    >
      <Tabs.Screen name="index" options={tab('Início', 'home-outline', 'home')} />
      <Tabs.Screen name="mapa" options={tab('Mapa', 'map-outline', 'map')} />
      <Tabs.Screen
        name="pedalar"
        options={{
          title: 'Pedalar',
          tabBarLabel: () => null,
          tabBarAccessibilityLabel: 'Pedalar',
          tabBarButton: ({ onPress, accessibilityState }) => (
            <View style={styles.centerWrap}>
              <Pressable
                onPress={onPress}
                accessibilityRole="button"
                accessibilityLabel="Pedalar"
                accessibilityState={accessibilityState}
                style={[styles.centerBtn, { backgroundColor: colors.primary, borderColor: colors.bg }]}
              >
                <Ionicons name="bicycle" size={30} color={colors.primaryText} />
              </Pressable>
            </View>
          ),
        }}
      />
      <Tabs.Screen name="historico" options={tab('Histórico', 'time-outline', 'time')} />
      <Tabs.Screen name="minha-bike" options={tab('Minha bike', 'build-outline', 'build')} />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  centerWrap: { flex: 1, alignItems: 'center' },
  centerBtn: {
    width: 64,
    height: 64,
    borderRadius: 32,
    marginTop: -22,
    borderWidth: 5,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
