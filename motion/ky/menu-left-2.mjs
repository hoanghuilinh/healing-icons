import { spec, net } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { lopDang } from "./import.mjs";
import { dangNe } from "./merge.mjs";
import { nacMin } from "./v-shaped-arrow-down.mjs";
import { veVach, so } from "./menu.mjs";
// ===== Hai môi là hai vạch dài, vạch giữa là lưỡi mọc từ họng bên trái =====
/** Lưỡi dài thêm `d`, chóp cong lệch `c` (dương là rủ xuống). */
const luoi = ([d, c]) => { const l = 9.3333 + d; return c ? `M3 12C${so(3 + l * 0.35)} ${so(12 - c * 0.3)} ${so(3 + l * 0.72)} ${so(12 - c * 0.35)} ${so(3 + l)} ${so(12 + c)}` : `M3 12H${so(3 + l)}`; };
/** tren, duoi: mốc môi trên và môi dưới (ty, r quanh khoé bên trái); dai, cong: mốc lưỡi; nac: nấc đổi dáng lưỡi lúc chạy nhanh. */
export const leLuoi = (dur, { tren, duoi, dai, cong }, nac = [0.3, 0.22]) => {
  const P = dangNe(dur, "l", nacMin(dur, [doc("tx", dai, dur), doc("tx", cong, dur)], nac, [0.12, 0.12]), [0.05, 0.1]);
  return { spec: spec(dur, { tren: { o: "3 5", ...tren }, duoi: { o: "3 19", ...duoi }, ...P.bp }, { tron: true }), ve: veVach([(c) => net("tren", "M3 5H21", c), (c) => lopDang(P, luoi, "net", c), (c) => net("duoi", "M3 19H21", c)], [1], [1]) };
};
export default {
  y: "Lè lưỡi trêu: hai môi mím lại, lưỡi thụt vào, rồi môi hé rộng, lưỡi thè dài ra tới mép, chóp lưỡi vẩy lên rồi vẩy xuống, thụt phắt về và hai môi chụm lại theo",
  ...leLuoi(880, {
    tren: { ty: "110S .8, 290O -2.6, 490L -2.6, 620F 1, 740S -.2, 850S 0" },
    duoi: { ty: "110S -.8, 290O 2.6, 490L 2.6, 620F -1, 740S .2, 850S 0" },
    dai: "115S -2.5, 300S 8.6, 460L 8.6, 595S -1.4, 730S .3, 850S 0",
    cong: "170L 0, 300S -2.6, 430S 2.6, 560S 0",
  }),
};
