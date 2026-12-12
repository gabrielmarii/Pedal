import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { useSQLiteContext } from 'expo-sqlite';

export interface Colors {
  bg: string;
  surface: string;
  surfaceAlt: string;
  border: string;
  text: string;
  textMuted: string;
  primary: string;
  primaryText: string;
  danger: string;
  warning: string;
}

const dark: Colors = {
  bg: '#0B0D0C',
  surface: '#141817',
  surfaceAlt: '#1C2120',
  border: '#262C2A',
  text: '#F2F5F4',
  textMuted: '#8D9A95',
  primary: '#10B981',
  primaryText: '#03130D',
  danger: '#F0524F',
  warning: '#F5B53D',
};

const light: Colors = {
  bg: '#F4F7F6',
  surface: '#FFFFFF',
  surfaceAlt: '#E9EFED',
  border: '#D5DEDB',
  text: '#0E1513',
  textMuted: '#5B6B66',
  primary: '#059669',
  primaryText: '#FFFFFF',
  danger: '#D93B38',
  warning: '#C98A0B',
};

export const radius = { sm: 10, md: 16, lg: 24, pill: 999 };
export const spacing = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32 };

export type ThemeMode = 'dark' | 'light';

interface ThemeCtx {
  mode: ThemeMode;
  colors: Colors;
  setMode: (m: ThemeMode) => Promise<void>;
}

const Ctx = createContext<ThemeCtx>({ mode: 'dark', colors: dark, setMode: async () => {} });

/** Tema escuro é o padrão; a escolha do usuário fica salva na tabela settings (local). */
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const db = useSQLiteContext();
  const [mode, setModeState] = useState<ThemeMode>('dark');

  useEffect(() => {
    db.getFirstAsync<{ value: string }>("SELECT value FROM settings WHERE key = 'theme'")
      .then((r) => {
        if (r?.value === 'light' || r?.value === 'dark') setModeState(r.value);
      })
      .catch(() => {});
  }, [db]);

  const setMode = useCallback(
    async (m: ThemeMode) => {
      setModeState(m);
      await db.runAsync(
        "INSERT INTO settings (key, value) VALUES ('theme', ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value",
        [m],
      );
    },
    [db],
  );

  const value = useMemo(
    () => ({ mode, colors: mode === 'dark' ? dark : light, setMode }),
    [mode, setMode],
  );
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useTheme = () => useContext(Ctx);
