// Bộ icon 2.5D (nhiều màu, khung 24 x 24). Dữ liệu sinh bởi scripts/icons-2-5d-build.ts, dùng được ở server và client.
import data from "@/generated/icons-2-5d.json";
import { svg25dPath } from "@/lib/icons-25d-path";
import { svgToJsx } from "@/lib/svg-tools";

/** `f` là 1 khi bộ 2D có icon cùng tên. */
export type Icon25d = { n: string; c: string; t: string[]; f?: number };

export const ICONS_25D = data.icons as Icon25d[];
export const CATEGORIES_25D = data.categories;
export const TOTAL_25D = data.total;

const labels = new Map(CATEGORIES_25D.map((c) => [c.slug, c.label]));
export const categoryLabel25d = (slug: string) => labels.get(slug) ?? slug;
export const getIcon25d = (name: string) => ICONS_25D.find((i) => i.n === name) ?? null;

const cache = new Map<string, Promise<string>>();
/** Tải mã SVG (24 x 24). Lỗi mạng thì lần sau tải lại. */
export function loadSvg25d(name: string): Promise<string> {
  let p = cache.get(name);
  if (!p) {
    p = fetch(svg25dPath(name)).then((r) => {
      if (!r.ok) throw new Error(`${name}: ${r.status}`);
      return r.text();
    });
    p.catch(() => cache.delete(name));
    cache.set(name, p);
  }
  return p;
}

/** Component React chép-dán được; giữ thuộc tính của thẻ <svg> gốc (viewBox, fill). */
export function jsx25d(name: string, svg: string, size: number) {
  const [, attrs, body] = /^<svg([^>]*)>([\s\S]*)<\/svg>\s*$/.exec(svg) ?? ["", "", svg];
  const root = attrs.replace(/\s(width|height|xmlns)="[^"]*"/g, "").trim();
  return svgToJsx(name, body, { size, root });
}

export function related25d(icon: Icon25d, limit = 12): Icon25d[] {
  const parts = new Set(icon.n.split("-"));
  const tags = new Set(icon.t);
  return ICONS_25D.filter((i) => i.n !== icon.n)
    .map((i) => ({
      i,
      score: i.n.split("-").filter((p) => parts.has(p)).length * 5 + i.t.filter((t) => tags.has(t)).length * 2 + (i.c === icon.c ? 2 : 0),
    }))
    .filter((x) => x.score > 2)
    .sort((a, b) => b.score - a.score || a.i.n.localeCompare(b.i.n))
    .slice(0, limit)
    .map((x) => x.i);
}
