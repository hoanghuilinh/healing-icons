import { spec, mo } from "./_dung.mjs";
import { luoiO, bep } from "./grid-empty-obj-bottom-left.mjs";
// ===== Dùng chung cho grid-layout-5, -6, -7: một thanh dài "t" (màu phụ) và hai ô vuông "a", "b", đủ 4 style cùng một hình. =====
//   baKhoi(dur, O, moc, tuỳ chọn của luoiO) trả { spec, ve }. O, moc như luoiO ở grid-empty-obj-bottom-left.mjs (mốc đếm bằng khung 60 Hz).
export const baKhoi = (dur, O, moc, them = {}) => {
  const { root, ...M } = moc, L = luoiO(dur, O, M, { sai: 0.25, yen: 0.1, ...them });
  return {
    spec: spec(dur, { ...(root ? { root } : {}), ...L.bp }, { tron: true }),
    ve: { outline: L.net("t", 2) + L.net("ab"), "outline-duo": mo(0.3, L.nen("t", 2)) + L.net("tab"), fill: L.dac("t", 2) + L.dac("ab"), "fill-duo": mo(0.4, L.dac("t", 2)) + L.dac("ab") },
  };
};
/** a ô trên trái, b ô trên phải, t thanh dưới. */
export const O5 = { a: [3.6667, 3.6667, 9.6667, 9.6667], b: [14.3333, 3.6667, 20.3333, 9.6667], t: [3.6667, 14.3333, 20.3333, 20.3333] };
export default {
  y: "Bập bênh: ô trái nhảy lên rồi giậm xuống đầu trái thanh dưới, thanh chổng đầu phải hất ô phải vọt lên bẹp dí vào nóc, ô phải rơi trả đập thanh xuống lại làm ô trái nẩy lên một cái",
  ...baKhoi(950, O5, {
    a: { tx: "17L 0, 21O -.3, 33L -.3, 38S 0", ty: "5S .7, 11O -2.1, 12L -2.1, 17F 1.7, 21O 1.9, 24S 1.6, 33L 1.6, 39O -1.1, 48S 0", r: "16L 0, 21O -12, 33L -12, 39O 3, 48S 0", ...bep("5S 1.3, 8S -.4, 11S 0, 16L 0, 20O 1.2, 26S 0, 39L 0, 45S .5, 52S 0") },
    b: { ty: "17L 0, 23O -1.9, 27L -1.9, 33F -.6, 37O .6, 46S 0", r: "17L 0, 21O -12, 24S -3, 28L -3, 33S -11, 38O 4, 46S 0", y1: "18L 0, 23O -.6, 27L -.6, 31S 0", x0: "19L 0, 23O -1, 27L -1, 31S 0", x1: "19L 0, 23O 1, 27L 1, 31S 0" },
    t: { o: "12 21.3333", r: "17L 0, 21O -13, 25S -12, 33L -12, 37O 5, 44S -1, 51S 0", ty: "5L 0, 11O -.8, 12L -.8, 17F 0, 22S -.8, 33L -.7, 37O 0" },
  }),
};
