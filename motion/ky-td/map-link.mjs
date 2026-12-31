import { spec } from "./_td.mjs";
import goc from "../ky/map-link.mjs";
import { giay } from "../ky/map-check.mjs";
const DUR = 960, T = 360;
export default {
  y: "Hai mắt xích dồn vào nhau trong lòng bản đồ cho chùng, rồi văng ra ngoài giật căng, lôi cả tờ giấy lao theo làm các nếp gấp duỗi phẳng lì, xong tất cả bật về",
  spec: spec(DUR, {
    ...giay(DUR, { cham: T - 10, gap: -0.32, sau: -0.6, sup: 1.8, keo: [1.4, 0.4], tre: 26, cho: 1, phai: 12.1012, day: 9.0415, nhip: [[110, "O", 1], [160, "L", 1], [360, "G", -0.24], [510, "G", 0]] }),
    xich: { o: "18 19", r: `180O 16, 215L 16, ${T}F -14, 500L -12, 700G 3, 870G 0`, tx: `180O -2.4, 215L -2.4, ${T}F 3.6, ${T + 60}O 4.6, 510L 4.6, 700G -.6, 870G 0`, ty: `180O -1.8, 215L -1.8, ${T}F 1.4, ${T + 60}O 1.8, 510L 1.8, 700G -.2, 870G 0` },
    m1: { o: "14.6667 19", up: "xich", tx: `180O .8, 215L .8, ${T}F -.9, 500L -.85, 700G .16, 870G 0` },
    m2: { o: "21.3333 19", up: "xich", tx: `180O -.8, 215L -.8, ${T}F .9, 500L .85, 700G -.16, 870G 0` },
    t1: { o: "17.3333 19", up: "xich", tx: `180O .1333, 215L .1333, ${T}F -.75, 500L -.7, 700G .1333, 870G 0` },
    t2: { o: "18.6667 19", up: "xich", tx: `180O -.1333, 215L -.1333, ${T}F .75, 500L .7, 700G -.1333, 870G 0` },
  }, { tron: true }),
  ve: goc.ve,
};
