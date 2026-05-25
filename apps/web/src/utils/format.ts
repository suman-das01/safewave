export function formatDuration(totalSeconds: number) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${seconds.toString().padStart(2, '0')}`;
}

export function formatCompactNumber(value: number) {
  return new Intl.NumberFormat('en', { notation: 'compact' }).format(value);
}