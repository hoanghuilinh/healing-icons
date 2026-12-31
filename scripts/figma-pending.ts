// Ghi icon đã sửa trong repo mà file Figma chưa sửa theo vào data/figma-pending.json.
// icons:import đọc danh sách này: nếu Figma vẫn xuất hình cũ thì giữ bản trong repo và báo, không để bản sửa bị mất.
//   npm run icons:pending -- <commit ngay trước khi sửa> <style/tên> <style/tên>...
// Khi Figma đã có hình giống repo, icons:import -- ... --apply tự bỏ icon đó khỏi danh sách.
import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { bodyHash, normalizeSvg } from "./lib/svg-normalize.ts";
import { toFrame } from "./lib/svg-scale.ts";

const FILE = path.resolve(import.meta.dirname, "../data/figma-pending.json");
const [rev, ...keys] = process.argv.slice(2);
if (!rev || !keys.length) {
  console.error("Cách dùng: npm run icons:pending -- <commit ngay trước khi sửa> <style/tên>...");
  process.exit(1);
}
const git = (...a: string[]) => execFileSync("git", a, { encoding: "utf8", maxBuffer: 1 << 26 });
const files = git("ls-tree", "-r", "--name-only", rev, "--", "icons").split("\n");
const now = git("ls-files", "--", "icons").split("\n");
const pending = JSON.parse(readFileSync(FILE, "utf8")) as Record<string, string | null>;
for (const key of keys) {
  const [style, name] = key.split("/");
  const find = (l: string[]) => l.find((f) => f.startsWith(`icons/${style}/`) && f.endsWith(`/${name}.svg`));
  if (!find(now)) throw new Error(`Không có icon ${key} trong icons/`);
  if (key in pending) continue; // giữ dấu của hình cũ nhất: đó là hình Figma đang có
  const old = find(files);
  pending[key] = old ? bodyHash(normalizeSvg(toFrame(git("show", `${rev}:${old}`)).svg, name).body) : null; // null: Figma chưa có icon này
}
writeFileSync(FILE, JSON.stringify(Object.fromEntries(Object.entries(pending).sort()), null, 1) + "\n");
console.log(`icons:pending: ${Object.keys(pending).length} icon chờ sửa trong Figma`);
