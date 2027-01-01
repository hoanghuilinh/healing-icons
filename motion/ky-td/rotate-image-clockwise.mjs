import { spec, doc } from "./_td.mjs";
import goc from "../ky/rotate-image-clockwise.mjs";
import { gonMoc } from "../ky/arrow-trend-down.mjs";
// Ảnh treo ở góc trên trái (điểm TREO so với tâm ảnh) vào đầu móc; buông ra thì tâm ảnh rơi về chỗ cũ.
const DUR = 1150, TREO = [-6.22, -4.89], D = (m) => doc("tx", m, DUR), BUONG = 650;
const R = "150S -5, 216.667L -5, 366.667S 61, 500S 26, 633.333S 55, 650L 55, 783.333S 0, 866.667O 7, 950F 0", G = D(R), U = D("216.667L 0, 366.667S 1"), W = D(`${BUONG}L 0, 783.333F 1`), NHUN = D("716.667L 0, 783.333F 1.3, 866.667O -1, 950F .4, 1050S 0");
const tam = (t) => { const a = (G(t) * Math.PI) / 180, q = [TREO[0] * Math.cos(a) - TREO[1] * Math.sin(a), TREO[0] * Math.sin(a) + TREO[1] * Math.cos(a)], h = [TREO[0] + 4 * U(t), TREO[1] - 5 * U(t)], w = t < 216.667 ? 1 : W(t); return [0, 1].map((i) => (1 - w) * (h[i] - q[i]) + (i ? NHUN(t) : 0)); };
const NUT = [216.667, 366.667, 500, 633.333, BUONG, 716.667, 783.333, 866.667, 950, 1050];
export default {
  y: "Mũi tên vòng cúi xuống móc góc bức ảnh giật bổng lên, cả ảnh treo lủng lẳng dưới mũi đung đưa như con lắc, rồi tuột móc rơi phịch xuống sàn nẩy một cái, núi xô dồn lên và mặt trời nẩy theo",
  spec: spec(DUR, {
    ten: { o: "7 9.6667", r: "133.333S -10, 150L -10, 216.667S 8, 366.667S -8, 500S 4, 633.333S -6, 733.333S -12, 900S .5, 1016.667S 0", ty: "133.333S -1, 150L -1, 216.667F .6, 366.667S -3.4, 650L -3.4, 783.333S -.8, 900S 0" },
    anh: { o: "14.6667 16", r: R, tx: gonMoc((t) => tam(t)[0], DUR, 0.04, NUT), ty: gonMoc((t) => tam(t)[1], DUR, 0.04, NUT) },
    nui: { o: "17 20", up: "anh", ty: "766.667L 0, 866.667O -2.6, 983.333S .5, 1083.333S 0" },
    troi: { o: "12 14.6667", up: "anh", ty: "783.333L 0, 883.333O -1.1, 1000F .2, 1083.333S 0" },
  }),
  ve: goc.ve,
};
