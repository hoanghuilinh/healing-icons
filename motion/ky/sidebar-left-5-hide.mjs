import { spec, net, mang, mo, khoet } from "./_dung.mjs";
import { doc, ghi } from "../ky-td/_td.mjs";
import { nhe } from "./download-2.mjs";
import { netDen } from "./file.mjs";
import { gon } from "./layout-move-to-bottom.mjs";
import { muiV } from "./sidebar-left-hide.mjs";
// Vạch là tấm ván dựng: đầu trên và chân dời riêng, suy ra chỗ giữa và góc nghiêng. Mũi V thúc đầu nào thì khe từ chóp tới vạch không dưới 0,62.
const T = { chop: [12.3333, 12], canh: [[15.3333, 9], [15.3333, 15]], huong: -1 }, NUA = 4.3333, KHE = 12.3333 - 7.6667 - 2.62, DO = 180 / Math.PI;
const VIEN = "M17.6667 3.6667H6.3333C4.8606 3.6667 3.6667 4.8606 3.6667 6.3333V17.6667C3.6667 19.1395 4.8606 20.3333 6.3333 20.3333H17.6667C19.1395 20.3333 20.3333 19.1395 20.3333 17.6667V6.3333C20.3333 4.8606 19.1395 3.6667 17.6667 3.6667Z";
const DAC = "M17.6667 2.6667H6.3333C4.3106 2.6667 2.6667 4.3107 2.6667 6.3333V17.6667C2.6667 19.6894 4.3106 21.3333 6.3333 21.3333H17.6667C19.6894 21.3333 21.3333 19.6894 21.3333 17.6667V6.3333C21.3333 4.3107 19.6894 2.6667 17.6667 2.6667Z";
/** dau, chan: mốc đầu trên và chân vạch dời ngang; mui: { tx, ty, r, cup }; ca: cả hộp. */
export const xoVan = (dur, { dau, chan, mui, ca: { o = "12 12", ...ca } }) => {
  const [A, B, X, Y] = [dau, chan, mui.tx, mui.ty].map((m) => doc("tx", m, dur)), tai = (t) => A(t) + (B(t) - A(t)) * ((Y(t) + NUA) / 2 / NUA), tx = (t) => Math.max(X(t), tai(t) - KHE), g = (t) => Math.asin((A(t) - B(t)) / 2 / NUA);
  const M = muiV(dur, T, { ...mui, tx, ty: Y }), vach = (ve) => ve("vach", "M7.6667 7.6667V16.3333") + M.ve(ve);
  return {
    do: { A, B, X, khe: (t) => X(t) - tai(t) + KHE },
    spec: spec(dur, { root: { o, ...ca }, ...nhe({ vach: { o: "7.6667 12", tx: ghi((t) => (A(t) + B(t)) / 2, dur), r: ghi((t) => g(t) * DO, dur) }, ...M.bp }) }, { tron: true }),
    ve: {
      outline: vach((p, d) => net(p, d, 2)) + net("hop", VIEN), "outline-duo": mang("hop", VIEN, 2, 'opacity=".3"') + vach((p, d) => net(p, d)) + net("hop", VIEN),
      fill: khoet(vach((p, d) => netDen(p, d)), mang("hop", DAC)), "fill-duo": mo(0.4, mang("hop", DAC, 2)) + vach((p, d) => net(p, d)),
    },
  };
};
export default {
  y: "Xô tấm ván: mũi V nhích lên lấy đà rồi húc một phát vào nửa trên của vạch và dội ngay ra xa, vạch đổ nghiêng tựa đầu vào mép trái còn chân đứng yên, khoang trái hẹp lại, nghỉ một nhịp rồi vạch tự bật dậy quá đà một chút, mũi V trôi về chỗ",
  ...gon(xoVan(900, {
    dau: "212L 0, 292F -2.1, 335S -1.7, 380S -2.1, 540L -2.1, 690G .6, 790S -.15, 870S 0", chan: "0L 0, 900L 0",
    mui: { tx: "125S 1, 145L 1, 228F -2.6, 250L -2.6, 360O 2.3, 530L 2.3, 720G -.3, 850S 0", ty: "125S -1.9, 255L -1.9, 360S 0", cup: "145L 0, 212F 5, 250O -7, 360S 0" },
    ca: { tx: "214L 0, 320O -1, 530L -1, 700S .25, 830S 0" },
  })),
};
