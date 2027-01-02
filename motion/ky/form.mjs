import { spec, net, mo, AN } from "./_dung.mjs";
import { k60 } from "./repeat-2.mjs";
import { luoiO } from "./grid-empty-obj-bottom-left.mjs";
// ===== Hai ô nhập thay nhau mở: ô đang điền cao lên, ô kia bẹp nhường chỗ =====
//   dienDong(DUR, { a, b, nhan, dai }, root, so): a, b là mốc bốn cạnh (x0, y0, x1, y1) và kênh của ô trên, ô dưới (xem luoiO); nhan: ty của nhãn; dai: nhãn mọc dài thêm bao nhiêu. Mốc đếm bằng khung 60 Hz.
const O = { a: [3.6667, 7, 20.3333, 11.6667], b: [3.6667, 15.6667, 20.3333, 20.3333] };
// Nhãn lúc động là một nét liền dài DAI, kênh d giấu phần chưa mọc: không chồng hai thanh nên không dày lên ở giữa.
const DAI = 11, dNhan = (s) => `0L ${d0(0)}, ${s.replace(/([OGFPSL]) (-?[\d.]+)/g, (_, c, v) => `${c} ${d0(+v)}`)}`, d0 = (e) => +((1 - (5.3333 + e) / DAI) / 1.01).toFixed(5);
export const dienDong = (dur, { a, b, nhan, dai }, root, them = { sai: 0.5, yen: 0.18 }) => {
  const L = luoiO(dur, O, { a, b }, them), chu = (c) => net("nhan", "M5 3H10.3333", c) + net("dai", `M5 3H${5 + DAI}`, c, AN);
  return {
    spec: spec(dur, { ...(root ? { root: Object.fromEntries(Object.entries(root).map(([k, m]) => [k, k === "o" ? m : k60(m)])) } : {}), ...L.bp, nhan: { o: "5 3", ty: k60(nhan), op: `0L 1, 1L 0, ${dur - 3}L 0, ${dur - 2}L 1` }, dai: { o: "5 3", ty: k60(nhan), d: k60(dNhan(dai)), op: `0L 0, 1L 1, ${dur - 3}L 1, ${dur - 2}L 0` } }, { tron: true }),
    ve: { outline: L.net("ab") + chu(2), "outline-duo": mo(0.3, L.nen("ab", 2)) + L.net("ab") + chu(1), fill: L.dac("ab") + chu(2), "fill-duo": mo(0.4, L.dac("ab", 2)) + chu(1) },
  };
};
export default {
  y: "Điền xong xuống dòng: ô trên mở cao ra để gõ, nhãn dài theo, ô dưới bẹp xuống nhường chỗ, rồi xuống dòng tới lượt ô dưới mở cao, ô trên bẹp lại sát nhãn, xong thì cả hai về cỡ cũ",
  ...dienDong(950, {
    a: { y0: "4S .5, 13S -.9, 20L -.9, 30S -1.2, 37L -1.2, 46S .2, 53S 0", y1: "4S -.5, 13S 3.4, 20L 3.4, 30S -2.9, 37L -2.9, 46S .3, 53S 0" },
    b: { y0: "4S -.3, 13S 3.3, 20L 3.3, 30S -3, 37L -3, 46S .3, 53S 0", y1: "4S 0, 13S 1.7, 20L 1.7, 30S 1.5, 37L 1.5, 46S -.2, 53S 0" },
    nhan: "4S .2, 13S -.9, 20L -.9, 30S -1, 37L -1, 46S .1, 53S 0", dai: "4L 0, 16S 4.7, 21L 4.7, 30S 0",
  }),
};
