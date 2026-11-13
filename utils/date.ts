const shortMonths = [
  "jan",
  "fev",
  "mar",
  "abr",
  "mai",
  "jun",
  "jul",
  "ago",
  "set",
  "out",
  "nov",
  "dez",
];

export function formatDate(date: string) {
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(date));
}

export function formatDateShort(date: string) {
  const parsed = new Date(date);
  const day = String(parsed.getUTCDate()).padStart(2, "0");
  const month = shortMonths[parsed.getUTCMonth()];
  const year = parsed.getUTCFullYear();

  return `${day} ${month} ${year}`;
}
