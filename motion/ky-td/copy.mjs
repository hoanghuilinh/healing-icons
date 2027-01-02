import { spec, doc, ghi } from "./_td.mjs";
import goc from "../ky/copy.mjs";
const DUR = 900;
const TX = "130S -.38, 155L -.38, 335S 5.3, 400S 5.15, 555F -.35, 690S .25, 810S 0", TY = "130S .38, 155L .38, 335S -5.5, 400S -5.35, 555F .35, 690S -.25, 810S 0", doi = (s) => s.replace(/ (-?)([\d.]+)(?=,|$)/g, (_, a, b) => ` ${+b && !a ? "-" : ""}${b}`);
// Tờ sau vốn chỉ có góc dưới trái. Tách ra tới đâu thì hai cạnh còn lại mọc tới đó, đầu nét luôn cách tờ trước, xa hẳn thì thành tờ giấy kín.
const tx = doc("tx", TX, DUR), ty = doc("ty", TY, DUR), cung = (x, y, r, a, b) => Array.from({ length: 13 }, (_, i) => { const g = ((a + ((b - a) * i) / 12) * Math.PI) / 180; return [x + r * Math.cos(g), y + r * Math.sin(g)]; });
const min = (P) => P.slice(1).reduce((A, q) => { const p = A.at(-1), n = Math.ceil(Math.hypot(q[0] - p[0], q[1] - p[1]) / .15); for (let i = 1; i <= n; i++) A.push([p[0] + ((q[0] - p[0]) * i) / n, p[1] + ((q[1] - p[1]) * i) / n]); return A; }, [P[0]]);
const TREN = min([[3, 9], ...cung(5, 9, 2, 180, 270), ...cung(15, 9.6667, 2.6667, -90, -45)]), DUOI = min([[15.6667, 20.3333], ...cung(15.6667, 18.3333, 2, 90, 0), ...cung(15, 9.6667, 2.6667, 0, -45)]);
const dai = (P) => P.reduce((s, p, i) => s + (i ? Math.hypot(p[0] - P[i - 1][0], p[1] - P[i - 1][1]) : 0), 0), CO = 8.6667 + 10 + (Math.PI / 2) * 2.6667;
// Khe từ đầu nét tới mép ngoài tờ trước (chữ nhật bo góc 2,67, nét 2), đo trong hệ của tờ sau.
const khe = ([x, y], t) => { const a = Math.abs(x - 2 * tx(t) - 14) - 4.3333, b = Math.abs(y - 2 * ty(t) - 10) - 3.6667; return Math.hypot(Math.max(a, 0), Math.max(b, 0)) + Math.min(Math.max(a, b), 0) - 2.6667 - 2; };
const nua = (P) => {
  const dem = Math.round(DUR / 16.5), tong = CO + dai(P), N = Array.from({ length: dem + 1 }, (_, k) => { const t = (k * DUR) / dem; if (t < 150 || t > 640) return 0; let i = 0; while (i < P.length && Math.min(khe(P[i], t), khe(P[i], Math.min(DUR, t + 8))) > .8) i++; return i ? Math.min(dai(P.slice(0, i)), Math.max(0, tx(t) * 4)) : 0; });
  for (let k = 1; k <= dem; k++) N[k] = Math.min(N[k], N[k - 1] + 2.6);
  for (let k = dem - 1; k >= 0; k--) N[k] = Math.min(N[k], N[k + 1] + 3.4);
  return ghi((t) => 1 - (CO + N[Math.round((t * dem) / DUR)]) / tong, DUR);
};
const ve = (P, dau) => dau + P.slice(1).filter((_, i) => i % 3 === 2 || i === P.length - 2).map(([x, y]) => `L${+x.toFixed(3)} ${+y.toFixed(3)}`).join("");
const N1 = ve(TREN, "M15.6667 20.3333H5.6667a2.6667 2.6667 0 0 1-2.6667-2.6667V9"), N2 = ve(DUOI, "M3 9V17.6667a2.6667 2.6667 0 0 0 2.6667 2.6667H15.6667");
const op = "0L 0, 140L 0, 141L 1, 660L 1, 661L 0", o = "9.3333 14.6667";
export default {
  y: "Hai tờ giấy ép sát vào nhau rồi bật văng ra hai góc đối nhau ngoài khung, tờ sau hiện ra thành một tờ giấy nguyên vẹn, rồi cả hai lao về đập khớp, tờ sau lại nép sau tờ trước",
  spec: spec(DUR, {
    truoc: { o: "14 10", tx: TX, ty: TY },
    sau: { o, tx: doi(TX), ty: doi(TY) },
    goc: { o, up: "sau", op: "0L 1, 141L 1, 142L 0, 659L 0, 660L 1" },
    nua1: { o, up: "sau", d: nua(TREN), op }, nua2: { o, up: "sau", d: nua(DUOI), op },
  }, { tron: true }),
  ve: Object.fromEntries(Object.entries(goc.ve).map(([s, h]) => [s, h.replace(/(data-part="nua1".*? d=")[^"]*/, `$1${N1}`).replace(/(data-part="nua2".*? d=")[^"]*/, `$1${N2}`)])),
};
