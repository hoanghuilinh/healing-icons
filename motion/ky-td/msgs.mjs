import { spec, tach } from "./_td.mjs";
import goc from "../ky/msgs.mjs";
import { moc, netThieu, dua } from "./_vien.mjs";
const DUR = 940, RAD = Math.PI / 180, TRUC = 34.9 * RAD, UX = Math.cos(TRUC), UY = Math.sin(TRUC);
// Mỗi bong bóng chạy dọc trục nối hai tâm. Mốc: [ms, đường cong, quãng đi ra xa bạn, bẹp dọc trục, góc ngả]. huong: -1 về góc trên trái, 1 về góc dưới phải.
const chay = (huong, M) => {
  const K = M.map(([t, c, d, e, g]) => {
    const p = e, q = 1 + (1 - e) * 0.5, a = p * UX * UX + q * UY * UY, b = (p - q) * UX * UY, d2 = p * UY * UY + q * UX * UX, C = Math.cos(g * RAD), S = Math.sin(g * RAD);
    return [`${t}${c}`, { tx: huong * d * UX, ty: huong * d * UY, ...tach(C * a - S * b, S * a + C * b, C * b - S * d2, S * b + C * d2) }];
  });
  return Object.fromEntries(["tx", "ty", "r", "k", "sx", "sy"].map((k) => [k, K.map(([t, m]) => `${t} ${+m[k].toFixed(3)}`).join(", ")]));
};
const sau = { o: "9.97 10.9975", ...chay(-1, [[150, "S", 1.5, 1, -5], [240, "F", -1, 1, 2], [300, "S", -1, 0.86, 2], [435, "O", 3.5, 1.04, -11], [480, "S", 3.6, 1, -11], [665, "S", -0.3, 1, 2], [800, "G", 0, 1, 0]]) };
const truoc = { o: "16.6667 15.6638", ...chay(1, [[150, "S", 1.5, 1, 5], [240, "F", -1, 1, -3], [300, "S", -1, 0.84, -3], [435, "O", 3.7, 1.05, 13], [480, "S", 3.8, 1, 13], [665, "S", -0.3, 1, -2], [800, "G", 0, 1, 0]]) };
// Bong bóng sau hở viền chỗ bị che: hai cung mọc ra khép vòng khi bong bóng trước văng xa, rút lại khi nó về.
const cung = (a, b) => Array.from({ length: 11 }, (_, i) => { const g = (a + ((b - a) * i) / 10) * RAD; return [9.97 + 7.964 * Math.cos(g), 10.9975 + 7.964 * Math.sin(g)]; });
const HAI = [cung(-35.85, 34.9), cung(105.6, 34.9)], tam = dua(DUR, truoc);
// Bản Fill: bong bóng sau là màu phụ nên hai cung cũng theo màu phụ.
const NOI = netThieu(HAI), NOI2 = NOI.replaceAll('stroke="currentColor"', 'style="stroke:var(--hi-c2,currentColor)"').replaceAll("<path ", '<path data-color="color-2" ');
export default {
  y: "Hai bong bóng ngả ra rồi cụng má vào nhau bẹp lại, dội văng ra hai góc đối nhau ngoài khung, viền bong bóng sau mọc dài theo, rồi cả hai trôi về chỗ",
  spec: spec(DUR, { sau, truoc, ...moc(DUR, HAI, sau, null, (t) => { const c = tam(t, [16.6667, 15.6638]); return [[c, c]]; }, { ho: 9.3, v: 1.6 }) }, { tron: true }),
  ve: Object.fromEntries(Object.entries(goc.ve).map(([s, h]) => [s, s === "fill-duo" ? h : (s === "fill" ? NOI2 : NOI) + h])),
};
