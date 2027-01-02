import { k60 } from "../ky/repeat-2.mjs";
import { KHOA, VE, chem } from "../ky/sliders-3.mjs";
const THEN = "31L 0, 32S .8, 33L .8, 38O -5.2, 41L -5.2, 47F .6, 49S 0";
const BAT = { ho: "31L 0, 35S 4, 45L 4, 50S 0" };
export default {
  y: "Then khoá bật tung: ba chốt lần lượt gạt vào thẳng hàng nối thành một then dài, ổ nhả ra, cả then phóng vọt lên khỏi khung như chốt lò xo, rơi cắm xuống làm các thanh giật nẩy, rồi ba chốt tản về nấc cũ",
  spec: KHOA.chay(1000, {
    t: { di: "3S -1.2, 4L -1.2, 9S 4.4, 11S 3.6667, 47L 3.6667, 54S -.5, 59S 0", ...BAT, nhac: THEN, ray: { tx: "8L 0, 10O 1.2, 14S 0" } },
    g: { di: "10L 0, 13S 1, 14L 1, 19S -4.4, 21S -3.6667, 47L -3.6667, 54S .5, 59S 0", ...BAT, nhac: THEN, ray: { tx: "18L 0, 20O -1.2, 24S 0" } },
    d: { di: "20L 0, 23S -1.2, 24L -1.2, 29S 4.4, 31S 3.6667, 47L 3.6667, 54S -.5, 59S 0", ...BAT, nhac: THEN },
  }, undefined, chem(31, 47, { ty: k60(THEN) })),
  ve: VE,
};
