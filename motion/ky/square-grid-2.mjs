import { hopO } from "./square-grid.mjs";
// a, b: hai ô nhỏ trên, dưới bên trái; c: cột cao bên phải. Lòng hộp 4.6667 đến 19.3333.
export const BA = { a: [7.6667, 7.6667, 10, 10], b: [7.6667, 14, 10, 16.3333], c: [14, 7.6667, 16.3333, 16.3333] };
export const BAF = { a: [7, 7, 9.6667, 9.6667], b: [7, 14.3333, 9.6667, 17], c: [14.3333, 7, 17, 17] };
const R = hopO(950, BA, BAF, {
  c: { y0: "4S 1, 11O -1.1, 27L -1.1, 30S -.5, 36F .8, 43S -.2, 49S 0", y1: "4S .9, 11O -5.5, 15S -5, 19S -5.5, 26L -5.5, 29S -5.7, 36F .9, 43S -.2, 49S 0" },
  b: { tx: "3S -.7, 6L -.7, 15S 7, 18S 6.3333, 25L 6.3333, 34S -.7, 41S .2, 47S 0", ty: "6L 0, 12S .6, 27L .6, 35S 0" },
  a: { ty: "9L 0, 18F 7.1, 22S 6, 25S 6.5, 27L 6.5, 33O -1.1, 42S .4, 49S 0", tx: "25L 0, 29S -.3, 34S 0" },
}, { root: { o: "12 12", ty: "4S .5, 11S -.9, 16L -.6, 19S .8, 25S 0, 30L 0, 36S 1.2, 43S -.3, 50S 0", r: "8L 0, 16S 4, 21S 1.5, 28L 1.5, 36S -3, 44S .8, 51S 0" } });
export default {
  y: "Xếp gạch: cột cao nhún rồi rút chân nép lên sát nóc, ô dưới phóng lọt vào gầm cột, ô trên rơi phịch xuống chỗ trống, đứng một nhịp, rồi cột dậm xuống bắn ô dưới văng về chỗ cũ hất ô trên nhảy lên lại",
  spec: R.spec, ve: R.ve,
};
