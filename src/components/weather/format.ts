export function formatDay(date: string, timezone: string, index: number) {
  if (index === 0) return "Today";
  const d = new Date(`${date}T12:00:00Z`);
  return new Intl.DateTimeFormat("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    timeZone: timezone,
  }).format(d);
}

export function formatFullDay(date: string, timezone: string, index: number) {
  if (index === 0) return "Today";
  return formatDay(date, timezone, index);
}

export function formatHour(time: string) {
  const hour = time.slice(11, 13);
  const d = new Date(`2020-01-01T${hour}:00:00Z`);
  return new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    timeZone: "UTC",
  }).format(d);
}

export function formatUpdated(time: string, timezone: string) {
  const d = new Date(time);
  if (Number.isNaN(d.getTime())) return time;
  return new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit",
    weekday: "short",
    timeZone: timezone,
  }).format(d);
}
