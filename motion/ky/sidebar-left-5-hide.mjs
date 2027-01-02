import { spec, net, mang, mo, khoet } from "./_dung.mjs";
import { doc, ghi } from "../ky-td/_td.mjs";
import { nhe } from "./download-2.mjs";
import { netDen } from "./file.mjs";
import { gon } from "./layout-move-to-bottom.mjs";
import { muiV } from "./sidebar-left-hide.mjs";
// Vạch là tủ đứng: đầu trên và chân dời riêng, suy ra chỗ giữa và góc nghiêng. Mũi V thúc đầu nào thì khe từ chóp tới vạch không dưới 0,62.
const T = { chop: [12.3333, 12], canh: [[15.3333, 9], [15.3333, 15]], huong: -1 }, NUA = 4.3333, KHE = 12.3333 - 7.6667 - 2.62, DO = 180 / Math.PI;
const VIEN = "M17.6667 3.6667H6.3333C4.8606 3.6667 3.6667 4.8606 3.6667 6.3333V17.6667C3.6667 19.1395 4.8606 20.3333 6.3333 20.3333H17.6667C19.1395 20.3333 20.3333 19.1395 20.3333 17.6667V6.3333C20.3333 4.8606 19.1395 3.6667 17.6667 3.6667Z";
const DAC = "M17.6667 2.6667H6.3333C4.3106 2.6667 2.6667 4.3107 2.6667 6.3333V17.6667C2.6667 19.6894 4.3106 21.3333 6.3333 21.3333H17.6667C19.6894 21.3333 21.3333 19.6894 21.3333 17.6667V6.3333C21.3333 4.3107 19.6894 2.6667 17.6667 2.6667Z";
/** dau, chan: mốc đầu trên và chân vạch dời ngang; mui: { tx, ty, r, cup }; ca: cả hộp. */
export const keTu = (dur, { dau, chan, mui, ca: { o = "12 12", ...ca } }) => {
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
  y: "Kê tủ sát tường: mũi V ngóc lên thúc vào đầu trên của vạch làm vạch ngả chéo tựa vào mép trái, lùi ra chúi xuống thúc tiếp vào chân, vạch đứng thẳng áp liền vào mép hộp, mũi V buông lùi ra, rồi vạch bật ra quá một chút đẩy mũi V về giữa",
  ...gon(keTu(920, {
    dau: "188L 0, 262O -3.05, 590L -3.05, 735G .4, 830S -.1, 900S 0", chan: "428L 0, 502O -3.05, 590L -3.05, 735G .4, 830S -.1, 900S 0",
    mui: { tx: "105S .8, 125L .8, 190F -2.1, 262O -4.5, 285L -4.5, 365S -.5, 428F -2.5, 502O -5.1, 520L -5.1, 600S -2.7, 745G .5, 870S 0", ty: "125S -2.3, 275L -2.3, 385S 2.15, 515L 2.15, 610S 0", cup: "125L 0, 190F 5, 262O -7, 365S 0, 428F 5, 502O -7, 520L -7, 600S 0" },
    ca: { tx: "190L 0, 275O -.6, 370S -.2, 430L -.2, 515O -1, 590L -1, 745S .3, 880S 0" },
  })),
};
