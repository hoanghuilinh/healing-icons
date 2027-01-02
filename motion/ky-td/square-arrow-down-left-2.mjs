import { dayLien, veDay, TO } from "../ky/square-arrow-down-left-2.mjs";
const DUR = 1200;
const B = dayLien(DUR, {
  mui: "116.667S .8, 166.667L .8, 283.333S -1.9, 333.333L -1.9, 516.667F 2.2, 666.667L 2.2, 833.333S 0", dau: "116.667S 5, 166.667L 5, 283.333S -1.6, 333.333L -1.6, 516.667F 14, 666.667L 14, 850S 2, 950S 0",
  vong: "200L 0, 283.333S 2, 333.333L 2, 466.667F 0", vay: "750L 0, 850S 4, 883.333L 4, 966.667F 0",
}, { o: "12 12", tx: "116.667S -.5, 183.333L -.5, 283.333S 1.6, 333.333L 1.6, 516.667F -4.6, 666.667L -4.6, 900S .4, 1083.333S 0", ty: "116.667S .5, 183.333L .5, 283.333S -1.6, 333.333L -1.6, 516.667F 4.6, 666.667L 4.6, 900S -.4, 1000L -.4, 1050O .6, 1150S 0", r: "183.333L 0, 283.333S 4, 333.333L 4, 516.667F -9, 666.667L -9, 900S 2, 1050S 0" }, 0.6, 0.25);
export default {
  y: "Giật dây hai lần: mũi tên giật thử một cái nhẹ, lùi lại làm dây phồng căng, rồi giật thật mạnh lôi cả khung ngả nghiêng theo xuống góc dưới trái, đầu dây tuột hết cạnh trên xuống tận vách trái, buông ra thì đầu dây quất vểnh lên trời rồi đập bẹp xuống khép nóc",
  spec: B.spec, ve: veDay(B.nac, 0, TO),
};
