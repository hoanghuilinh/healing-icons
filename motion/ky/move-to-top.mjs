import { choNgoi } from "./move-to-bottom.mjs";
export const H = { dung: false, o: [12, 6], khung: [12, 18], nhom: { g0: "c0", g3: "c0", m0: "c1", m1: "c1", g1: "c2", g2: "c2" } };
/** c: mốc ty của ba cột nét đứt trái, giữa, phải; o: { ty, r } của ô; bep: mép dưới bị đẩy lên trần. */
export const baPitTong = (dur, { c, o, bep, dai }) => choNgoi(dur, H, { o, dang: { b: bep, w: dai }, khung: Object.fromEntries(c.map((ty, i) => ["c" + i, { o: `${4.6667 + 7.3333 * i} 18`, ty }])) });
export default {
  y: "Ba pít tông: khung đứt thụp xuống, cột nét trái thọc lên hích đầu trái của ô, cột phải thọc lên hích đầu phải, rồi cả ba cột cùng phụt lên đội ô ép bẹp vào mép trên, khựng một nhịp, rồi tụt êm về",
  ...baPitTong(870, {
    c: ["80S .95, 180S -2.2, 254S .3, 302L .3, 388S -5.4, 450L -5.4, 630S .4, 780S 0", "97S .95, 254S .7, 285L .7, 386S -5.4, 455L -5.4, 615S .4, 760S 0", "97S .95, 172L .95, 268S -2.2, 315L -2.2, 395S -5.4, 450L -5.4, 640S .4, 790S 0"],
    o: { ty: "89S .6, 137L .6, 185S .1, 295L .1, 375S -1, 455L -1, 600S .5, 750S 0", r: "150L 0, 193O 4.5, 221L 4.5, 281S -4.5, 300L -4.5, 370S 0" },
    bep: "300L 0, 380S -2.4, 455L -2.4, 595S 0", dai: "300L 0, 380S .8, 455L .8, 595S 0",
  }),
};
