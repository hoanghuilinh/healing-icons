import { spec } from "./_td.mjs";
import goc from "../ky/child-head.mjs";
const cuoi = { up: "dau", ty: "140G .3, 310O -1.05, 560L -1.05, 760G 0" };
const TOCR = "180L 0, 285O -24, 430G 9, 630G 13, 790G -10, 930G 0";
export default {
  y: "Em bé ngậm miệng ngả đầu lấy đà, rồi ngửa lên há to miệng cười khanh khách, mắt híp lại, đầu lắc rộng quanh cổ sang phải rồi sang trái, lọn tóc nảy theo sau, miệng khép lại như cũ",
  spec: spec(980, {
    dau: { o: "12 21", r: "145O -7, 180L -7, 350O 17, 395L 17, 580S -14, 765G 3, 910G 0", ty: "145O .5, 180L .5, 350O -1.6, 560L -1.6, 765G .2, 910G 0" },
    toc: { o: "12 3", up: "dau", r: TOCR },
    tocf: { o: "12 2", up: "dau", r: TOCR },
    mat: { o: "12 12", ...cuoi, sy: "175L 1, 315O .45, 565L .45, 720G 1" },
    mieng: { o: "12 14.6667", ...cuoi, sy: "145O .34, 180L .34, 345O 1.55, 565L 1.55, 740G .94, 880G 1", sx: "145O .85, 180L .85, 345O 1.35, 565L 1.35, 740G .98, 880G 1" },
  }, { tron: true }),
  ve: goc.ve,
};
