import { spec, mang, track } from "./_dung.mjs";
import { khung, tai } from "./file.mjs";
import { veGhim, hoGhim } from "./user-pin.mjs";
import { vali } from "./suitcase-refresh.mjs";
import { giuaDang } from "./suitcase-plus.mjs";
const GHIMF = "M14.5 9.5c-1.93 0-3.5 1.57-3.5 3.5 0 2.654 3.01 4.337 3.14 4.407a.75.75 0 0 0 .72 0C14.99 17.337 18 15.654 18 13c0-1.93-1.57-3.5-3.5-3.5m0 4.5a1 1 0 1 1 0-2 1 1 0 0 1 0 2";
const DUR = 900, T = 325, X = 14.5, Y = 16.75, C = [X, 13];
// Ghim nhấc chéo lên phía lòng vali, mũi chĩa ra góc, rồi cắm phập xuống góc; đầu nét vai phải ở ngay trên ghim nên đầu ghim ngả sang trái chứ không nhấc thẳng.
const K = Object.fromEntries(Object.entries({
  r: `195G -13, 222L -13, ${T}F 0, ${T + 70}O 7, ${T + 180}S -5, ${T + 290}S 2, ${T + 400}S 0`, ty: `195G -1.6, 222L -1.6, ${T}F .3, ${T + 190}G .3, ${T + 400}G 0`, tx: `195G -.75, 222L -.75, ${T}F 0`,
  sx: `195G .97, 222L .97, ${T}L 1, ${T + 50}O 1.05, ${T + 180}G 1`, sy: `195G 1.03, 222L 1.03, ${T - 40}F 1.06, ${T}L 1, ${T + 50}O .92, ${T + 180}G 1.02, ${T + 290}G 1`,
}).map(([k, s]) => [k, track(k, s, DUR)]));
// Đầu ghim tròn chạm mép phải 18: nghiêng ra bao nhiêu thì mũi lùi vào bấy nhiêu, lúc động giữ lùi 0,12.
const ghim = (t) => { const v = Object.fromEntries(Object.keys(K).map((k) => [k, tai(K[k], t)])), yen = t < 0.5 || t > DUR - 0.8; return { ...v, tx: yen ? 0 : v.tx - Math.max(0, X + v.tx + 3.763 * v.sy * Math.sin((v.r * Math.PI) / 180) + 3.5 * v.sx - 17.88) }; };
// Chân vali bị ghim giữ chặt dưới đất, nửa trên quật sang trái (nghiêng xiên quanh đáy) rồi bật lại; quai quật trễ và xa hơn.
const THAN = { o: "9 16", k: `${T}L 0, ${T + 95}O 7.5, ${T + 125}L 7.5, ${T + 275}S -3, ${T + 400}S 0`, tx: `${T}L 0, ${T + 95}O .35, ${T + 125}L .35, ${T + 275}S 0` };
// Các lỗ khoét ở giữa nở nhẹ lúc vali quật xa khỏi ghim, để mép vali liền một đường, không lộ khía giữa hai lỗ.
const PHONG = `${T}L 1, ${T + 50}O 1.07, ${T + 135}L 1.07, ${T + 210}S 1`;
const NUA = [1, 2, 3, 4], HO = hoGhim(X, Y, "ghim", 0.2) + NUA.map((i) => hoGhim(X, Y, `ho${i}`, 0.2)).join("");
export default {
  y: "Ghim nhấc chéo lên rồi cắm phập xuống góc, đáy vali bị ghim giữ chặt dưới đất nên nửa trên quật ngả sang trái, quai quật theo trễ và xa hơn, rồi cả hai bật thẳng lại",
  spec: spec(DUR, {
    ghim: khung(DUR, `${X} ${Y}`, undefined, ghim, [0.4, 1, T, DUR - 1.2, DUR - 0.6]),
    ...Object.fromEntries(NUA.map((i) => { const g = giuaDang(DUR, C, THAN, { o: `${X} ${Y}`, f: ghim }, i / 5); return [`ho${i}`, { ...g, s: PHONG }]; })),
    than: THAN,
    quai: { o: "9 4.75", up: "than", k: `${T}L 0, ${T + 60}O -5, ${T + 165}G 11, ${T + 310}G -5, ${T + 440}G 0` },
  }, { tron: true }),
  ve: vali({
    mep: [7.5224, 9.2], ho: HO, hoN: HO,
    nen: "M9.5 13C9.5 10.2432 11.7432 8 14.5 8C15.1179 8 15.7032 8.04713 16.25 8.25293V6.5C16.25 5.395 15.355 4.5 14.25 4.5H3.75C2.645 4.5 1.75 5.395 1.75 6.5V13C1.75 14.105 2.645 15 3.75 15L9.8902 15.0667C9.6399 14.4656 9.5 13.7342 9.5 13Z",
    // Fill: hình đã chuẩn hoá của web; Fill Duo: hình gốc.
    to: "M10.444 16c-.528-.805-.944-1.813-.944-3 0-2.758 2.242-5 5-5 .91 0 1.764.244 2.5.67V",
    toD: "M10.4438 16C9.91561 15.1954 9.5 14.1871 9.5 13C9.5 10.2419 11.7419 8 14.5 8C15.4102 8 16.2642 8.24417 17 8.67048V",
  }, (c, s) => (s === "fill" ? mang("ghim", GHIMF, c) : veGhim(X, Y, c, s))),
};
