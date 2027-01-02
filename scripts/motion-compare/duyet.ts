// Dựng trang duyệt chuyển động: chia theo đợt, mỗi 25 icon một file dữ liệu, chỉ tải phần đang xem. Nút Đạt / Cần sửa lưu vào db của artifact.
//   node --experimental-strip-types --no-warnings scripts/motion-compare/duyet.ts <thư mục ra>
import fs from "node:fs";
import path from "node:path";
import nodeModule from "node:module";
const { stripTypeScriptTypes } = nodeModule as unknown as { stripTypeScriptTypes: (s: string) => string };
const R = path.resolve(import.meta.dirname, "../.."), O = process.argv[2], D = import.meta.dirname, MOI = 25;
const ten = (s: string) => [...s.matchAll(/"([a-z0-9-]+)"/g)].map((m) => m[1]);
const trang = fs.readFileSync(D + "/trang.js", "utf8"), chuan = ten(/const CHUAN = \[([\s\S]*?)\];/.exec(trang)![1]);
const luot = /const LUOT = \[\n([\s\S]*?)\n\];/.exec(trang)![1].split("\n").map(ten);
const dot: { id: string; ten: string; icons: string[] }[] = luot.map((l, i) => ({ id: String(i + 1), ten: `Đợt ${i + 1}`, icons: l }));
const { xong, noiDung } = JSON.parse(fs.readFileSync(D + "/duyet.json", "utf8")) as { xong: Record<string, number[]>; noiDung: Record<string, string> };
const plan = fs.readFileSync(R + "/.claude/skills/icon-motion/ke-hoach.md", "utf8");
for (const [k, nhom] of Object.entries(xong)) {
  const dong = plan.split(`### Đợt ${k}\n`)[1].split("\n###")[0].split("\n");
  dot.push({ id: k, ten: `Đợt ${k}`, icons: nhom.flatMap((n) => dong.find((d) => d.startsWith(`${n}. `))!.slice(`${n}. `.length).split(", ")) });
}
// Tổng cần làm: mọi icon outline, trừ loader đến loader-6 (Linh cố ý để trống).
const tong = new Set((fs.readdirSync(R + "/icons/outline", { recursive: true }) as string[]).filter((f) => f.endsWith(".svg")).map((f) => path.basename(f, ".svg")).filter((n) => !/^loader(-\d)?$/.test(n))).size;
dot.reverse().push({ id: "dau", ten: "35 icon đầu", icons: chuan });
fs.rmSync(O, { recursive: true, force: true }); fs.mkdirSync(O + "/js", { recursive: true }); fs.mkdirSync(O + "/du-lieu");
const muc = [];
for (const d of dot) {
  const icons = await Promise.all(d.icons.map(async (n) => {
    const ky = (await import(`${R}/motion/ky/${n}.mjs`)).default, f = `${R}/motion/ky-td/${n}.mjs`, td = fs.existsSync(f) ? (await import(f)).default : null;
    return { n, ve: ky.ve, ky: { y: ky.y, spec: ky.spec }, ...(td && { td: { y: td.y, spec: td.spec } }) };
  }));
  const file = [];
  for (let i = 0; i < icons.length; i += MOI) { const f = `du-lieu/${d.id}-${i / MOI + 1}.json`; file.push(f); fs.writeFileSync(`${O}/${f}`, "[\n" + icons.slice(i, i + MOI).map((x) => JSON.stringify(x)).join(",\n") + "\n]\n"); }
  muc.push({ ...d, du: icons.filter((x) => "td" in x).length, noi: noiDung[d.id] ?? "", moi: MOI, file });
}
fs.writeFileSync(O + "/muc.json", "[\n" + muc.map((m) => JSON.stringify(m)).join(",\n") + "\n]\n");
for (const f of ["motion-core", "motion-runtime"]) fs.writeFileSync(`${O}/js/${f}.js`, stripTypeScriptTypes(fs.readFileSync(`${R}/src/lib/${f}.ts`, "utf8")).replace(/from "\.\/(motion-[a-z]+)(\.ts)?"/g, 'from "./$1.js"').replace(/import SPRINGS from .*;/, "const SPRINGS = {};"));
const icon = (p: string) => /<svg[^>]*>([\s\S]*)<\/svg>/.exec(fs.readFileSync(`${R}/icons/outline/${p}.svg`, "utf8"))![1].replace(/#000|black/g, "currentColor");
fs.writeFileSync(O + "/index.html", fs.readFileSync(D + "/duyet.html", "utf8").replace("<!--tong-->", String(tong)).replace(/<!--icon:([a-z/-]+)-->/g, (_, p) => `<svg viewBox="0 0 24 24" class="size-4" aria-hidden="true">${icon(p)}</svg>`));
fs.copyFileSync(D + "/duyet.js", O + "/js/duyet.js");
console.log(muc.map((m) => `${m.ten}: ${m.icons.length}`).join(", "));
