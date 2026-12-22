// Bộ 2D là bộ gốc: 2.5D và 3D dùng đúng danh sách và thứ tự danh mục của data/categories.json, thêm một nhóm "More"
// cho hình không khớp danh mục nào. Icon trùng tên với bản 2D phải nằm cùng danh mục; trùng tên nhưng là vật khác
// thì ghi lý do vào "differs" trong file dữ liệu của bộ đó.
import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dirname, "../..");

export const MORE = "more";
const core = JSON.parse(readFileSync(path.join(ROOT, "data/categories.json"), "utf8")) as Record<string, string>;
export const labels: Record<string, string> = {
  ...Object.fromEntries(Object.entries(core).filter(([slug]) => slug !== "no-category")),
  [MORE]: "More",
};
export const order = Object.keys(labels);

const fix = JSON.parse(readFileSync(path.join(ROOT, "data/category-fix.json"), "utf8")) as Record<string, string>;
/** Tên icon 2D sang danh mục của nó. */
export const flat = new Map(
  readdirSync(path.join(ROOT, "icons/outline"), { recursive: true, encoding: "utf8" })
    .filter((f) => f.endsWith(".svg"))
    .map((f) => {
      const name = path.basename(f, ".svg");
      return [name, fix[name] ?? path.basename(path.dirname(f))] as const;
    }),
);

export function checkCategories(icons: Record<string, { c: string }>, differs: Record<string, string>): string[] {
  const errors: string[] = [];
  for (const [n, { c }] of Object.entries(icons)) {
    if (!labels[c]) errors.push(`${n}: danh mục "${c}" không có trong data/categories.json`);
    else if (flat.has(n) && flat.get(n) !== c && !differs[n]) errors.push(`${n}: bản 2D ở "${flat.get(n)}", đang ở "${c}" (vật khác thì ghi lý do vào "differs")`);
  }
  for (const n of Object.keys(differs)) if (!icons[n] || !flat.has(n)) errors.push(`differs: ${n} không còn trùng tên với bản 2D`);
  return errors;
}

/** Danh mục có icon, theo thứ tự của bộ 2D. */
export const countCategories = (icons: { c: string }[]) =>
  order.map((slug) => ({ slug, label: labels[slug], count: icons.filter((i) => i.c === slug).length })).filter((c) => c.count);
