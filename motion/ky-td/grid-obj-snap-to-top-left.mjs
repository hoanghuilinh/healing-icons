import { nhan } from "../ky/grid-empty-obj-bottom-left.mjs";
import { oHut } from "../ky/grid-obj-snap-to-bottom-left.mjs";
const RAP = "9L 0, 17S 5.3, 27L 5.3, 36S -2.4, 46S .5, 55S 0", LUN = "9L 0, 17S 3.2, 27L 3.2, 36S -2, 46S .4, 55S 0";
export default {
  y: "Yo-yo: ô lăn tuột xuống dây xoay nửa vòng, đè khung dưới lún hẳn ra ngoài đáy, quay tít một nhịp ở đầu dây, rồi dây cuốn ngược giật ô quay lên vọt khỏi nóc, khung dưới chồm theo, ô rơi về đúng góc",
  ...oHut(1050, "a", { ty: "4S -.9, 6L -.9, 18F 6.2, 22O 6.9, 26L 6.9, 38S -5.1, 42L -5.1, 49F .7, 52O .7, 58S 0", r: "6L 0, 24S 184, 26L 184, 41S -6, 49S 0" }, {
    d: { goc: { a: { ty: RAP }, b: { ty: RAP }, c: { ty: LUN }, d: { ty: LUN } } },
    c: { tx: "9L 0, 18S .9, 27L .9, 37S 0", r: "26L 0, 34S -12, 46S 4, 55S 0", ty: "26L 0, 34S -1.6, 46S .3, 55S 0" },
    b: { tx: "31L 0, 39O 1, 48S -.2, 56S 0", r: "31L 0, 39O -14, 49S 4, 57S 0", ty: "31L 0, 39O -2.2, 49S .4, 57S 0" },
  }),
};
