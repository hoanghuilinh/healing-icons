import { baKhoi } from "../ky/grid-layout-5.mjs";
import { O6 } from "../ky/grid-layout-6.mjs";
export default {
  y: "Bao cát trả đòn: ô trên thụi đầu cột, ô dưới thụi bồi chân cột làm cột văng hẳn ra ngoài bên trái, cột đu ngược về húc cả hai ô bật ngả ra ngoài bên phải, rồi ai về chỗ nấy",
  ...baKhoi(1000, O6, {
    a: { tx: "5S 1.4, 6L 1.4, 10F -1.6, 13O -2.8, 16L -2.8, 23S -1, 32L -1, 38O 5.4, 40L 5.4, 50S -.3, 57S 0", r: "6L 0, 12O -9, 16L -9, 24S 0, 32L 0, 38O 15, 40L 15, 50S 0", ty: "32L 0, 38O -.8, 40L -.8, 50S 0" },
    b: { tx: "10L 0, 14O 2.15, 16L 2.15, 20F -2, 23O -3.4, 27L -3.4, 32S -1.3, 38O 5.4, 41L 5.4, 51S -.3, 58S 0", r: "16L 0, 22O 9, 25L 9, 32S 0, 32L 0, 38O -15, 41L -15, 51S 0", ty: "32L 0, 38O .8, 41L .8, 51S 0" },
    t: { r: "5S 1, 10L 1, 14O -18, 16L -18, 19S -4, 20L -4, 25O 14, 27L 14, 33S 0, 40S -3, 49S 0", tx: "10L 0, 14O -.8, 20L -.8, 26O -3.2, 27L -3.2, 32F .5, 38O 4.2, 40L 4.2, 50S 0" },
  }),
};
