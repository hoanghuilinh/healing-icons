import { spec } from "./_td.mjs";
import goc, { kinhDat } from "../ky/earth-search.mjs";
const DUR = 980;
export default {
  y: "Kính lúp văng ra xa lấy đà rồi lia một vòng rộng vào lòng quả đất, cả quả đất lẫn lục địa bị kính vuốt trôi theo, kính trở ra thì kéo tất cả về, hơi quá đà rồi dừng đúng chỗ",
  spec: spec(DUR, kinhDat(DUR, {
    di: [-5.8, -3.4], rong: 1.6, T0: 120, T1: 640, da: "130O 1.9, 330G 0, 640L 0, 750G .5, 880G 0", r: "130O -16, 360G 20, 640G -4, 750G 2, 870G 0", s: "130O .86, 300G 1.12, 500G 1.12, 650G 1, 740G .95, 870G 1",
    q: "150L 0, 390S -3, 645S 1.8, 800G -.4, 920G 0", tx: "150L 0, 390S -1.4, 645S .7, 800G -.1, 920G 0", ty: "150L 0, 390S -1, 645S .5, 800G -.1, 920G 0",
  }).bp, { tron: true }),
  ve: goc.ve,
};
