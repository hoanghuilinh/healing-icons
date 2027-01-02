import { spec, net, mang, khoet, den } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { VIEN, TAM } from "./octagon-check.mjs";
// ===== Chữ i là người, biển tám cạnh là cái vòng quanh eo =====
const THAN = "M12 17V12.3333C12 11.9652 11.7015 11.6667 11.3333 11.6667H10.3333", CHAM = "M12 9C11.264 9 10.6667 8.4013 10.6667 7.6667 10.6667 6.932 11.264 6.3333 12 6.3333 12.736 6.3333 13.3333 6.932 13.3333 7.6667 13.3333 8.4013 12.736 9 12 9Z";
/** vong: mốc biển (tx, ty lệch nhau một phần tư nhịp thì thành quỹ đạo tròn); nguoi: mốc chữ i, xoay quanh chân. */
export const lacVong = (dur, { vong, nguoi }) => {
  const ruot = (c) => net("nguoi", THAN, c) + mang("nguoi", CHAM, c);
  return {
    spec: spec(dur, { vong: { o: "12 12", ...vong }, nguoi: { o: "12 17", ...nguoi } }, { tron: true }),
    ve: { outline: net("vong", VIEN) + ruot(2), "outline-duo": mang("vong", VIEN, 2, 'opacity=".3"') + net("vong", VIEN) + ruot(1), fill: khoet(netDen("nguoi", THAN) + den("nguoi", CHAM), mang("vong", TAM)), "fill-duo": mang("vong", TAM, 2, 'opacity=".4"') + ruot(1) },
  };
};
export default {
  y: "Lắc vòng: chữ i là người, biển tám cạnh là cái vòng quanh eo, người đẩy hông làm vòng văng sang trái, lượn phía trên sang phải, rồi lượn phía dưới về, vòng chao nghiêng theo từng bên, đầu người ngả ngược lại giữ thăng bằng, vòng chậm dần rồi đứng yên",
  ...lacVong(920, {
    vong: { tx: "120S .4, 145L .4, 300S -1.45, 480S 1.45, 640S -.8, 780S .25, 880S 0", ty: "145L 0, 210S .8, 390S -1.35, 560S 1.3, 710S -.4, 860S 0", r: "120S -2, 145L -2, 300S 9, 480S -9, 640S 4, 780S -1, 880S 0" },
    nguoi: { ty: "210S 0, 390S -.4, 560S .3, 710S 0", tx: "120S -.3, 145L -.3, 265S .7, 440S -.7, 610S .3, 760S 0", r: "120S -3, 145L -3, 275S 9, 455S -9, 620S 4, 770S -1, 870S 0" },
  }),
};
