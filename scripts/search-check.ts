// Kiểm tra ô tìm icon: mỗi từ hay tìm trong data/search-words.json phải ra icon mong đợi trong 3 kết quả đầu.
// Chạy: npm run search:check (sau `npm run icons`, CI chạy trên mọi PR). Đổi icon hay cách xếp hạng có chủ ý thì sửa file JSON.
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import type { Category, IconMeta } from "../src/lib/icon-types.ts";
import { searchIcons } from "../src/lib/search.ts";

const root = path.resolve(import.meta.dirname, "..");
const read = <T>(file: string) => JSON.parse(readFileSync(path.join(root, file), "utf8")) as T;
const metaFile = readdirSync(path.join(root, "public/data")).find((f) => /^meta\..*json$/.test(f));
if (!metaFile) throw new Error("Chưa có public/data/meta.*.json, chạy npm run icons trước");

const icons = read<IconMeta[]>(`public/data/${metaFile}`);
const label = read<Record<string, string> | Category[]>("data/categories.json");
const labelOf = (slug: string) => (Array.isArray(label) ? label.find((c) => c.slug === slug)?.label : label[slug]) ?? slug;

const words = Object.entries(read<Record<string, string>>("data/search-words.json"));
const bad = words.flatMap(([query, want]) => {
  const top = searchIcons(icons, query, labelOf).slice(0, 3).map((i) => i.n);
  return top.includes(want) ? [] : [`- "${query}": cần ${want}, đang ra ${top.join(", ") || "không có gì"}`];
});
if (bad.length) {
  console.error(bad.join("\n"));
  console.error(`search:check: ${bad.length}/${words.length} từ ra sai icon.`);
  process.exit(1);
}
console.log(`search:check: đạt (${words.length} từ)`);
