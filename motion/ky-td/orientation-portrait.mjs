import { spec } from "./_td.mjs";
import { VE } from "../ky/orientation-portrait.mjs";
import { tenLen } from "../ky/orientation-landscape.mjs";
/** Mũi dạt phải theo máy để cú hất không bị hở. */
const DUR = 1100, DAT = "215L 0, 365O 1.3, 450L 1.3, 640S 0", DAY = "15.6667 20.3333", DE = "15.6667 14";
const theo = ({ yen, tl, mu }) => ({ yen, tl: { ...tl, tx: DAT }, mu: { ...mu, tx: DAT } });
export default {
  y: "Sóng lớn hất máy nẩy lên và dạt sang phải, người bên trong ngã lăn ra một bên như lật đật bị xô, rồi bật phắt dậy quá đà kéo cả máy chòng chành ngược lại, lắc thêm một nhịp rồi đứng yên",
  spec: spec(DUR, {
    ...theo(tenLen(DUR, "166.667S 3, 200L 3, 316.667F -5, 433.333L -4.6, 633.333S 1.2, 866.667S 0", "166.667S 3.2, 216.667L 3.2, 366.667O -3.6, 450L -3.6, 650S 1.4, 883.333S 0")),
    may: { o: DAY, tx: "166S .1, 215L .1, 365O 1.4, 450L 1.4, 640S 1.5, 860S 0", ty: "215L 0, 320O -1.8, 430F 0", r: "166S -3, 215L -3, 365O 5.5, 450L 5.5, 640S -8, 810S 3, 980S 0" },
    minh: { o: DE, up: "may", tx: "245L 0, 400S 1.5, 470L 1.5, 640S -.4, 820S 0", r: "215L 0, 375S -52, 470L -52, 640S 27, 810S -10, 980S 0" },
    dau: { o: DE, up: "may", tx: "245L 0, 400S 1.5, 470L 1.5, 640S -.4, 840S 0", r: "220L 0, 400S -60, 470L -60, 640S 30, 835S -13, 1000S 0" },
  }, { tron: true }),
  ve: VE,
};
