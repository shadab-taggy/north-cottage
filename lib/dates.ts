import { CONFIG } from "./data";

export const iso = (d: Date) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
export const parse = (s: string) => {
  const [y, m, d] = s.split("-").map(Number);
  return new Date(y, m - 1, d);
};
export const nice = (d: Date) => d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
export const fmt = (n: number) => CONFIG.currency + n.toLocaleString("en-GB");
export const nightsBetween = (a: Date, b: Date) => Math.round((b.getTime() - a.getTime()) / 864e5);

export const blockedSet = (() => {
  const set = new Set<string>();
  for (const [a, b] of CONFIG.blocked)
    for (const d = parse(a); d <= parse(b); d.setDate(d.getDate() + 1)) set.add(iso(d));
  return set;
})();

export function rangeBlocked(a: Date, b: Date) {
  for (const d = new Date(a); d < b; d.setDate(d.getDate() + 1)) if (blockedSet.has(iso(d))) return true;
  return false;
}
