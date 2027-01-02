import { spec, net } from "./_dung.mjs";
import { veVach } from "./menu.mjs";
// ===== Vạch ngắn là dùi trống cầm ở đầu phải, hai vạch dài là hai mặt trống =====
/** dui: mốc dùi (ty cả tay cầm, r quanh đầu phải, dương là chóp lên); tren, duoi: mốc hai mặt trống. */
export const duiTrong = (dur, { dui, tren, duoi }) => ({
  spec: spec(dur, { dui: { o: "21 12", ...dui }, tren: { o: "12 5", ...tren }, duoi: { o: "12 19", ...duoi } }),
  ve: veVach([(c) => net("tren", "M3 5H21", c), (c) => net("dui", "M11.6667 12H21", c), (c) => net("duoi", "M3 19H21", c)], [1], [1]),
});
export default {
  y: "Dùi trống giữa hai mặt trống: vạch ngắn nhún chóp xuống lấy đà, vung lên gõ bật vạch trên, dội xuống gõ bật vạch dưới, rồi lắc nhỏ dần về giữa",
  ...duiTrong(860, {
    dui: { r: "95S -6, 233F 21, 250L 21, 410F -21, 427L -21, 565S 6, 695S -2, 810S 0", ty: "95S .3, 233F -1, 250L -1, 410F 1, 427L 1, 565S 0" },
    tren: { ty: "250L 0, 325O -2.6, 470S .8, 610S -.2, 720S 0", r: "250L 0, 325O 5, 470S -2, 610S 0" },
    duoi: { ty: "427L 0, 500O 2.6, 635S -.8, 755S .2, 840S 0", r: "427L 0, 500O -5, 635S 2, 770S 0" },
  }),
};
