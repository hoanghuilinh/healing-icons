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
  y: "Xẹt tĩnh điện: các nét khung đứt nghiêng dựng lên hút ô xích lại gần, xẹt một cái, ô bị phóng vọt sang trái cong như cánh buồm, hai đầu quất theo sau, đập bẹp vào mép trái, khung đứt bị lôi vọt theo sát lưng, rồi ô bật phồng lại và các nét nằm yên",
  ...tinhDien(900, {
    o: "150S .7, 205L .7, 320F -1, 430L -1, 570S .45, 720S -.1, 840S 0", cong: "208L 0, 280S 1.3, 300L 1.3, 370S 0",
    bep: "300L 0, 385S -2.4, 440L -2.4, 590S 0", dai: "300L 0, 385S .9, 440L .9, 570S 0",
    gan: "150S -.5, 205L -.5, 255O .6, 410S -4.4, 455L -4.4, 630S .4, 780S 0", xa: "150S -.4, 205L -.4, 255O .5, 430S -4.8, 475L -4.8, 645S .3, 800S 0",
    dung: "150S 11, 200L 11, 285S -28, 410S 9, 580S 0",
  }),
};
