import { spec } from "./_td.mjs";
import goc from "../ky/key.mjs";
const DUR = 1000, CHEO = `0L 45, ${DUR}L 45`;
export default {
  y: "Chìa khoá lùi lấy đà, lao vọt chéo lên ra khỏi chỗ cắm phập vào ổ ở xa, vặn quanh thân cho ổ khớp, vặn trả rồi rút về chỗ",
  // Cùng cách đặt trục với bản trong khung: tx của "chia" là đi dọc thân, sy của "truc" là vặn quanh thân.
  spec: spec(DUR, {
    truc: { o: "12 12", r: `0L -45, ${DUR}L -45`, sy: "355L 1, 485S .48, 510L .48, 655S 1" },
    chia: { o: "12 12", up: "truc", r: CHEO, tx: "150O -2.4, 185L -2.4, 355S 8.5, 430S 7.9, 620L 7.9, 850S -.7, 970S 0" },
  }),
  ve: goc.ve,
};
