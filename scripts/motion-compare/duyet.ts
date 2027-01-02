// Dựng trang duyệt chuyển động: chia theo đợt, mỗi 25 icon một file dữ liệu, chỉ tải phần đang xem. Nút Đạt / Cần sửa lưu vào db của artifact.
//   node --experimental-strip-types --no-warnings scripts/motion-compare/duyet.ts <thư mục ra>
import fs from "node:fs";
import path from "node:path";
import nodeModule from "node:module";
import { spawn } from "node:child_process";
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
// Làm bù bản tự do cho icon cũ: nhóm chưa soát xong thì chưa đưa bản tự do lên trang.
const bu = fs.readFileSync(R + "/.claude/skills/icon-motion/lam-bu-tu-do.md", "utf8"), buXong = new Set([...bu.matchAll(/^\| (\d+) \| xong/gm)].map((m) => m[1]));
const chuaSoat = new Set([...bu.split("## Ý bản tự do")[0].matchAll(/^(\d+)\. (.+)$/gm)].filter((m) => !buXong.has(m[1])).flatMap((m) => m[2].split(", ")));
const coTd = (n: string) => !chuaSoat.has(n) && fs.existsSync(`${R}/motion/ky-td/${n}.mjs`);
// Đọc 1.400 icon mất vài phút, nên chia các đợt cho 3 tiến trình con (--phan <i>/<tổng>), xong mới ghép.
const phan = process.argv[3] === "--phan" ? process.argv[4].split("/").map(Number) : null, SO = 3;
if (!phan) {
  fs.rmSync(O, { recursive: true, force: true }); fs.mkdirSync(O + "/js", { recursive: true }); fs.mkdirSync(O + "/du-lieu");
  await Promise.all(Array.from({ length: SO }, (_, i) => new Promise<void>((ok, hong) => spawn(process.execPath, [...process.execArgv, process.argv[1], O, "--phan", `${i}/${SO}`], { stdio: "inherit" }).on("exit", (m) => (m ? hong(new Error(`phần ${i} lỗi ${m}`)) : ok())))));
}
const muc = [];
for (const [i, d] of dot.entries()) {
  const file = Array.from({ length: Math.ceil(d.icons.length / MOI) }, (_, k) => `du-lieu/${d.id}-${k + 1}.json`);
  if (!phan) { muc.push({ ...d, du: d.icons.filter((n) => coTd(n)).length, noi: noiDung[d.id] ?? "", moi: MOI, file }); continue; }
  if (i % phan[1] !== phan[0]) continue;
  const icons = [];
  for (const n of d.icons) {
    const ky = (await import(`${R}/motion/ky/${n}.mjs`)).default, f = `${R}/motion/ky-td/${n}.mjs`, td = coTd(n) ? (await import(f)).default : null;
    // Bản tự do có thể có bộ hình riêng: chỉ ghi style khác bản trong khung.
    const veTd = td && Object.fromEntries(Object.entries(td.ve).filter(([k, v]) => v !== ky.ve[k]));
    icons.push({ n, ve: ky.ve, ky: { y: ky.y, spec: ky.spec }, ...(td && { td: { y: td.y, spec: td.spec, ...(Object.keys(veTd!).length && { ve: veTd }) } }) });
  }
  file.forEach((f, k) => fs.writeFileSync(`${O}/${f}`, "[\n" + icons.slice(k * MOI, (k + 1) * MOI).map((x) => JSON.stringify(x)).join(",\n") + "\n]\n"));
}
if (phan) process.exit(0);
fs.writeFileSync(O + "/muc.json", "[\n" + muc.map((m) => JSON.stringify(m)).join(",\n") + "\n]\n");
for (const f of ["motion-core", "motion-runtime"]) fs.writeFileSync(`${O}/js/${f}.js`, stripTypeScriptTypes(fs.readFileSync(`${R}/src/lib/${f}.ts`, "utf8")).replace(/from "\.\/(motion-[a-z]+)(\.ts)?"/g, 'from "./$1.js"').replace(/import SPRINGS from .*;/, "const SPRINGS = {};"));
const icon = (p: string) => /<svg[^>]*>([\s\S]*)<\/svg>/.exec(fs.readFileSync(`${R}/icons/outline/${p}.svg`, "utf8"))![1].replace(/#000|black/g, "currentColor");
fs.writeFileSync(O + "/index.html", fs.readFileSync(D + "/duyet.html", "utf8").replace("<!--tong-->", String(tong)).replace(/<!--icon:([a-z/-]+)-->/g, (_, p) => `<svg viewBox="0 0 24 24" class="size-4" aria-hidden="true">${icon(p)}</svg>`));
fs.copyFileSync(D + "/duyet.js", O + "/js/duyet.js");
console.log(muc.map((m) => `${m.ten}: ${m.icons.length}`).join(", "));
