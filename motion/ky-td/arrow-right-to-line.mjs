import { spec } from "./_td.mjs";
import { HINH as GOC, TEN } from "../ky/arrow-right-to-line.mjs";
import { tenManh, vachVong, veManh } from "../ky/arrow-down-to-line.mjs";
const HINH = { ...GOC, vach: { ...GOC.vach, khuc: 8 } }, DUR = 1100;
// Thân nghiêng mà khung bao ôm sát nét thẳng thì Chromium vẽ mép thành bậc thang. Nối thêm đoạn dọc dài NOI ở cuối nét (không bao giờ vẽ tới), quy lại kênh d theo chiều dài mới.
const NOI = 9, TI = HINH.toi / (HINH.toi + NOI), noiD = (o) => ({ ...o, tl: { ...o.tl, d: o.tl.d.replace(/(-?[\d.]+)(?=\s*(,|$))/g, (x) => +((1 - TI) / 1.01 + x * TI).toFixed(4)) } });
export default {
  y: "Mũi tên vung cả cánh tay gõ vạch hai nhịp cốc cốc thật mạnh, vừa rụt tay nghiêng đầu chờ thì bên kia gõ đáp lại một tiếng, vạch bật phồng về phía mũi tên làm nó giật nảy lùi lại, rồi cả hai yên",
  spec: spec(DUR, {
    ...noiD(tenManh(DUR, HINH, {
      mui: "133S -1, 150L -1, 216.667F 1.3, 240L 2, 333.333O -.7, 350L -.7, 433.333F 1.4, 470O 4, 500L 3.9, 600S -.1, 668L -.1, 735O -2, 755L -2, 900S .4, 1040S 0", duoi: "133S -2, 217F .8, 333O -1.6, 433F 1.4, 500L 1.4, 620S 0, 668L 0, 750O -4.2, 775L -4.2, 930S .5, 1040S 0",
      nghieng: "133S -19, 150L -19, 216.667F 0, 240L 0, 333.333O -23, 350L -23, 433.333F 0, 500L 0, 610S 7, 668L 7, 745O -8, 765L -8, 915S 2, 1040S 0", cup: "133S 7, 217F 0, 250O -7, 333S 7, 433F 0, 475O -12, 500L -12, 620S 4, 668L 4, 735O 12, 920S -2, 1040S 0",
    }, HINH.dai)),
    ...vachVong(DUR, HINH.vach, { vong: "210L 0, 245O 1.3, 295S -.8, 345S .3, 395S -.1, 428L 0, 470O 3.1, 500L 3, 590S -.4, 635S .15, 710S -2.4, 820S .6, 890S -.35, 960S .1, 1020S 0" }),
  }, { tron: true }),
  ve: Object.fromEntries(Object.entries(veManh(HINH, TEN)).map(([k, v]) => [k, v.replace(/(data-part="tl"[^>]* d="[^"]+)/g, "$1v3v-6")])),
};
