import { choNgoi } from "./move-to-bottom.mjs";
export const H = { dung: false, o: [12, 6], khung: [12, 18], nhom: { g0: "c0", g3: "c0", m0: "c1", m1: "c1", g1: "c2", g2: "c2" } };
/** c: mốc ty của ba cột nét đứt trái, giữa, phải; o: { ty, r } của ô; bep: mép dưới bị đẩy lên trần. */
export const baPitTong = (dur, { c, o, bep, dai }) => choNgoi(dur, H, { o, dang: { b: bep, w: dai }, khung: Object.fromEntries(c.map((ty, i) => ["c" + i, { o: `${4.6667 + 7.3333 * i} 18`, ty }])) });
export default {
  y: "Ba pít tông: khung đứt thụp xuống, cột nét trái thọc lên hích đầu trái của ô, cột phải thọc lên hích đầu phải, rồi cả ba cột cùng phụt lên đội ô ép bẹp vào mép trên, khựng một nhịp, rồi tụt êm về",
  ...baPitTong(920, {
    c: ["100S .95, 215S -2.2, 300S .3, 352L .3, 438S -5.4, 500L -5.4, 680S .4, 830S 0", "120S .95, 300S .7, 335L .7, 436S -5.4, 505L -5.4, 665S .4, 810S 0", "120S .95, 205L .95, 315S -2.2, 365L -2.2, 445S -5.4, 500L -5.4, 690S .4, 840S 0"],
    o: { ty: "110S .6, 165L .6, 220S .1, 345L .1, 425S -1, 505L -1, 650S .5, 800S 0", r: "180L 0, 230O 4.5, 262L 4.5, 330S -4.5, 350L -4.5, 420S 0" },
    bep: "350L 0, 430S -2.4, 505L -2.4, 645S 0", dai: "350L 0, 430S .8, 505L .8, 645S 0",
  }),
};
