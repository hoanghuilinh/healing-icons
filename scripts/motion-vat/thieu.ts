// Danh mục nào còn thiếu icon chưa viết, và icon nào trùng y hệt động tác với icon khác.
//   node --experimental-strip-types scripts/motion-vat/thieu.ts [danh mục,danh mục]
import { readFileSync, readdirSync } from "node:fs";
import path from "node:path";
import { categoryOf } from "./load.ts";
const DIR = path.resolve(import.meta.dirname, "../../motion/vat");
const cats = (process.argv[2] ?? "").split(",").filter(Boolean);
const moves = new Map<string, string[]>(), done = new Set<string>();
for (const f of readdirSync(DIR).filter((f) => f.endsWith(".txt"))) {
  for (const b of readFileSync(path.join(DIR, f), "utf8").split(/\n(?=[a-z0-9])/)) {
    const [head, ...rest] = b.split("\n").filter((l) => l.trim() && !l.startsWith("#"));
    if (!head) continue;
    const name = head.split(/\s/)[0];
    done.add(name);
    const key = rest.filter((l) => !/^\s*@/.test(l)).map((l) => l.trim().replace(/^\S+\s+(\S+>)?/, "")).sort().join("|");
    moves.set(key, [...(moves.get(key) ?? []), name]);
  }
}
const miss = [...categoryOf].filter(([n, c]) => !done.has(n) && (!cats.length || cats.includes(c))).map(([n]) => n);
console.log(`Đã viết ${done.size}. Còn thiếu ${miss.length}: ${miss.slice(0, 80).join(", ")}${miss.length > 80 ? " ..." : ""}`);
const dup = [...moves.values()].filter((v) => v.length > 1 && v.some((n) => !cats.length || cats.includes(categoryOf.get(n) ?? ""))).sort((a, b) => b.length - a.length);
console.log(`Nhóm trùng y hệt động tác: ${dup.length}`);
for (const d of dup.slice(0, 40)) console.log(`  ${d.length}: ${d.slice(0, 12).join(", ")}`);
