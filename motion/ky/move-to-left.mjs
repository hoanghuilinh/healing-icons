import { choNgoi } from "./move-to-bottom.mjs";
export const H = { dung: true, o: [6, 12], khung: [18, 12] };
/** o: mốc tx của ô; cong: hai đầu trễ về phía khung đứt (dương) hay vượt trước; bep: mép phải dồn về vách trái; gan, xa: tx của dãy nét gần ô và dãy xa; dung: góc các nét dựng lên như tóc. */
export const tinhDien = (dur, { o, cong, bep, dai, gan, xa, dung: D }) => {
  const doi = (m, x) => m.split(",").map((i) => { const [t, v] = i.trim().split(" "); return `${t} ${+(v * x).toFixed(3)}`; }).join(", ");
  return choNgoi(dur, H, { nac: 0.4, o: { tx: o }, dang: { b: bep, k: cong, w: dai }, khung: {
    m0: { o: "14.3333 12", tx: gan, r: D }, g0: { o: "15 4.3333", tx: gan, r: doi(D, -0.7) }, g1: { o: "15 19.6667", tx: gan, r: doi(D, 0.8) },
    m1: { o: "21.6667 12", tx: xa, r: doi(D, -0.7) }, g3: { o: "21 4.3333", tx: xa, r: doi(D, 0.5) }, g2: { o: "21 19.6667", tx: xa, r: doi(D, -0.5) },
  } });
};
export default {
  y: "Xẹt tĩnh điện: các nét khung đứt rung rung dựng lên hút ô xích lại gần, xẹt một cái, ô bị phóng vọt sang trái cong như cánh buồm, hai đầu quất theo sau, đập bẹp vào mép trái, khung đứt bị lôi đuổi theo, rồi ô bật phồng lại và các nét nằm yên",
  ...tinhDien(900, {
    o: "150S 1.2, 205L 1.2, 320F -1, 430L -1, 570S .45, 720S -.1, 840S 0", cong: "208L 0, 290S 2.2, 322L 2.2, 385O 0",
    bep: "318L 0, 375O -2.4, 440L -2.4, 590S 0", dai: "318L 0, 375O .9, 440L .9, 570S 0",
    gan: "150S -.5, 205L -.5, 255O .6, 400S -2.3, 450L -2.2, 620S .4, 780S 0", xa: "150S -.4, 205L -.4, 255O .5, 430S -2.8, 480L -2.7, 640S .3, 800S 0",
    dung: "70S 9, 120S -10, 170S 12, 200L 12, 280S -28, 355S 18, 430S -12, 560S 6, 700S 0",
  }),
};
