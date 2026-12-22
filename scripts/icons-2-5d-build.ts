// Bộ icon 2.5D (nhiều màu, chuyển sắc, khung 24 x 24): icons-2-5d/<tên>.svg + data/icons-2-5d.json (danh mục, tag).
// Chạy trong `npm run icons`. Sinh ra (không commit):
//   public/svg-2-5d/<tên>.svg       file tối ưu, web hiện bằng <img>, cũng là đường dẫn cố định cho người dùng
//   public/icons-2-5d.json          danh sách đầy đủ cho AI và script
//   src/generated/icons-2-5d.json   danh sách cho website (f: 1 là có icon 2D cùng tên)
//   src/generated/icons-2-5d-flat.json  tên có ở cả hai bộ, để trang icon 2D nối sang 2.5D
//   src/generated/icons-2-5d-total.json số icon (cho nút 2D / 2.5D, không kéo theo cả danh sách)
// Id của gradient, filter được gắn tên icon ở đầu, nên chèn nhiều icon vào cùng một trang HTML không bị lẫn màu.
import { mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";
import { optimize } from "svgo";
import { unknownWords } from "./lib/spelling.ts";

const ROOT = path.resolve(import.meta.dirname, "..");
const SRC = path.join(ROOT, "icons-2-5d");
const OUT = path.join(ROOT, "public/svg-2-5d");
const data = JSON.parse(readFileSync(path.join(ROOT, "data/icons-2-5d.json"), "utf8")) as {
  categories: Record<string, string>;
  icons: Record<string, { c: string; t: string[] }>;
};

const errors: string[] = [];
const files = readdirSync(SRC).filter((f) => f.endsWith(".svg")).map((f) => f.slice(0, -4)).sort();
const known = new Set(files);
for (const n of files) if (!data.icons[n]) errors.push(`${n}: có file, chưa có trong data/icons-2-5d.json`);
for (const [n, i] of Object.entries(data.icons)) {
  if (!known.has(n)) errors.push(`${n}: có trong data/icons-2-5d.json, thiếu file`);
  if (!data.categories[i.c]) errors.push(`${n}: danh mục "${i.c}" chưa khai báo`);
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(n)) errors.push(`${n}: tên phải là kebab-case`);
  const bad = [n, ...i.t].flatMap((t) => unknownWords(t));
  if (bad.length) errors.push(`${n}: từ lạ ${bad.join(", ")} (đúng thì thêm vào data/spelling-ok.json)`);
}

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
mkdirSync(path.join(ROOT, "src/generated"), { recursive: true });
let before = 0;
let after = 0;
for (const name of files) {
  const source = readFileSync(path.join(SRC, `${name}.svg`), "utf8");
  if (/<script|<foreignObject|\son[a-z]+=|(?:href|src)="(?!#)|url\((?!#)/i.test(source)) errors.push(`${name}: có script hoặc link ngoài`);
  if (!source.includes('viewBox="0 0 24 24"')) errors.push(`${name}: viewBox phải là 0 0 24 24`);
  const svg = optimize(source, {
    floatPrecision: 3,
    multipass: true,
    plugins: [
      { name: "preset-default", params: { overrides: { cleanupIds: { minify: true } } } },
      { name: "prefixIds", params: { prefix: name, delim: "-" } },
      { name: "removeDimensions" },
    ],
  }).data.replace(/^<svg /, '<svg width="24" height="24" ');
  before += source.length;
  after += svg.length;
  writeFileSync(path.join(OUT, `${name}.svg`), svg);
}
if (errors.length) {
  console.error(errors.map((e) => `- ${e}`).join("\n"));
  process.exit(1);
}

// Icon có bản 2D cùng tên thì hai trang nối qua lại.
const flat = new Set(
  readdirSync(path.join(ROOT, "icons/outline"), { recursive: true, encoding: "utf8" })
    .filter((f) => f.endsWith(".svg"))
    .map((f) => path.basename(f, ".svg")),
);
const order = Object.keys(data.categories);
const icons = files
  .map((n) => ({ n, c: data.icons[n].c, t: data.icons[n].t, ...(flat.has(n) ? { f: 1 } : {}) }))
  .sort((a, b) => order.indexOf(a.c) - order.indexOf(b.c) || a.n.localeCompare(b.n));
const categories = order.map((slug) => ({ slug, label: data.categories[slug], count: icons.filter((i) => i.c === slug).length }));
writeFileSync(path.join(ROOT, "src/generated/icons-2-5d.json"), JSON.stringify({ total: icons.length, categories, icons }));
writeFileSync(path.join(ROOT, "src/generated/icons-2-5d-total.json"), JSON.stringify({ total: icons.length }));
writeFileSync(path.join(ROOT, "src/generated/icons-2-5d-flat.json"), JSON.stringify(files.filter((n) => flat.has(n))));
writeFileSync(
  path.join(ROOT, "public/icons-2-5d.json"),
  JSON.stringify({
    name: "Healing Icons 2.5D",
    license: "MIT",
    viewBox: "0 0 24 24",
    svg: "https://healing-icons.vercel.app/svg-2-5d/{name}.svg",
    categories: categories.map(({ slug, label }) => ({ slug, label })),
    icons: icons.map((i) => ({ name: i.n, category: i.c, tags: i.t })),
  }),
);
console.log(`2.5D: ${icons.length} icon, ${(before / 1048576).toFixed(1)} MB còn ${(after / 1048576).toFixed(1)} MB`);
