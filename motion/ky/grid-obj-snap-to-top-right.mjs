import { oHut } from "./grid-obj-snap-to-bottom-left.mjs";
// Gốc xoay của ô là tâm cung bo góc trên phải: góc ấy như còn đóng đinh.
export const DINH = "19.6667 4.3333";
export default {
  y: "Tranh tuột đinh: ô chỉ còn dính góc trên phải nên sập người xuống treo thành hình thoi, đu qua đu lại dưới cái đinh, khung dưới rụt đầu né, rồi ô bật dựng người ập phẳng vào góc, ba khung rung theo",
  ...oHut(950, "b", { o: DINH, r: "4S 7, 6L 7, 15S -71, 17L -71, 24S -24, 31S -58, 38S 8, 41L 8, 49S 0", tx: "4S -.35, 6S -.35, 13S -2, 32L -2, 38S .3, 41L .3, 49S 0", ty: "4S .2, 6S .2, 13S -.25, 32L -.25, 38S -.3, 41L -.3, 49S 0" }, {
    c: { ty: "6L 0, 13S 1, 20L 1, 24S .3, 31S .8, 39S 0, 42O 1, 51S 0", r: "7L 0, 15S 8, 24S -5, 31S 4, 39S 0" },
    a: { tx: "6L 0, 14S -.7, 32L -.7, 38S 0, 42O -1, 51S 0", r: "37L 0, 41O -8, 51S 0" },
    d: { tx: "38L 0, 43O -.7, 52S 0", ty: "38L 0, 43O .7, 52S 0" },
  }),
};
