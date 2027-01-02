import { choNgoi } from "./move-to-bottom.mjs";
export const H = { dung: true, o: [18, 12], khung: [6, 12], nhom: { g0: "khung", g1: "khung", g2: "khung", g3: "khung", m0: "khung", m1: "khung" } };
/** nga: góc khung đứt đổ quanh chân phải; o: { tx, r } của ô, xoay quanh chân phải; bep: mép trái dồn sang vách phải. */
export const doNguoi = (dur, { nga, day, o, bep, dai }) => choNgoi(dur, H, { o: { o: "20.6667 20.3333", ...o }, dang: { a: bep, w: dai }, khung: { khung: { o: "8.6667 20.3333", r: nga, tx: day } } });
export default {
  y: "Quân cờ đổ: khung đứt ngả lui lấy đà rồi đổ ập sang phải, vai trên húc vào ô, ô bị xô dồn bẹp vào mép phải, rồi ô phồng lại đẩy khung đứt dựng dậy, khung chao nhẹ một nhịp rồi đứng thẳng",
  ...doNguoi(900, {
    nga: "150S -3.7, 190L -3.7, 330F 8.5, 405O 16, 465L 16, 640S -2.6, 790S 0", day: "150L 0, 405S .6, 465L .6, 640S 0",
    o: { tx: "320L 0, 395O .9, 470L .9, 620S -.45, 770S 0", r: "320L 0, 395O .4, 470L .4, 620S -.8, 770S 0" }, bep: "320L 0, 405O 2.3, 465L 2.3, 620S 0", dai: "320L 0, 405O .8, 465L .8, 600S 0",
  }),
};
