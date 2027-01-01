import goc, { C, nac } from "../ky/clock-rotate-anticlockwise.mjs";
import { dongHo, muot } from "../ky/clock-rotate-clockwise.mjs";
import { spec } from "./_td.mjs";
const DUR = 1140, T = [155, 335, 550], LAU = [110, 150, 150], kimT = T.map((t) => t + 12);
const lang = (v) => [[970, v, muot], [DUR, v, muot]];
const cung = { quay: nac([140, 16, muot], T.map((t, i) => [t, [-60, -120, -188][i], LAU[i]]), lang(-180)), duoi: `140S 8, ${T.map((t) => `${t}L 8, ${t + 55}O 19, ${t + 110}S 8`).join(", ")}, 960G 0`, cup: "140S 6, 690L 6, 920G 0", gai: "140S .14, 690L .14, 920G 0" };
export default {
  y: "Thời gian tua lùi từng nấc: đồng hồ nhích tới lấy đà rồi nhảy giật lùi ba bước sang trái, mỗi bước hai cung quay ngược một nấc bánh cóc kéo kim phút lùi theo, rồi cả đồng hồ trượt về hiện tại",
  spec: spec(DUR, dongHo(DUR, C, {
    a: cung, b: cung,
    phut: nac([140, 18, muot], kimT.map((t, i) => [t, [-78, -222, -368][i], LAU[i]]), lang(-360)),
    gio: nac([140, 24, muot], kimT.map((t, i) => [t, [2, -6, -18][i], LAU[i]]), lang(0)),
    nphut: "140S .2, 690L .2, 920G 0", ngio: "140S .14, 690L .14, 920G 0",
    x: nac([140, 1.5, muot], T.map((t, i) => [t, [-0.5, -1.9, -3.2][i], LAU[i]]), [[735, -3.2, muot], [950, 0.5, muot], [1070, 0, muot], [DUR, 0, muot]]),
    y: T.map((t, i) => `${t}L 0, ${t + LAU[i] / 2}O -1.3, ${t + LAU[i]}F 0`).join(", "),
  }), { tron: true }),
  ve: goc.ve,
};
