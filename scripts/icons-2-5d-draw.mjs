// Vẽ icon 2.5D ngay trong repo, không cần công cụ vẽ bên ngoài.
//   npm run icons:2-5d -- rabbit trophy            vẽ vào icons-2-5d/ (tên đã có file thì bỏ qua, thêm --force để vẽ lại)
//   npm run icons:2-5d -- --all --out /tmp/thu     vẽ mọi công thức ra thư mục khác để xem thử
//   npm run icons:2-5d -- arrow-down-right         tên không có công thức: dựng khối từ nét của bản 2D cùng tên
// Vẽ xong phải nhìn lại bằng mắt (cỡ lớn, 32 và 24 px, nền sáng và tối), rồi thêm dòng danh mục + tag vào data/icons-2-5d.json.
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import { make } from "./icon-2-5d/kit.mjs";
import { recipes } from "./icon-2-5d/recipes.mjs";
import { has2d, solid } from "./icon-2-5d/solid.mjs";

const args = process.argv.slice(2);
const at = args.indexOf("--out");
const out = at < 0 ? path.resolve(import.meta.dirname, "../icons-2-5d") : path.resolve(args[at + 1]);
const names = args.includes("--all") ? Object.keys(recipes) : args.filter((a, i) => !a.startsWith("--") && (at < 0 || i !== at + 1));
if (!names.length) {
  console.log(`Ghi tên icon cần vẽ, hoặc --all. Đang có ${Object.keys(recipes).length} công thức: ${Object.keys(recipes).join(", ")}`);
  process.exit(1);
}
const unknown = names.filter((n) => !recipes[n] && !has2d(n));
if (unknown.length) throw new Error(`Không có công thức và không có bản 2D: ${unknown.join(", ")}`);
mkdirSync(out, { recursive: true });
const count = { recipe: 0, solid: 0, skip: 0 };
for (const n of names) {
  const file = path.join(out, `${n}.svg`);
  if (existsSync(file) && !args.includes("--force")) {
    count.skip++;
    continue;
  }
  writeFileSync(file, recipes[n] ? make(recipes[n]) : solid(n));
  count[recipes[n] ? "recipe" : "solid"]++;
}
console.log(`Vẽ theo công thức ${count.recipe}, dựng từ nét 2D ${count.solid}, bỏ qua vì đã có file ${count.skip}. Thư mục: ${out}`);
