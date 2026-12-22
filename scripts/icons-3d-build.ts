// Bộ icon 3D: icons-3d/<style>/<tên>.webp (1024, chụp bằng scripts/icons-3d-render.mjs) + data/icons-3d.json.
// Chạy trong `npm run icons`. Sinh ra (không commit):
//   public/img-3d/<style>/<tên>.webp       ảnh 1024
//   public/img-3d/<style>/256/<tên>.webp   ảnh nhỏ cho lưới
//   public/img-3d/<style>/front/…          như trên, góc nhìn thẳng (icon có "front": true)
//   public/icons-3d.json, src/generated/icons-3d.json, src/generated/icons-3d-total.json
import { copyFileSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";
import { unknownWords } from "./lib/spelling.ts";

const ROOT = path.resolve(import.meta.dirname, "..");
const OUT = path.join(ROOT, "public/img-3d");
const data = JSON.parse(readFileSync(path.join(ROOT, "data/icons-3d.json"), "utf8")) as {
  styles: Record<string, string>;
  categories: Record<string, string>;
  icons: Record<string, { id: number; c: string; t: string[]; front?: boolean }>;
};
const styles = Object.keys(data.styles);
const names = Object.keys(data.icons);
const fronts = names.filter((n) => data.icons[n].front);
const sets = styles.flatMap((s) => [
  { dir: s, names },
  { dir: `${s}/front`, names: fronts },
]);

const errors: string[] = [];
const ids = new Map<number, string>();
for (const [n, i] of Object.entries(data.icons)) {
  if (!data.categories[i.c]) errors.push(`${n}: danh mục "${i.c}" chưa khai báo`);
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(n)) errors.push(`${n}: tên phải là kebab-case`);
  if (ids.has(i.id)) errors.push(`${n}: trùng id ${i.id} với ${ids.get(i.id)}`);
  ids.set(i.id, n);
  const bad = [n, ...i.t].flatMap((t) => unknownWords(t));
  if (bad.length) errors.push(`${n}: từ lạ ${bad.join(", ")} (đúng thì thêm vào data/spelling-ok.json)`);
}
for (const s of sets) {
  const have = new Set(readdirSync(path.join(ROOT, "icons-3d", s.dir)).filter((f) => f !== "front"));
  for (const n of s.names) if (!have.delete(`${n}.webp`)) errors.push(`${n}: thiếu ảnh ${s.dir} (chạy npm run icons:3d)`);
  for (const f of have) errors.push(`icons-3d/${s.dir}/${f}: không có trong data/icons-3d.json`);
}
if (errors.length) {
  console.error(errors.slice(0, 20).map((e) => `- ${e}`).join("\n") + (errors.length > 20 ? `\n… và ${errors.length - 20} lỗi nữa` : ""));
  process.exit(1);
}

rmSync(OUT, { recursive: true, force: true });
let bytes = 0;
for (const { dir: s, names } of sets) {
  mkdirSync(path.join(OUT, s, "256"), { recursive: true });
  await Promise.all(
    names.map(async (n) => {
      const src = path.join(ROOT, "icons-3d", s, `${n}.webp`);
      copyFileSync(src, path.join(OUT, s, `${n}.webp`));
      const small = await sharp(src).resize(256).webp({ quality: 86 }).toFile(path.join(OUT, s, "256", `${n}.webp`));
      bytes += statSync(src).size + small.size;
    }),
  );
}

const order = Object.keys(data.categories);
const icons = names
  .map((n) => ({ n, ...data.icons[n] }))
  .sort((a, b) => order.indexOf(a.c) - order.indexOf(b.c) || a.n.localeCompare(b.n));
const categories = order.map((slug) => ({ slug, label: data.categories[slug], count: icons.filter((i) => i.c === slug).length }));
mkdirSync(path.join(ROOT, "src/generated"), { recursive: true });
writeFileSync(path.join(ROOT, "src/generated/icons-3d.json"), JSON.stringify({ total: icons.length, categories, icons }));
writeFileSync(path.join(ROOT, "src/generated/icons-3d-total.json"), JSON.stringify({ total: icons.length }));
writeFileSync(
  path.join(ROOT, "public/icons-3d.json"),
  JSON.stringify({
    name: "Healing Icons 3D",
    license: "MIT",
    size: 1024,
    styles: styles.map((slug) => ({ slug, label: data.styles[slug] })),
    image: "https://healing-icons.vercel.app/img-3d/{style}/{name}.webp",
    thumbnail: "https://healing-icons.vercel.app/img-3d/{style}/256/{name}.webp",
    front: "https://healing-icons.vercel.app/img-3d/{style}/front/{name}.webp",
    categories: categories.map(({ slug, label }) => ({ slug, label })),
    icons: icons.map((i) => ({ name: i.n, category: i.c, tags: i.t, ...(i.front && { front: true }) })),
  }),
);
console.log(`3D: ${icons.length} icon x ${styles.length} phong cách, ${(bytes / 1048576).toFixed(1)} MB`);
