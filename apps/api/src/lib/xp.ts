export const XP_PER_CORRECT: Record<string, number> = {
  beginner: 10,
  intermediate: 20,
  expert: 30,
};

export const LEVEL_THRESHOLDS = [
  { name: "Novice", min: 0, max: 100 },
  { name: "Beginner", min: 101, max: 300 },
  { name: "Intermediate", min: 301, max: 700 },
  { name: "Advanced", min: 701, max: 1500 },
  { name: "Expert", min: 1501, max: Infinity },
] as const;

export function getLevel(xp: number): string {
  const found = LEVEL_THRESHOLDS.find((l) => xp >= l.min && xp <= l.max);
  return found?.name ?? "Expert";
}
