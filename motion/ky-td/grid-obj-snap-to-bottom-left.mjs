import { nhan } from "../ky/grid-empty-obj-bottom-left.mjs";
import { oHut } from "../ky/grid-obj-snap-to-bottom-left.mjs";
const DI = "4S -.5, 6L -.5, 15S 5.6667, 30L 5.6667, 36F -3.3, 39O -3.8, 47S .5, 55S 0", BEP = "35L 0, 39O 1.3, 46S -.3, 53S 0";
const gio = (x, y, kx, ky, r) => ({ tx: `3L 0, 12S ${x}, 30L ${x}, 37F ${kx}, 40O ${kx * 1.1}, 48S ${x * 0.15}, 57S 0`, ty: `3L 0, 12S ${y}, 30L ${y}, 37F ${ky}, 40O ${ky * 1.1}, 48S ${y * 0.15}, 57S 0`, r: `12L 0, 21S ${r}, 30S 0` });
export default {
  y: "Lốc cuốn: ô bị hút bổng vào giữa lưới quay tít nửa vòng, gió đẩy ba khung dạt ra ngoài ngả theo chiều xoáy, rồi lốc tắt, ô phóng thẳng về góc quá cả mép khung kéo ba khung giật theo, tất cả dội về chỗ",
  ...oHut(1050, "d", { tx: DI, ty: nhan(-1, DI), r: "6L 0, 12S -12, 29S 180", y0: BEP, x1: nhan(.35, BEP) }, {
    a: gio(-2.3, -2.3, -1.4, 3, 14), b: gio(2.3, -2.3, -2, 2, 14), c: gio(2.3, 2.3, -3, 1.4, 14),
  }),
};
