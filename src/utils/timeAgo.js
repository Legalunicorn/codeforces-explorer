const HOUR = 60 * 60 * 1000;
const DAY = 24 * HOUR;

const formatter = new Intl.RelativeTimeFormat("en");

/** For example "just now", "5 hours ago" or "3 days ago". */
export function timeAgo(time, now = Date.now()) {
  const elapsed = now - time;
  if (elapsed < HOUR) return "just now";
  if (elapsed < DAY)
    return formatter.format(-Math.floor(elapsed / HOUR), "hour");
  return formatter.format(-Math.floor(elapsed / DAY), "day");
}
