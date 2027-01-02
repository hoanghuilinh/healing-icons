import { baKhoi, O5 } from "../ky/grid-layout-5.mjs";
import { bep } from "../ky/grid-empty-obj-bottom-left.mjs";
export default {
  y: "Bập bênh xiếc: ô trái nhảy cao khỏi nóc rồi giậm mạnh xuống đầu trái thanh dưới, thanh chổng ngược bắn ô phải vọt ra ngoài lộn nửa vòng trên không, ô phải rơi nện trả làm ô trái tung lên lần nữa",
  ...baKhoi(1050, O5, {
    a: { tx: "18L 0, 22O -.6, 35L -.6, 40S 0", ty: "5S .9, 12O -4, 13L -4, 18F 1.7, 22O 2.5, 27S -.3, 35L -.3, 42O -1.2, 50F .3, 57S 0", y1: "5L 0, 11S 1, 13L 1, 17S 0", r: "5L 0, 12S 6, 17S 0, 18L 0, 22O -17, 35L -17, 42O 5, 50S 0", ...bep("5S 1.6, 8S -.8, 12S 0, 15F -.7, 18S 0, 21O 1.6, 27S 0, 48L 0, 51O .7, 58S 0") },
    b: { ty: "5L 0, 11O -1.6, 13L -1.6, 18F 0, 26S -4.8, 28L -4.8, 35F -1.4, 39O 1, 47S 0", r: "18L 0, 20L -12, 34S -192, 39O -174, 47S -180", ...bep("35L 0, 38O 1.1, 46S 0") },
    t: { o: "12 21.3333", r: "18L 0, 22O -18, 26S -16, 35L -16, 39O 8, 47S -1.5, 55S 0", ty: "5L 0, 11O -2.3, 13L -2.3, 18F 0, 22O .6, 27S -2, 34L -2, 38O .6, 43S -.6, 50S 0" },
  }),
};
