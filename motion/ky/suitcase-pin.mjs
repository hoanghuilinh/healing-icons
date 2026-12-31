import { spec, mang, track } from "./_dung.mjs";
import { khung, tai } from "./file.mjs";
import { veGhim, hoGhim } from "./user-pin.mjs";
import { vali } from "./suitcase-refresh.mjs";
import { giuaDang } from "./suitcase-plus.mjs";
const GHIMF = "M19.3333 12.6667c-2.5733 0-4.6667 2.0933-4.6667 4.6667 0 3.5387 4.0133 5.7827 4.1867 5.876a1 1 0 0 0 .96 0C19.9867 23.116 24 20.872 24 17.3333c0-2.5733-2.0933-4.6667-4.6667-4.6667m0 6a1.3333 1.3333 0 1 1 0-2.6667 1.3333 1.3333 0 0 1 0 2.6667";
const DUR = 900, T = 325, X = 19.3333, Y = 22.3333, C = [X, 17.3333];
// Ghim nhấc chéo lên phía lòng vali, mũi chĩa ra góc, rồi cắm phập xuống góc; đầu nét vai phải ở ngay trên ghim nên đầu ghim ngả sang trái chứ không nhấc thẳng.
const K = Object.fromEntries(Object.entries({
  r: `195G -13, 222L -13, ${T}F 0, ${T + 70}O 7, ${T + 180}S -5, ${T + 290}S 2, ${T + 400}S 0`, ty: `195G -2.1333, 222L -2.1333, ${T}F .4, ${T + 190}G .4, ${T + 400}G 0`, tx: `195G -1, 222L -1, ${T}F 0`,
  sx: `195G .97, 222L .97, ${T}L 1, ${T + 50}O 1.05, ${T + 180}G 1`, sy: `195G 1.03, 222L 1.03, ${T - 40}F 1.06, ${T}L 1, ${T + 50}O .92, ${T + 180}G 1.02, ${T + 290}G 1`,
}).map(([k, s]) => [k, track(k, s, DUR)]));
// Đầu ghim tròn chạm mép phải 18: nghiêng ra bao nhiêu thì mũi lùi vào bấy nhiêu, lúc động giữ lùi 0,12.
const ghim = (t) => { const v = Object.fromEntries(Object.keys(K).map((k) => [k, tai(K[k], t)])), yen = t < 0.5 || t > DUR - 0.8; return { ...v, tx: yen ? 0 : v.tx - Math.max(0, X + v.tx + 5.0173 * v.sy * Math.sin((v.r * Math.PI) / 180) + 4.6667 * v.sx - 23.84) }; };
// Chân vali bị ghim giữ chặt dưới đất, nửa trên quật sang trái (nghiêng xiên quanh đáy) rồi bật lại; quai quật trễ và xa hơn.
const THAN = { o: "12 21.3333", k: `${T}L 0, ${T + 95}O 7.5, ${T + 125}L 7.5, ${T + 275}S -3, ${T + 400}S 0`, tx: `${T}L 0, ${T + 95}O .4667, ${T + 125}L .4667, ${T + 275}S 0` };
// Các lỗ khoét ở giữa nở nhẹ lúc vali quật xa khỏi ghim, để mép vali liền một đường, không lộ khía giữa hai lỗ.
const PHONG = `${T}L 1, ${T + 50}O 1.07, ${T + 135}L 1.07, ${T + 210}S 1`;
const NUA = [1, 2, 3, 4], HO = hoGhim(X, Y, "ghim", 0.2667) + NUA.map((i) => hoGhim(X, Y, `ho${i}`, 0.2667)).join("");
export default {
  y: "Ghim nhấc chéo lên rồi cắm phập xuống góc, đáy vali bị ghim giữ chặt dưới đất nên nửa trên quật ngả sang trái, quai quật theo trễ và xa hơn, rồi cả hai bật thẳng lại",
  spec: spec(DUR, {
    ghim: khung(DUR, `${X} ${Y}`, undefined, ghim, [0.4, 1, T, DUR - 1.2, DUR - 0.6]),
    ...Object.fromEntries(NUA.map((i) => { const g = giuaDang(DUR, C, THAN, { o: `${X} ${Y}`, f: ghim }, i / 5); return [`ho${i}`, { ...g, s: PHONG }]; })),
    than: THAN,
    quai: { o: "12 6.3333", up: "than", k: `${T}L 0, ${T + 60}O -5, ${T + 165}G 11, ${T + 310}G -5, ${T + 440}G 0` },
  }, { tron: true }),
  ve: vali({
    mep: [10.0299, 12.2667], ho: HO, hoN: HO,
    nen: "M12.6667 17.3333C12.6667 13.6576 15.6576 10.6667 19.3333 10.6667C20.1572 10.6667 20.9376 10.7295 21.6667 11.0039V8.6667C21.6667 7.1933 20.4733 6 19 6H5C3.5267 6 2.3333 7.1933 2.3333 8.6667V17.3333C2.3333 18.8067 3.5267 20 5 20L13.1869 20.0889C12.8532 19.2875 12.6667 18.3123 12.6667 17.3333Z",
    // Fill: hình đã chuẩn hoá của web; Fill Duo: hình gốc.
    to: "M13.9253 21.3333c-.704-1.0733-1.2587-2.4173-1.2587-4 0-3.6773 2.9893-6.6667 6.6667-6.6667 1.2133 0 2.352.3253 3.3333.8933V",
    toD: "M13.9251 21.3333C13.2208 20.2605 12.6667 18.9161 12.6667 17.3333C12.6667 13.6559 15.6559 10.6667 19.3333 10.6667C20.5469 10.6667 21.6856 10.9922 22.6667 11.5606V",
  }, (c, s) => (s === "fill" ? mang("ghim", GHIMF, c) : veGhim(X, Y, c, s))),
};
