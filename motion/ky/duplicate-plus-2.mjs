import { net } from "./_dung.mjs";
import { xien, veXien } from "./duplicate.mjs";
const CONG = "M10 7V13M13 10H7";
export const VE = veXien(true, (c) => net("cong", CONG, c), `<path data-part="cong" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" d="${CONG}"/>`);
export default {
  y: "Siết vít: dấu cộng là đầu vít, vặn từng khấc ba lần, mỗi khấc tờ trước gồng theo tay vặn còn tờ sau bị siết thẳng thêm và áp sát vào, khấc cuối căng quá thì tuột ren, vít quay tít ngược lại và tờ sau bật xiên ra",
  spec: xien(1000, true, [3, 9, 38, 49], {
    cong: { o: "10 10", up: "truoc", r: "6S -10, 7L -10, 12S 30, 15L 30, 19S 60, 23L 60, 27S 92, 31L 90, 42S -14, 51S 0" },
    truoc: { r: "8L 0, 12O 6, 15S 0, 18O 7, 23S 0, 26O 7, 31L 4, 37O -8, 44S 2, 52S 0", ty: "31L 0, 36O -1.2, 42F .3, 49S 0", tx: "31L 0, 36O -1, 42S 0" },
    sau: { r: "6S -5, 9L -5, 13O 1, 16L 1, 20O 6.5, 24L 6.5, 28O 12.5, 32L 12.5, 38O -9, 46S 2, 54S 0", tx: "6S .8, 8L .8, 12O .3, 16L .3, 20O -.1, 24L -.1, 28O 0, 32L 0, 38O .6, 46S -.2, 54S 0", ty: "6S .6, 8L .6, 12O .2, 16L .2, 20O -.1, 24L -.1, 28O 0, 32L 0, 38O .6, 46S -.2, 54S 0" },
  }),
  ve: VE,
};
