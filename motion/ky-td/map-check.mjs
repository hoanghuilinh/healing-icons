import { spec } from "./_td.mjs";
import goc, { giay } from "../ky/map-check.mjs";
const DUR = 940, T = 420;
export default {
  y: "Con dấu tích nhấc bổng lên giữa bản đồ, phồng to và nghiêng đi rồi đóng sầm xuống góc, góc phải tờ giấy sụp sâu, bên trái nảy vọt lên, nét tích vẽ dài ra ngay khi chạm",
  spec: spec(DUR, {
    ...giay(DUR, { cham: T, sup: 3.4, nghieng: 3, tre: 26, cho: 0, rut: { phai: `90L 0, 240O 2.6, 340L 2.6, ${T}F 0`, day: `90L 0, 240O .6, 340L .6, ${T}F 0` } }),
    dau: { o: "18.6667 18.6667", s: `90O .9, 290O 1.12, 320L 1.12, ${T}F 1, ${T + 60}O .86, 640G 1.03, 780G 1`, tx: `90O .3, 290O -.6, 320L -.6, ${T}F 0`, ty: `90O .6, 290O -3.3, 320L -3.3, ${T}F .5, ${T + 60}O .9, 640G -.2, 780G 0`, r: `90O 9, 290O -30, 320L -30, ${T}F 0` },
    tich: { o: "18.1333 18.9333", up: "dau", d: `310L 0, ${T - 15}G .5, ${T + 5}L .5, ${T + 145}O 0`, s: `${T}L 1, ${T + 145}O 1.18, 740G 1` },
  }, { tron: true }),
  ve: goc.ve,
};
