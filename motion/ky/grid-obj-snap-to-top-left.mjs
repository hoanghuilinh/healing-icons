import { nhan } from "./grid-empty-obj-bottom-left.mjs";
import { oHut } from "./grid-obj-snap-to-bottom-left.mjs";
// a là ô đặc ở góc trên trái. Ô rơi vào quãng trống giữa nó và khung dưới, không bao giờ ngồi vào khung: khung dưới rạp xuống né, nên chỉ hai góc trên của khung chạy.
// NOC là nóc ô, GIAN là đáy chạy trước nóc bao nhiêu (dài ra thì thon lại): một số duy nhất nên ít nấc.
const NOC = "4S -.5, 6L -.5, 16F 3.7, 20O 4.2, 23L 4.2, 30S -1.5, 33L -1.5, 42S .35, 51S 0", GIAN = "6L 0, 12S 2.6, 18S .2, 21S .7, 23L .7, 27S 2.4, 32O -1.7, 34L -1.7, 41S .5, 49S 0";
const RAP = "8L 0, 15S 3.9, 24L 3.9, 31S -2.4, 33L -2.4, 41S .4, 50S 0";
export default {
  y: "Dây chun treo: ô tuột khỏi nóc rơi thõng xuống, đáy rơi trước nóc theo sau nên người dài ra, khung dưới rạp mình né, rồi chun giật ngược ô lên đập bẹp vào nóc, hai khung bên phải giật mình dạt ra, ô rơi lại đúng góc",
  ...oHut(950, "a", { ty: NOC, y1: GIAN, x0: nhan(.3, GIAN), x1: nhan(-.3, GIAN) }, {
    d: { goc: { a: { ty: RAP }, b: { ty: RAP }, c: { ty: "12L 0, 18S .5, 23L .5, 31S -.8, 40S .2, 49S 0" }, d: { ty: "12L 0, 18S .5, 23L .5, 31S -.8, 40S .2, 49S 0" } } },
    b: { tx: "28L 0, 33O .8, 42S -.2, 50S 0", r: "28L 0, 33O 10, 42S -3, 50S 0" }, c: { tx: "30L 0, 36O .6, 45S 0", r: "30L 0, 36O 7, 45S -2, 52S 0" },
  }),
};
