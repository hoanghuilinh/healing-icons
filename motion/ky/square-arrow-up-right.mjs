import { spec } from "./_dung.mjs";
import { tenKeo } from "./arrow-diagonal-in.mjs";
import { nhe } from "./download-2.mjs";
import { dangNe } from "./merge.mjs";
import { doc } from "../ky-td/_td.mjs";
import { hop4, veHop } from "./square-arrow-up.mjs";
const T = { chop: [15.6667, 8.3333], canh: [[11, 8.3333], [15.6667, 13]], duoi: [8.3333, 15.6667] };
// Con vật nhảy trong thùng: mũi tên đi theo thùng (root), thùng chỉ lún quanh mặt đáy.
/** lun: nóc hạ bao nhiêu (âm là vươn cao); root: cả thùng bay; ten: mũi tên tính theo thùng. */
export const nhay = (dur, lun, root, ten) => {
  const L = doc("tx", lun, dur), P = dangNe(dur, "h", (t) => [L(t)], [0.22]), net_ = ([n]) => { const w = 0.3 * n; return hop4([[-w, n], [w, n], [w, 0], [-w, 0]]); };
  return { spec: spec(dur, { root: { o: "12 12", ...root }, ...P.bp, ...nhe(tenKeo(dur, T, ten)) }, { tron: true }), ve: veHop(P, T, { net_ }) };
};
export default {
  y: "Như con thú nhảy trong thùng: mũi tên thu mình nép vào góc dưới trái, thùng lún theo, rồi vọt chéo đập vào góc trên phải, thùng nặng trễ một nhịp mới bị giật bổng lên nghiêng mình, rơi xuống chạm đất bằng góc trái trước, lún phịch, mũi tên dồn xuống rồi yên",
  ...nhay(880, "165S 1.3, 195L 1.3, 285O -.3, 360S 0, 540L 0, 595O 1.3, 715S -.25, 820S 0", {
    tx: "262L 0, 395O 1.95, 430L 1.95, 560S 0", ty: "262L 0, 390O -2, 430L -2, 540F 0", r: "262L 0, 370O -4.5, 430L -4.5, 540S -2.8, 590F 0",
  }, {
    mui: "165S -1.9, 195L -1.9, 268F 1.9, 330O 2.1, 430L 2, 545S 1, 620O -2.6, 750S .4, 840S 0", duoi: "165S -1.1, 240L -1.1, 325O 2.5, 430L 2.3, 545S .6, 620O -1.7, 750S .3, 840S 0",
    cup: "165S -6, 195L -6, 255S 8, 320S -4, 430S 0, 540L 0, 620S -6, 750S 0",
  }),
};
