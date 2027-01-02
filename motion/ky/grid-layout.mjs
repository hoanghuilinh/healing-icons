import { spec, mo } from "./_dung.mjs";
import { k60 } from "./repeat-2.mjs";
import { luoiO, nhan } from "./grid-empty-obj-bottom-left.mjs";
// Bốn cánh: a trên trái và c dưới phải (thấp, màu phụ), b dưới trái và d trên phải (cao). Hình trùng lại cả màu sau đúng nửa vòng.
const X = [3.6667, 9.6667, 14.3333, 20.3333], o = (a, b, c, d, x1 = X[1], x2 = X[2]) => ({ a: [X[0], X[0], x1, a], b: [X[0], b, x1, X[3]], c: [x2, c, X[3], X[3]], d: [x2, X[0], X[3], d] });
const O = o(8.3333, 12.3333, 15.6667, 11.6667), RIENG = { "outline-duo": o(8.3333, 11.6667, 15.6667, 12.3333, 10.3333, 13.6667), fill: o(7.6667, 12.3333, 16.3333, 11.6667) };
/** canh(ngang, dọc): mốc của một cánh, ngang và dọc là 1 hoặc -1 theo phía của nó. */
export const coiXay = (dur, root, canh) => {
  const L = luoiO(dur, O, { a: canh(-1, -1), b: canh(-1, 1), c: canh(1, 1), d: canh(1, -1) }, { rieng: RIENG });
  return {
    spec: spec(dur, { root: { o: "12 12", ...Object.fromEntries(Object.entries(root).map(([k, v]) => [k, k60(v)])) }, ...L.bp }, { tron: true }),
    ve: {
      outline: L.net("ac", 2) + L.net("bd"), "outline-duo": mo(0.3, L.nen("bd", 2, "outline-duo")) + L.net("abcd", 1, "outline-duo"),
      fill: L.dac("ac", 2, "fill") + L.dac("bd", 1, "fill"), "fill-duo": mo(0.4, L.dac("ac", 2)) + L.dac("bd"),
    },
  };
};
const gom = "7S -.17, 36L -.17, 45S .1, 52S 0";
export default {
  y: "Cối xay gió: bốn ô nép vào trục, cả cụm vặn ngược lấy đà rồi quay vù nửa vòng, quá đà một chút, lắc lại và xoè ra đúng hình cũ",
  ...coiXay(900, { r: "9S -16, 33S 189, 42S 177, 51S 180", s: "7S .98, 36L .98, 50S 1" }, (h, v) => ({ tx: nhan(h, gom), ty: nhan(v, gom) })),
};
