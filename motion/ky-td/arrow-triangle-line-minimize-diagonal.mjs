import { spec } from "./_td.mjs";
import goc, { HAI } from "../ky/arrow-triangle-line-minimize-diagonal.mjs";
import { haiMui } from "../ky/arrow-triangle-line-expand-diagonal.mjs";
const DUR = 1200;
// Lúc ghì đầu: đỉnh đứng yên nên mui = bep + 1,8; cả đôi vặn quanh tâm khung.
const hue = (tre, gat) => ({
  mui: `${190 + tre}S -4.4, ${215 + tre}L -4.4, 335F 1.85, 385O 2.85, 570L 2.85, 700O -5.2, 920S .7, 1110S 0`, duoi: `${190 + tre}S -4.9, ${235 + tre}L -4.9, 360F 2.2, 395O 2.7, 570L 2.7, 715O -7.3, 935S .6, 1115S 0`,
  bep: "335L 0, 385O 1.05, 570L 1.05, 700O 0", phinh: "335L 0, 385O .9, 570L .9, 700O 0", lac: `570L 0, 680O ${14 * gat}, 860S ${-6 * gat}, 1040S 0`,
});
export default {
  y: "Hai mũi tên như hai con dê: lùi hẳn ra ngoài khung rồi lao vào húc đầu nhau, ghì chặt trán vặn cả đôi qua lại một nhịp, rồi bật tung ngược ra hai góc, đầu ngật ra sau, xong thủng thẳng về chỗ",
  spec: spec(DUR, { root: { o: "12 12", r: "385L 0, 460S 15, 555S -13, 700S 4, 880S 0" }, ...haiMui(DUR, HAI, [hue(0, 1), hue(0, 1)]) }, { tron: true }),
  ve: goc.ve,
};
