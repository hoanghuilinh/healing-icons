/* eslint-disable @typescript-eslint/no-require-imports */
// In mọi icon phải kiểm lại khi sửa file dùng chung: file đổi so với một commit (hoặc tên nêu thẳng) và mọi icon nhập từ chúng.
//   node scripts/motion-vat/nhap-tu.cjs <commit>      hoặc      node scripts/motion-vat/nhap-tu.cjs --ten filter-minus,tabs-plus
const fs = require("fs"), path = require("path"), { execFileSync } = require("child_process");
const R = path.resolve(__dirname, "../.."), KY = path.join(R, "motion/ky"), [a, b] = process.argv.slice(2);
const doi = new Set(a === "--ten" ? b.split(",") : execFileSync("git", ["diff", "--name-only", a, "--", "motion/ky"], { cwd: R, encoding: "utf8" }).split("\n").filter(Boolean).map((f) => path.basename(f, ".mjs")));
const nhap = fs.readdirSync(KY).filter((f) => f.endsWith(".mjs")).map((f) => [f.slice(0, -4), [...fs.readFileSync(path.join(KY, f), "utf8").matchAll(/from "\.\/([\w-]+)\.mjs"/g)].map((m) => m[1])]);
for (let n = -1; n !== doi.size; ) { n = doi.size; for (const [t, tu] of nhap) if (tu.some((x) => doi.has(x))) doi.add(t); }
console.log([...doi].filter((x) => !x.startsWith("_") && fs.existsSync(path.join(KY, x + ".mjs"))).sort().join("\n"));
