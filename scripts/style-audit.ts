// Tìm icon có một style vẽ khác hẳn các style còn lại (loader-6 Outline Duo từng là hai vòng tròn trong khi ba style kia là một cung, 22/12/2026).
//   npm run icons:style-audit             sau npm run icons; ghi reports/style-audit.json (không commit), khoảng 20 giây
// Cách so: scripts/lib/style-gaps.ts.
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import type { StyleId } from "../src/lib/icon-types.ts";
import { GAP_LABEL, GAP_LIMIT, styleGaps, type Gaps } from "./lib/style-gaps.ts";

const ROOT = path.resolve(import.meta.dirname, "..");
const { icons } = JSON.parse(readFileSync(path.join(ROOT, "public/icons.json"), "utf8")) as { icons: { name: string; category: string; styles: StyleId[] }[] };
const body = (s: string, name: string) => readFileSync(path.join(ROOT, "public/svg", s, `${name}.svg`), "utf8").replace(/^<svg[^>]*>|<\/svg>\s*$/g, "");
const res: ({ name: string; category: string } & Gaps)[] = [];
for (let i = 0; i < icons.length; i += 32)
  res.push(...(await Promise.all(icons.slice(i, i + 32).map(async ({ name, category, styles }) => ({ name, category, ...(await styleGaps(Object.fromEntries(styles.map((s) => [s, body(s, name)])))) })))));
writeFileSync(path.join(ROOT, "reports/style-audit.json"), JSON.stringify(res));
for (const k of Object.keys(GAP_LABEL) as (keyof Gaps)[]) {
  const s = res.filter((r) => r[k] > GAP_LIMIT).sort((a, b) => b[k] - a[k]);
  console.log(`${k} (${GAP_LABEL[k]}): ${s.length} icon trên ${GAP_LIMIT}: ${s.map((r) => `${r.name} ${r[k]}`).join(", ")}`);
}
