import { dayLien, veDay } from "../ky/square-arrow-down-left-2.mjs";
import { TO } from "../ky/square-arrow-down-right-2.mjs";
const DUR = 1200;
const B = dayLien(DUR, {
  mui: "200S -.9, 283.333L -.9, 383.333F .2, 450L .2, 583.333S -.6, 716.667S 0", vong: "200S 2.7, 283.333L 2.7, 366.667F 0, 450L 0, 583.333S .8, 716.667S 0",
  gat: "200S -12, 283.333L -12, 383.333F 9, 450L 9, 583.333S -9, 716.667S 6, 833.333S -5, 950S 2, 1050S 0",
}, { o: "12 21.3333", tx: "400L 0, 566.667O 1.4, 733.333S 0", ty: "400L 0, 566.667O -4.7, 716.667F 0, 800S -1.1, 883.333S 0", r: "200S -4, 283.333L -4, 383.333F 3, 416.667L 3, 566.667S -8, 716.667S 0", sy: "200S 1.03, 283.333L 1.03, 383.333F .9, 416.667L .9, 500O 1.05, 700S 1, 750O .9, 850S 1.02, 950S 1", sx: "283.333L 1, 383.333F 1.06, 416.667L 1.06, 500O .98, 700S 1, 750O 1.06, 850S 1" });
export default {
  y: "Con ếch sắt: khúc uốn ở góc trên trái bị bẻ cong vồng hẳn ra ngoài, mũi vểnh cao, buông tay thì mũi quật đánh tách xuống, cả cái hộp nhảy bổng khỏi mặt đất ngả người ra sau, rơi xuống lún bẹp, mũi còn rung bần bật rồi yên",
  spec: B.spec, ve: veDay(B.nac, 1, TO),
};
