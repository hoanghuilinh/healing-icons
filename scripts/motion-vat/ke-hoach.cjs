/* eslint-disable @typescript-eslint/no-require-imports */
// Chia mọi icon chưa làm thành nhóm 5, mỗi đợt 20 nhóm, cùng họ đi liền nhau. Chạy một lần, sau đó sửa tay trong ke-hoach.md.
const fs = require("fs"), O = "icons/outline/", G = 5, D = 20;
const UU = "files users communication signs-symbols arrows ui-layout filtering-sorting editing time security business-finance shopping home-buildings technology-devices sound-music photography-video maps-location transportation charts weather bookmarks-favorites design-development school-education healthcare-medical food holidays love-romance hands animals-nature sport gaming fashion-beauty emoji accessibility ar-vr loaders".split(" ");
const PHU = "plus minus check xmark search pen lock clock heart star sparkle sparkles user alert bolt bookmark cloud download upload key link settings gear shield slash refresh pin play dots ban warning info question".split(" ");
const xong = new Set(fs.readdirSync("motion/ky").map((f) => f.replace(".mjs", "")));
const dot1 = fs.readFileSync(".claude/skills/icon-motion/dot-100.md", "utf8").split("## Tiến độ")[0]; for (const m of dot1.matchAll(/`([a-z0-9-]+)`/g)) xong.add(m[1]);
const cat = {}; for (const c of UU) for (const f of fs.readdirSync(O + c)) cat[f.slice(0, -4)] = c;
const trong = Object.keys(cat).filter((n) => /^loader(-[2-6])?$/.test(n)); trong.forEach((n) => xong.add(n));
const all = Object.keys(cat), S = new Set(all), con = all.filter((n) => !xong.has(n));
const goc = (n) => { const p = PHU.find((s) => n.endsWith("-" + s) && S.has(n.slice(0, -s.length - 1))); return p && n.slice(0, -p.length - 1); };
const ho = (n) => n.split("-")[0], tu = (a, b) => UU.indexOf(cat[a]) - UU.indexOf(cat[b]) || ho(a).localeCompare(ho(b)) || a.localeCompare(b, "en", { numeric: true });
const ds = [...con.filter(goc).sort(tu), ...con.filter((n) => !goc(n)).sort(tu)];
let t = "", dem = 0; for (let i = 0; i < ds.length; i += G) { if (dem % D === 0) t += `\n### Đợt ${dem / D + 2}\n`; dem++; t += `${(dem - 1) % D + 1}. ${ds.slice(i, i + G).join(", ")}\n`; }
console.error({ tong: all.length, con: con.length, phu: con.filter(goc).length, nhom: dem, dot: Math.ceil(dem / D), thieu: fs.readdirSync(O).filter((c) => !UU.includes(c)) }); process.stdout.write(t);
