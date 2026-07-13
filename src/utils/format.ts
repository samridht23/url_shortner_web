export function formatNumber(value: number): string {
  return new Intl.NumberFormat("en").format(value);
}

export function formatDate(value: string): string {
  return new Intl.DateTimeFormat("en", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(value));
}
