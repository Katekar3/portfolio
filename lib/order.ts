// Ordering helpers for the home page. They sort the data themselves,
// so nothing in lib/projects.ts has to change.

const TIER_RANK: Record<string, number> = {
  flagship: 0,
  solid: 1,
  foundation: 2,
  upcoming: 3,
};

// Oldest to newest, but in-progress projects always go last ("ongoing").
export function byTimeline<T extends { date: string; status: string }>(
  items: readonly T[],
): T[] {
  return [...items].sort((a, b) => {
    const ao = a.status === "in-progress" ? 1 : 0;
    const bo = b.status === "in-progress" ? 1 : 0;
    if (ao !== bo) return ao - bo;
    return a.date.localeCompare(b.date);
  });
}

// Flagship first, then solid, foundation, upcoming. Newest first inside a tier.
export function byRank<T extends { date: string; tier: string; status?: string }>(
  items: readonly T[],
): T[] {
  return [...items].sort((a, b) => {
    const diff = (TIER_RANK[a.tier] ?? 9) - (TIER_RANK[b.tier] ?? 9);
    if (diff !== 0) return diff;
    // inside a tier, finished work goes above in-progress work
    const ao = a.status === "in-progress" ? 1 : 0;
    const bo = b.status === "in-progress" ? 1 : 0;
    if (ao !== bo) return ao - bo;
    return b.date.localeCompare(a.date);
  });
}

export function statusLabel(status: string): string {
  if (status === "completed") return "Shipped";
  if (status === "in-progress") return "In progress";
  return "Upcoming";
}
