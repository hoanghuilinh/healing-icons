import { spec } from "./_td.mjs";
import goc from "../ky/wallet.mjs";
const truoc = { r: "140S -.5, 290O 15, 375S 19.5, 490F 0" }, sau = { r: "140S .4, 290O -18, 375S -24, 490F 0" };
const khuy = { up: "truoc", s: "140S .75, 280O 1.25, 375S 1.1, 490F 1, 550O .7, 730P 1" };
export default {
  y: "Ví nén lại, khuy bật, hai tấm há toang như cái mỏ quanh nếp gấp bên trái, thân trước ngả và tấm sau hất ra ngoài khung, rồi đớp phập một cái, khuy bấm vào, cả ví giật lùi sang trái và trôi về",
  spec: spec(890, {
    root: { o: "12 21.3333", tx: "140S 0, 290O .8, 375S 1, 485F .6, 585O -2.3, 830S 0", sy: "140S .94, 300O 1, 486L 1, 555O .9, 710S 1.01, 830S 1", sx: "140S 1.02, 300O 1, 486L 1, 555O 1.03, 710S 1, 830S 1" },
    truoc: { o: "3 6.3333", ...truoc },
    sau: { o: "3 6.3333", ...sau },
    truocd: { o: "3.0107 6.996", ...truoc },
    saud: { o: "3.0107 6.996", ...sau },
    khuy: { o: "16.6667 14.6667", ...khuy },
    khuyk: { o: "17.3333 14.6667", ...khuy },
    khuyd: { o: "17 14.6667", ...khuy, up: "truocd" },
  }, { tron: true }),
  ve: goc.ve,
};
