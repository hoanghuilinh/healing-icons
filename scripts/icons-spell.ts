// Soát chính tả tên icon và tag (data/tags.json). Từ riêng, viết tắt đúng: thêm vào data/spelling-ok.json.
// Chạy: npm run icons:spell (CI chạy trên mọi PR). Có từ lạ thì thoát với mã 1.
import { readFileSync } from "node:fs";
import path from "node:path";
import { suggestWord, unknownWords } from "./lib/spelling.ts";

const tags = JSON.parse(readFileSync(path.resolve(import.meta.dirname, "../data/tags.json"), "utf8")) as Record<string, string[]>;
const bad = new Map<string, Set<string>>();
const good = new Set<string>();
for (const [name, list] of Object.entries(tags))
  for (const text of [name, ...list]) {
    const unknown = unknownWords(text);
    for (const w of text.toLowerCase().split(/[^a-z]+/)) if (!unknown.includes(w)) good.add(w);
    for (const w of unknown) bad.set(w, (bad.get(w) ?? new Set()).add(text === name ? `tên ${name}` : `tag của ${name}`));
  }
for (const [w, where] of bad) {
  const hint = suggestWord(w, good);
  console.error(`- ${w}${hint ? ` (có phải ${hint}?)` : ""}: ${[...where].slice(0, 3).join(", ")}${where.size > 3 ? ` và ${where.size - 3} chỗ nữa` : ""}`);
}
if (bad.size) {
  console.error(`icons:spell: ${bad.size} từ lạ. Sai chính tả thì sửa; từ đúng thì thêm vào data/spelling-ok.json.`);
  process.exit(1);
}
console.log(`icons:spell: đạt (${Object.keys(tags).length} icon)`);
