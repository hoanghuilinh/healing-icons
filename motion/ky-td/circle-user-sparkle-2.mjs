import { spec } from "./_td.mjs";
import goc, { chay } from "../ky/circle-user-sparkle-2.mjs";
const DUR = 980;
export default {
  y: "Đốm sáng bật khỏi miệng vòng, bay một cung rộng bên ngoài qua đỉnh đầu sang bên trái, kéo miệng hở đi theo, rồi vụt về góc cũ bùng to, người bên trong ngoảnh nhìn theo rồi rướn lên phía nó",
  spec: spec(DUR, {
    dom: { o: "20 3.9433", ...chay(DUR, "310G -130, 355L -130, 555S 0", "160O 1.05, 480L 1.05, 610O 1.07, 690L 1.07, 840G .985, 950G 1"), s: "160O .72, 480L .72, 640O 1.18, 690L 1.18, 840G .95, 950G 1" },
    vong: { o: "12 12", r: "310G -130, 355L -130, 555S 0, 655O 4, 695L 4, 850G 0", tx: "555L 0, 650O -.6, 695L -.6, 850G .1333, 950G 0", ty: "555L 0, 650O .6, 695L .6, 850G -.1333, 950G 0" },
    than: { o: "12 21", tx: "120L 0, 360G -.8, 410L -.8, 620S .2, 700L .2, 860G 0", ty: "555L 0, 670O -.4, 720L -.4, 870G .1333, 960G 0" },
    dau: { o: "12 10.3333", tx: "60L 0, 355G -2, 405L -2, 610S -.3, 700L -.3, 870G -.1333, 960G 0", ty: "60L 0, 205O -1, 360G -.2667, 405L -.2667, 630S -.7, 710L -.7, 880G .1333, 970G 0" },
  }, { tron: true }),
  ve: goc.ve,
};
