import { spec, mo, khoet } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { gonMoc, nutCua } from "./arrow-trend-down.mjs";
import { k60 } from "./repeat-2.mjs";
import { luoiO } from "./grid-empty-obj-bottom-left.mjs";
// ===== Dùng chung: cái hộp vuông bo góc đựng các ô đặc. Mốc đếm bằng khung 60 Hz. =====
/**
 * o, oFill: { tên: [trái, trên, phải, dưới] } theo đường giữa nét của từng ô (bản Fill ô là lỗ khoét, chỗ đặt hơi khác).
 * moc: kênh từng ô như luoiO (x0, y0, x1, y1 dời cạnh, vẽ theo nấc; tx, ty, r chạy liên tục); hop: kênh x0, y0, x1, y1 của bốn vách; root: kênh cả hộp.
 */
export const hopO = (dur, o, oFill, moc, { hop = {}, root, sai = 0.35, yen = 0.12 } = {}) => {
  const L = luoiO(dur, o, moc, { bo: 0.01, rieng: { fill: oFill }, sai, yen }), K = luoiO(dur, { h: [3.6667, 3.6667, 20.3333, 20.3333] }, { h: hop }, { bo: 2.6667, sai, yen }), T = Object.keys(o).join("");
  const R = root && Object.fromEntries(Object.entries(root).map(([k, m]) => [k, k === "o" || / .*L .*ms$/.test(m) ? m.replace(/ms$/, "") : k60(m)]));
  return {
    spec: spec(dur, { ...(R ? { root: R } : {}), ...K.bp, ...L.bp }, { tron: true }),
    ve: { outline: K.net("h") + L.dac(T, 2), "outline-duo": mo(0.3, K.nen("h", 2)) + K.net("h") + L.dac(T), fill: khoet(L.dac(T, 1, "fill").replaceAll("currentColor", "#000"), K.dac("h")), "fill-duo": mo(0.4, K.dac("h", 2)) + L.dac(T) },
  };
};
/** Hộp đứng trên góc khi nghiêng: độ cao cả hộp phải nhấc theo góc nghiêng r (dãy mốc theo khung), nhân k (1 là đứng đúng mặt đất cũ). Đưa vào root.ty của hopO. */
export const dungGoc = (dur, r, k = 1) => { const m = k60(r), f = doc("r", m, dur); return gonMoc((t) => { const a = (Math.abs(f(t)) * Math.PI) / 180; return -k * 5.6667 * (Math.cos(a) + Math.sin(a) - 1); }, dur, 0.03, nutCua(m)) + "ms"; };
export const BON = { a: [7.6667, 7.6667, 10, 10], b: [14, 7.6667, 16.3333, 10], c: [7.6667, 14, 10, 16.3333], d: [14, 14, 16.3333, 16.3333] };
export const BONF = { a: [7, 7, 9.6667, 9.6667], b: [14.3333, 7, 17, 9.6667], c: [7, 14.3333, 9.6667, 17], d: [14.3333, 14.3333, 17, 17] };
// Chấm dồn về một phía: ô sát vách đi 1.1, ô sau đi 2.2, khe nào cũng còn .9.
const NGA = "4S -5, 14S 27, 17S 22, 20S 25, 31S -21, 34S -17, 37L -18, 44S 5, 51S 0";
const R = hopO(950, BON, BONF, {
  a: { tx: "8L 0, 15F 2.2, 18S 1.9, 21S 2.2, 22L 2.2, 29F -1.1, 41L -1.1, 49S .1, 54S 0", ty: "7L 0, 14F 2.2, 17S 1.7, 20F 2.2, 39L 2.2, 47S -.3, 53S 0" },
  b: { tx: "6L 0, 12F 1.1, 24L 1.1, 33F -2.2, 36S -1.95, 39S -2.2, 48S .2, 53S 0", ty: "9L 0, 16F 2.2, 19S 1.8, 22F 2.2, 38L 2.2, 46S -.3, 52S 0" },
  c: { tx: "7L 0, 13F 2.2, 23L 2.2, 30F -1.1, 40L -1.1, 48S .1, 53S 0", ty: "5L 0, 11F 1.1, 40L 1.1, 47S -.2, 53S 0" },
  d: { tx: "5L 0, 11F 1.1, 25L 1.1, 34F -2.2, 36S -2, 38S -2.2, 47S .2, 52S 0", ty: "6L 0, 12F 1.1, 41L 1.1, 48S -.2, 54S 0" },
}, { root: { o: "12 12", r: NGA, ty: dungGoc(950, NGA, 0.2), tx: "4S -.3, 14S .3, 22L .3, 31S -.6, 37L -.6, 46S .1, 52S 0" } });
export default {
  y: "Xúc xắc bị lắc: hộp chênh vênh nghiêng đứng lên góc dưới phải, bốn chấm trượt dồn cục vào chỗ thấp, hộp bập sang góc dưới trái thì cả bọn đổ ào sang bên kia, rồi hộp ngồi phẳng lại, chấm tản ra chia đều",
  spec: R.spec, ve: R.ve,
};
