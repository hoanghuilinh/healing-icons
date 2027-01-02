import { tinhDien } from "../ky/move-to-left.mjs";
export default {
  y: "Xẹt tĩnh điện: các nét khung đứt nghiêng dựng lên hút ô xích lại gần, xẹt một cái, ô bị phóng vọt ra ngoài mép trái, cong như cánh buồm, hai đầu quất theo sau, khựng bẹp như đập vào tường, khung đứt bị lôi chạy theo một quãng dài, rồi ô dội về và các nét nằm yên",
  ...tinhDien(1000, {
    o: "165S 1.2, 225L 1.2, 372F -4.6, 505L -4.6, 670S .5, 820S -.15, 930S 0", cong: "228L 0, 345S 1.3, 360L 1.3, 435S 0",
    bep: "350L 0, 440S -2.4, 505L -2.4, 650S 0", dai: "350L 0, 440S .9, 505L .9, 640S 0",
    gan: "165S -.4, 225L -.4, 280O 1, 450S -5.3, 515L -5.3, 700S .5, 870S 0", xa: "165S -.3, 225L -.3, 280O 1.8, 480S -6, 530L -6, 705S .5, 870S 0",
    dung: "165S 12, 220L 12, 310S -32, 440S 10, 620S 0",
  }),
};
