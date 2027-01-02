import { spec, net, mang, khoet, den, AN } from "./_dung.mjs";
import { hienDong, yenNghi } from "./arrow-trend-down.mjs";
import { thanDoc, veThanDoc, dauDoc, quayDeu } from "./organize-objs.mjs";
// ===== Dùng chung cho orientation-*: máy đứng, mũi tên bên trái, người bên trong =====
const TH = { x: 3.6667, a: 6.3333, b: 17.6667, toi: 18 };
/** Mũi tên chỉ lên: mui, duoi là đỉnh và đuôi đi theo y. */
export const tenLen = (dur, mui, duoi) => ({ yen: yenNghi(dur), tl: thanDoc(dur, TH, mui, duoi), mu: { o: "3.6667 6.3333", ty: mui, op: hienDong(dur) } });
const MAY = "M19 3.6667H12.3333C10.8606 3.6667 9.6667 4.8606 9.6667 6.3333V17.6667C9.6667 19.1395 10.8606 20.3333 12.3333 20.3333H19C20.4728 20.3333 21.6667 19.1395 21.6667 17.6667V6.3333C21.6667 4.8606 20.4728 3.6667 19 3.6667Z";
const MAYD = "M19.0001 2.6667H12.3335C10.3084 2.6667 8.6668 4.3083 8.6668 6.3333V17.6667C8.6668 19.6917 10.3084 21.3333 12.3335 21.3333H19.0001C21.0252 21.3333 22.6668 19.6917 22.6668 17.6667V6.3333C22.6668 4.3083 21.0252 2.6667 19.0001 2.6667Z";
const TF = "m7.04 8.2933-2.6667-2.6667c-.3907-.3907-1.024-.3907-1.4147 0L.2933 8.2933c-.3907.3907-.3907 1.024 0 1.4147s1.024.3907 1.4147 0l.96-.96v8.9187c0 .552.448 1 1 1s1-.448 1-1V8.748l.96.96c.1947.1947.4507.2933.7067.2933s.512-.0973.7067-.2933c.3907-.3907.3907-1.024 0-1.4147Z";
const ten = (c, yen) => yen + veThanDoc("tl", TH, c) + dauDoc("mu", [3.6667, 6.3333], 2.6667, -1, c), tenNet = (c) => ten(c, net("yen", "M3.6667 17.6667V6.6667", c) + dauDoc("yen", [3.6667, 6.3333], 2.6667, -1, c, ""));
/** Bốn style. n, f, d: [thân người, đầu] của bản nét, Fill (lỗ khoét), Fill Duo. */
export const veMayNguoi = (n, f, d) => ({
  outline: tenNet(2) + net("may", MAY) + mang("minh", n[0], 2) + mang("dau", n[1], 2),
  "outline-duo": mang("may", MAY, 2, 'opacity=".3"') + net("may", MAY) + tenNet(1) + mang("minh", n[0]) + mang("dau", n[1]),
  fill: ten(2, mang("yen", TF, 2)) + khoet(den("minh", f[0]) + den("dau", f[1]), mang("may", MAYD)),
  "fill-duo": mang("may", MAYD, 2, 'opacity="0.4"') + ten(1, mang("yen", TF)) + mang("minh", d[0]) + mang("dau", d[1]),
});
export const tronDau = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;
const MINH = "M12 9.712v4.5747c0 .7427.8 1.26 1.4493.9 1.1227-.6213 1.884-1.812 1.884-3.188s-.7613-2.5667-1.884-3.188c-.6493-.36-1.4493.1573-1.4493.9Z";
const DUR = 1050, TAM = "15.6667 12";
export default {
  y: "Người nằm ngủ trên máy: mũi tên nhún xuống rồi hích máy nẩy lên, người giật mình bật ngồi dậy, ngửa đầu ngáp một cái rồi đổ phịch nằm lại, máy lún xuống đỡ rồi nhấc về",
  spec: spec(DUR, {
    ...tenLen(DUR, "150S 2.2, 200L 2.2, 300F -3.4, 383.333L -3.2, 566.667S 0", "150S 2.4, 216.667L 2.4, 333.333O -2, 400L -2, 583.333S 0"),
    may: { o: TAM, ty: "160S .9, 225L .9, 335O -1.9, 510S 0, 676L 0, 735O 1.8, 870S -.3, 990G 0", r: "676L 0, 735O 3.5, 870S -.8, 990G 0" },
    minh: { o: TAM, up: "may", r: `235L 0, 400S -95, 450S -90, ${quayDeu(30, 41, -90, 2, 11, 0)}, 755O -5, 860G 0`, sx: "410L 1, 465S 1.14, 515S 1, 672L 1, 708O .88, 830G 1", s2: "240L 1, 330S .93, 672L .93, 790G 1" },
    dau: { o: TAM, up: "may", r: `235L 0, 400S -97, 450S -112, ${quayDeu(30, 41, -95, 2, 11, 0)}, 770O -7, 880G 0`, ty: "410L 0, 470S -.5, 530S 0", s2: "240L 1, 330S .98, 672L .98, 790G 1" },
  }, { tron: true }),
  ve: veMayNguoi([MINH, tronDau(17.6667, 12, 1.6667)], [MINH, tronDau(18.3333, 12, 1.6667)], ["M12.9103 7.9799C12.4123 7.7846 11.8491 7.8523 11.4031 8.1576 10.9421 8.4727 10.6668 8.9929 10.6668 9.5483V14.4519C10.6668 15.0072 10.9421 15.5273 11.4031 15.8425 11.6804 16.032 12.0033 16.1296 12.3276 16.1296 12.5243 16.1296 12.7221 16.0937 12.9096 16.0203 14.5847 15.3685 15.6668 13.7904 15.6668 12.0002 15.6668 10.2099 14.5848 8.6315 12.9103 7.9799Z", tronDau(18.6668, 12, 2)]),
};
