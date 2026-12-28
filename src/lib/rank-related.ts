import type { Searchable } from "@/lib/search";

/** Icon liên quan trong cùng một bộ: chung từ trong tên (5), chung tag (2), cùng danh mục (2). Bộ nhỏ thì hạ `minScore` xuống 2. */
export function rankRelated<T extends Searchable>(icons: T[], icon: T, minScore = 3): T[] {
  const parts = new Set(icon.n.split("-"));
  const tags = new Set(icon.t);
  return icons
    .filter((i) => i.n !== icon.n)
    .map((i) => ({
      i,
      score: i.n.split("-").filter((p) => parts.has(p)).length * 5 + i.t.filter((t) => tags.has(t)).length * 2 + (i.c === icon.c ? 2 : 0),
    }))
    .filter((x) => x.score >= minScore)
    .sort((a, b) => b.score - a.score || a.i.n.localeCompare(b.i.n))
    .slice(0, 12)
    .map((x) => x.i);
}
