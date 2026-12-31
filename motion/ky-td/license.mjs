import { spec } from "./_td.mjs";
import goc, { dongKy } from "../ky/license.mjs";
export default {
  y: "Hai dòng ký thụt vào lề rồi lần lượt chạy vụt ra, con dấu và tờ giấy cùng nhấc bổng ngả ngược, rồi dấu đóng phập xuống góc làm tờ giấy bị nện văng xuống xoay hẳn một góc, dòng chữ xô theo, rồi giấy bật về thẳng lại",
  spec: spec(1000, {
    to: { o: "12 12", r: "200L 0, 400S -8, 485L -8, 580O 15, 620L 15, 780G -3, 930G 0", ty: "200L 0, 400S -2, 465L -2, 500F 0, 585O 1.8, 620L 1.8, 780G -.4, 930G 0", s: "485L 1, 570O .9, 610L .9, 760G 1.04, 920G 1" },
    d1: { ...dongKy(7, { co: 0.65, rut: 140, chay: 150, lau: 150, to: 1.1 }), tx: "495L 0, 580O .6, 620L .6, 790G 0" }, d2: { ...dongKy(11, { co: 0.42, rut: 160, chay: 260, lau: 140, to: 1.06 }), tx: "495L 0, 590O .8, 630L .8, 800G 0" },
    dau: { o: "15.3333 16.6667", up: "to", ty: "140S .7, 180L .7, 385O -2.4, 420L -2.4, 495F 0", tx: "180L 0, 385O 1.1, 420L 1.1, 495F 0", s: "140S .88, 180L .88, 385O 1.1, 420L 1.1, 495F 1, 545O .92, 610L .92, 740G 1.2, 900G 1" },
  }, { tron: true }),
  ve: goc.ve,
};
