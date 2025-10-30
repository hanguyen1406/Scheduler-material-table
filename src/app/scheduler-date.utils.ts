export function startOfDay(d: Date): Date {
  const x = new Date(d);
  x.setHours(0,0,0,0);
  return x;
}

export function addDays(d: Date, n: number): Date {
  const x = new Date(d);
  x.setDate(x.getDate() + n);
  return x;
}

export function fmtKey(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
}

export function fmtLabel(d: Date): string {
  return d.toLocaleDateString(undefined, { weekday: 'short', day: '2-digit', month: 'short' });
}

export function daysBetweenInclusive(a: Date, b: Date): number {
  const A = startOfDay(a).getTime();
  const B = startOfDay(b).getTime();
  return Math.abs(Math.round((B - A) / 86400000)) + 1;
}
