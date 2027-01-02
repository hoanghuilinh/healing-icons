import { spec, net, mo } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { hinhTich } from "./check-2.mjs";
import { lopDang } from "./import.mjs";
import { dangNe } from "./merge.mjs";
import { nacMin } from "./v-shaped-arrow-down.mjs";
// ===== Hai dấu tích xô nhau =====
// Dấu trái là hai nhánh cứng quay quanh khuỷu, dấu phải là một đường liền oằn theo dáng nhưng dời bằng transform: chỗ húc (đuôi dấu phải) chạy liên tục ở cả hai phía nên khe đúng ở mọi tần số màn hình.
const H = { nghi: "M11.3413 17.744L12.3333 19L23 5.3333", E: [12.3333, 19], A: [[11.3413, 17.744]], B: [[23, 5.3333]] }, v2 = hinhTich(H);
/** sau: { than, ngan, dai } mốc của dấu trái (cả dấu, nhánh ngắn, nhánh dài); truoc: mốc dời của dấu phải; oan: { mb, cb } nhánh dài của dấu phải ngả ra, cong. */
export const xoNhau = (dur, { than, ngan, dai }, truoc, oan, nac = [0.9, 1.4]) => {
  const f = [doc("tx", oan.mb, dur), doc("tx", oan.cb, dur)], P = dangNe(dur, "v", nacMin(dur, f, nac, [0.3, 0.5]), [0.1, 0.1], { o: "12.3333 19", up: "p", tranh: Object.values(truoc) });
  const trai = net("n", "M1 12.6667L6 19") + net("d", "M6 19L16.6667 5.3333"), phai = (c) => lopDang(P, ([mb, cb]) => v2([0, 0, mb, cb, 0]), "net", c);
  return {
    spec: spec(dur, { t: { o: "6 19", ...than }, n: { o: "6 19", up: "t", r: ngan }, d: { o: "6 19", up: "t", r: dai }, p: { o: "12.3333 19", ...truoc }, ...P.bp }, { tron: true }),
    ve: { outline: trai + phai(2), "outline-duo": trai + phai(1), fill: trai + phai(2), "fill-duo": mo(0.4, phai(2)) + trai },
  };
};
export default {
  y: "Nét sau đuổi kịp nét trước: dấu tích trái lùi khép mình lấy đà rồi lao sang phải húc vào đuôi dấu bên phải, dồn nó trượt tới sát mép, hai nhánh dài bị trễ lại nên dựng đứng và oằn ra sau, ép nhau một nhịp rồi dấu phải bật lưng hất trả, cả hai về chỗ",
  ...xoNhau(880, {
    than: { tx: "2L .16, 145S -.85, 175L -.85, 290F 1.6, 385S 3.95, 435L 3.95, 600S -.15, 770S .16, 877L .16, 879L 0" }, ngan: "145S 10, 185L 10, 385S -2, 435L -2, 600S 5, 770G 0", dai: "145S -5, 185L -5, 300S -13, 455L -13, 600S 0",
  }, { tx: "2L -.16, 288L -.16, 390S 2.6, 430L 2.6, 575S -.4, 750G -.16, 877L -.16, 879L 0" }, {
    mb: "280L 0, 375S -6, 435L -6, 590S -3, 770G 0", cb: "280L 0, 350S -10, 435L -10, 560S 3, 650S 0",
  }, [0.5, 0.8]),
};
