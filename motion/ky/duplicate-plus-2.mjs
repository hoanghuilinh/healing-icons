import { net } from "./_dung.mjs";
import { xien, veXien } from "./duplicate.mjs";
const CONG = "M10 7V13M13 10H7";
export const VE = veXien(true, (c) => net("cong", CONG, c), `<path data-part="cong" fill="none" stroke="#000" stroke-width="2" stroke-linecap="round" d="${CONG}"/>`);
export default {
  y: "Siết vít: dấu cộng là đầu vít, vặn hai khấc mỗi khấc một phần tư vòng, mỗi khấc tờ trước gồng theo tay vặn còn tờ sau bị siết thẳng thêm và áp sát vào, khấc cuối căng quá thì tuột ren, vít quay tít ngược lại và tờ sau bật xiên ra",
  spec: xien(1000, true, [3, 9, 38, 49], {
    cong: { o: "10 10", up: "truoc", deu: 90, r: "6S -12, 7L -12, 15S 92, 19L 90, 27S 184, 31L 187, 41S 80, 50S 90" },
    truoc: { r: "8L 0, 13S 7, 18S 0, 20L 0, 25S 8, 31L 5, 37O -8, 44S 2, 52S 0", ty: "31L 0, 36O -1.2, 42F .3, 49S 0", tx: "31L 0, 36O -1, 42S 0" },
    sau: { r: "6S -5, 8L -5, 15S 3, 20L 3, 27S 12.5, 32L 12.5, 38O -9, 46S 2, 54S 0", tx: "6S .8, 8L .8, 15S .2, 20L .2, 27S 0, 32L 0, 38O .6, 46S -.2, 54S 0", ty: "6S .6, 8L .6, 15S .1, 20L .1, 27S 0, 32L 0, 38O .6, 46S -.2, 54S 0" },
  }),
  ve: VE,
};
