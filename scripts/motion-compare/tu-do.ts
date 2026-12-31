// Dựng trang so hai bản chuyển động: trong khung (motion/ky) và tự do (motion/ky-td).
//   node --experimental-strip-types --no-warnings scripts/motion-compare/tu-do.ts <thư mục ra>
import fs from "node:fs";
import path from "node:path";
import nodeModule from "node:module";
const { stripTypeScriptTypes } = nodeModule as unknown as { stripTypeScriptTypes: (s: string) => string };
const R = path.resolve(import.meta.dirname, "../.."), O = process.argv[2];
const THU_TU = ["rocket", "paper-plane", "trash", "bell", "house", "star", "balloon", "upload", "gift", "user-lock"];
const hang = (n: string) => THU_TU.indexOf(n) + 1 || 99;
const ten = fs.readdirSync(R + "/motion/ky-td").filter((f) => !f.startsWith("_")).map((f) => f.slice(0, -4)).sort((a, b) => hang(a) - hang(b));
const icons = await Promise.all(ten.map(async (n) => {
  const [ky, td] = await Promise.all(["ky", "ky-td"].map(async (d) => (await import(`${R}/motion/${d}/${n}.mjs`)).default));
  return { n, ve: ky.ve, ky: { spec: ky.spec, y: ky.y }, td: { spec: td.spec, y: td.y } };
}));
fs.mkdirSync(O + "/js", { recursive: true });
fs.writeFileSync(O + "/icons.json", "[\n" + icons.map((i) => JSON.stringify(i)).join(",\n") + "\n]\n");
for (const f of ["motion-core", "motion-runtime"]) fs.writeFileSync(`${O}/js/${f}.js`, stripTypeScriptTypes(fs.readFileSync(`${R}/src/lib/${f}.ts`, "utf8")).replace(/from "\.\/(motion-[a-z]+)(\.ts)?"/g, 'from "./$1.js"').replace(/import SPRINGS from .*;/, "const SPRINGS = {};"));
fs.copyFileSync(import.meta.dirname + "/tu-do.html", O + "/index.html");
console.log(icons.length + " icon");
