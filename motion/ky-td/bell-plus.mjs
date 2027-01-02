import { spec } from "./_td.mjs";
import goc from "../ky/bell-plus.mjs";
import { moc, dua, netThieu } from "./_vien.mjs";
const DUR = 1020, T = 232, so = (n) => +n.toFixed(3);
// Viền chuông còn thiếu quanh dấu: vách phải đi lên và vòm từ đỉnh đi sang, gặp nhau giữa vai.
const cung = (a, b) => Array.from({ length: 10 }, (_, i) => { const g = ((a + ((b - a) * i) / 9) * Math.PI) / 180; return [so(12 + 6.3333 * Math.cos(g)), so(8.6667 + 6.3333 * Math.sin(g))]; });
const HAI = [[[18.3333, 12.3333], ...cung(0, -45)], [[12, 2.3333], ...cung(-87, -45)]];
const vo = { o: "12 2.1333", r: `${T}L 0, ${T + 170}O 24, ${T + 350}S -9, ${T + 500}S 4.5, ${T + 620}S -1.6, ${T + 720}S 0` };
const cong = { o: "18.3333 5", deu: 90, r: `130S -17, 145L -17, ${T + 50}S 80, ${T + 150}O 93, ${T + 280}S 90`, tx: `130S 1.5, 150L 1.5, ${T + 15}F -1.5, ${T + 190}S 2.2, ${T + 350}S 2, ${T + 560}S 0`, ty: `130S -1.1, 150L -1.1, ${T + 15}F 2.2, ${T + 190}S -1.3, ${T + 350}S -1, ${T + 560}S 0` };
const M = dua(DUR, cong);
const VO = "M21 17a2.6667 2.6667 0 0 1-2.6667-2.6667V8.6667a6.3333 6.3333 0 0 0-12.6667 0v5.6667a2.6667 2.6667 0 0 1-2.6667 2.6667z";
export default {
  y: "Dấu cộng lùi ra lấy đà rồi vung xoay một phần tư vòng gõ vào vai chuông như chiếc dùi và dội văng ra, chuông văng ngang hẳn sang trái, quả lắc quật trễ theo, đu về mấy nhịp nhỏ dần rồi yên",
  spec: spec(DUR, {
    vo, cong,
    lac: { o: "12 2.1333", r: `${T + 12}L 0, ${T + 207}O 31, ${T + 380}S -13.5, ${T + 530}S 6.5, ${T + 650}S -2.4, ${T + 755}S 0` },
    ...moc(DUR, HAI, vo, null, (t) => [[M(t, [18.3333, 1.6667]), M(t, [18.3333, 8.3333])], [M(t, [15, 5]), M(t, [21.6667, 5])]], { ho: 3.7, v: 2.2 }),
  }, { tron: true }),
  ve: Object.fromEntries(Object.entries(goc.ve).map(([s, h]) => [s, s === "outline-duo" ? netThieu(HAI) + h.replace(/(data-part="vo" style="fill[^>]*? d=")[^"]*/, `$1${VO}`) : s === "outline" ? netThieu(HAI) + h : h])),
};
