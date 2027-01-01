import { spec } from "./_td.mjs";
import goc, { HAI, diBuoc } from "../ky/arrow-triangle-line-minimize-diagonal-2.mjs";
import { haiMui } from "../ky/arrow-triangle-line-expand-diagonal.mjs";
const DUR = 1200;
const ron = (tre, ben) => ({
  mui: `150S -5.8, ${165 + tre}L -5.8, ${diBuoc(165 + tre, [-3, -0.2, 1.85], 85, 50)}, 860L 1.85, 1030S -.5, 1160S 0`, duoi: `150S -5.8, ${195 + tre}L -5.8, ${diBuoc(195 + tre, [-3.1, -0.3, 1.8], 85, 50)}, 875L 1.8, 1040S -.5, 1165S 0`,
  ngang: "610L 0, 680S 1.3, 775S -1.3, 860S 0",
  nghieng: `${165 + tre}L 0, ${[1, -1, 0].map((k, i) => `${208 + tre + i * 135}S ${13 * k * ben}`).join(", ")}, 610L 0, 680S -8, 775S 8, 860S 0`,
});
export default {
  y: "Hai mũi tên lùi ra ngoài khung rồi lạch bạch tiến vào từng bước dài, nghiêng bên này ngả bên kia, tới sát nhau thì cọ mũi qua lại hai cái như chào nhau, rồi cùng lùi về chỗ",
  spec: spec(DUR, haiMui(DUR, HAI, [ron(60, 1), ron(0, 1)], { tam: 4 }), { tron: true }),
  ve: goc.ve,
};
