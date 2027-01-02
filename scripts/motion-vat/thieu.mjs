// Tìm dáng có trong spec mà không có trong hình: hình biến mất vài khung mà các lệnh khác vẫn báo sạch.
// LỖI: thiếu một dáng của dãy đánh số (v0, v1...) hoặc bộ phận có đổi độ mờ. XEM: bộ phận khác có trong spec mà hình không có, thường là spec dùng chung.
// Hay gặp khi bản tự do dùng lại `ve` của bản trong khung nhưng dãy dáng (dangNe) có số dáng khác nhau.
//   node --experimental-strip-types --no-warnings scripts/motion-vat/thieu.mjs <tên,tên | tat-ca> [phần/tổng, ví dụ 1/3]
import fs from "node:fs";
import path from "node:path";
const R = path.resolve(import.meta.dirname, "../.."), [ds, phan = "1/1"] = process.argv.slice(2), [p, t] = phan.split("/").map(Number);
const viec = ["ky", "ky-td"].flatMap((m) => (ds === "tat-ca" ? fs.readdirSync(`${R}/motion/${m}`).filter((f) => /^[a-z0-9].*\.mjs$/.test(f)).map((f) => f.slice(0, -4)) : ds.split(",")).filter((n) => fs.existsSync(`${R}/motion/${m}/${n}.mjs`)).map((n) => [m, n])).filter((_, i) => i % t === p - 1);
let loi = 0;
for (const [m, n] of viec) {
  const x = (await import(`${R}/motion/${m}/${n}.mjs`)).default;
  if (!x?.ve || !x.spec?.parts) continue;
  const parts = Object.keys(x.spec.parts), cha = new Set(Object.values(x.spec.parts).map((v) => v.up)), co = Object.entries(x.ve).map(([st, h]) => [st, new Set([...h.matchAll(/data-part=["']([^"']+)["']/g)].map((k) => k[1]))]);
  const moi = new Set(co.flatMap(([, s]) => [...s])), thieu = parts.filter((k) => !moi.has(k) && !cha.has(k));
  const ho = (k) => k.replace(/\d+$/, ""), day = (s) => new Set([...s].filter((k) => /\d$/.test(k)).map(ho)), chung = day(moi);
  const nang = thieu.filter((k) => (/\d$/.test(k) && chung.has(ho(k))) || /opacity/.test(JSON.stringify(x.spec.parts[k]))), nhe = thieu.filter((k) => !nang.includes(k));
  const le = co.flatMap(([st, s]) => { const h = day(s), v = parts.filter((k) => /\d$/.test(k) && h.has(ho(k)) && !s.has(k) && moi.has(k)); return v.length ? [`${st}: ${v.join(" ")}`] : []; });
  if (nang.length) { loi++; console.log(`LỖI ${m}/${n} thiếu hình: ${nang.join(" ")}`); }
  if (nhe.length || le.length) console.log(`XEM ${m}/${n} ${[nhe.join(" "), ...le].filter(Boolean).join("; ")}`);
}
console.log(loi ? `${loi} lỗi / ${viec.length} bản` : `đạt (${viec.length} bản)`);
process.exitCode = loi ? 1 : 0;
