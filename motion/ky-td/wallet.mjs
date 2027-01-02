import { spec } from "./_td.mjs";
import goc from "../ky/wallet.mjs";
const truoc = { r: "140S -.5, 320O 17, 430S 19.5, 560F 0" }, sau = { r: "140S .4, 320O -20.5, 430S -24, 560F 0" };
const khuy = { up: "truoc", s: "140S .75, 300O 1.25, 430S 1.1, 560F 1, 620O .7, 800P 1" };
export default {
  y: "Ví nén lại, khuy bật, hai tấm há toang như cái mỏ quanh nếp gấp bên trái, thân trước ngả và tấm sau hất ra ngoài khung, rồi đớp phập một cái, khuy bấm vào, cả ví giật lùi sang trái và trôi về",
  spec: spec(960, {
    root: { o: "12 21.3333", tx: "140S 0, 320O .8, 430S 1, 555F .6, 655O -2.3, 900S 0", sy: "140S .94, 300O 1, 556L 1, 625O .9, 780S 1.01, 900S 1", sx: "140S 1.02, 300O 1, 556L 1, 625O 1.03, 780S 1, 900S 1" },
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
