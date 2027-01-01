import { spec } from "./_td.mjs";
import goc, { HINH } from "../ky/arrow-left-from-line.mjs";
import { tenManh, vachVong } from "../ky/arrow-down-to-line.mjs";
const DUR = 1000;
// Mũi tên lắc quanh chỗ xuyên qua vạch (cách mũi 16,67).
// Thân nghiêng mà khung bao ôm sát nét thẳng thì Chromium vẽ mép thành bậc thang. Nối thêm đoạn dọc dài NOI ở cuối nét (không bao giờ vẽ tới), quy lại kênh d theo chiều dài mới.
const NOI = 9, TI = HINH.toi / (HINH.toi + NOI), noiD = (o) => ({ ...o, tl: { ...o.tl, d: o.tl.d.replace(/(-?[\d.]+)(?=\s*(,|$))/g, (x) => +((1 - TI) / 1.01 + x * TI).toFixed(4)) } });
export default {
  y: "Mũi tên là cái chốt cài xuyên qua vạch: ấn lút sâu qua vạch, lay một lượt lên xuống cho lỏng làm vạch nghiêng theo, rồi giật phắt ra văng tới ngoài khung, vạch bật lại chao đảo rung ngang mấy nhịp mới yên",
  spec: spec(DUR, {
    ...noiD(tenManh(DUR, HINH, {
      mui: "130S -1.2, 145L -1.2, 350G .5, 450O 5.6, 560L 5.6, 830S -1, 970S 0", duoi: "130S -6.2, 145L -6.2, 360G -4.8, 425O -.1, 505S 1.8, 580S .9, 680S 1, 860S -.8, 970S 0", nghieng: "120L 0, 205S 9, 290S -7, 350S 0", cup: "145L 0, 350G 10, 450O -9, 560L -6, 830S 2, 970S 0",
    }, 50 / 3)),
    ...vachVong(DUR, HINH.vach, { di: "130S -.8, 145L -.8, 350G 1.8, 365L 1.8, 425O -2, 505S 2, 585S -.9, 665S .8, 745S -.5, 825S .2, 900S 0", lac: "125L 0, 215S 7, 300S -5, 355S 0, 365L 0, 450S 4, 540S -3.4, 630S 2, 720S -1, 820S 0" }),
  }, { tron: true }),
  ve: Object.fromEntries(Object.entries(goc.ve).map(([k, v]) => [k, v.replace(/(data-part="tl"[^>]* d="[^"]+)/g, "$1v3v-6")])),
};
