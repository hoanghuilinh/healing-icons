import { spec } from "./_td.mjs";
import goc, { HAI } from "../ky/arrow-triangle-line-minimize-diagonal.mjs";
import { haiMui } from "../ky/arrow-triangle-line-expand-diagonal.mjs";
const DUR = 1200;
// Lúc ghì đầu: đỉnh đứng yên nên mui = bep + 1,6; cả đôi vặn quanh tâm khung.
const hue = (tre, gat) => ({
  mui: `${190 + tre}S -3.1, ${215 + tre}L -3.1, 335F 1.63, 385O 2.63, 570L 2.63, 750G -2.8, 950S .5, 1120S 0`, duoi: `${190 + tre}S -3.5, ${235 + tre}L -3.5, 360F 2, 395O 2.5, 570L 2.5, 765G -4.3, 960S .4, 1125S 0`,
  bep: "335L 0, 385O 1.05, 570L 1.05, 740G 0", phinh: "335L 0, 385O .9, 570L .9, 740G 0", lac: `570L 0, 740G ${14 * gat}, 900S ${-6 * gat}, 1060S 0`,
});
export default {
  y: "Hai mũi tên như hai con dê: lùi ra sát mép khung rồi lao vào húc đầu nhau, ghì chặt trán vặn cả đôi qua lại một nhịp, rồi bật ngược ra hai góc, đầu ngật ra sau, xong thủng thẳng về chỗ",
  spec: spec(DUR, { root: { o: "12 12", r: "385L 0, 460S 15, 555S -13, 740S 3, 900S 0" }, ...haiMui(DUR, HAI, [hue(0, 1), hue(0, 1)]) }, { tron: true }),
  ve: goc.ve,
};
