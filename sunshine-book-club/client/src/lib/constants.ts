export const MEMBER_NAMES = [
  "Rachel",
  "Catherine", 
  "Vicky",
  "Sarah",
  "Jane L",
  "Jane M",
  "Elaine",
  "Kirsty",
] as const;

export const STATUS_LABELS: Record<string, string> = {
  upcoming: "Upcoming",
  current: "Current Read",
  completed: "Completed",
};

export const STATUS_COLORS: Record<string, string> = {
  upcoming: "status-upcoming",
  current: "status-current",
  completed: "status-completed",
};

export function formatRadianceScore(score: number | null | undefined): string {
  if (score === null || score === undefined) return "—";
  return score.toFixed(1);
}

export function getSunBeams(count: number): string {
  return "☀️".repeat(count);
}

export function getOpenLibraryCoverUrl(coverId: number | null, size: "S" | "M" | "L" = "M"): string | null {
  if (!coverId) return null;
  return `https://covers.openlibrary.org/b/id/${coverId}-${size}.jpg`;
}
