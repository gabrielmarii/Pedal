export const formatKm = (m: number, digits = 1) =>
  `${(m / 1000).toLocaleString('pt-BR', { minimumFractionDigits: digits, maximumFractionDigits: digits })} km`;

export function formatDuration(totalS: number): string {
  const s = Math.max(0, Math.round(totalS));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  const pad = (n: number) => String(n).padStart(2, '0');
  return h > 0 ? `${h}:${pad(m)}:${pad(sec)}` : `${pad(m)}:${pad(sec)}`;
}

export const formatSpeed = (kmh: number | null) =>
  kmh == null ? '—' : `${kmh.toLocaleString('pt-BR', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} km/h`;

export const formatMeters = (m: number) => `${Math.round(m).toLocaleString('pt-BR')} m`;

export const formatDateTime = (iso: string) =>
  new Date(iso).toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' });
