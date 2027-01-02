import { spec, net, mang } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { gon, gonMoc } from "./arrow-trend-down.mjs";
// Hình đối xứng qua tâm 12 12: viết số cho bi dưới trái và mũi tên trái, nửa kia đổi dấu.
const DAI = 13.78, am = (m) => m?.replace(/(-?[\d.]+)(?=\s*(,|$))/g, (x) => -x || 0);
/** Quãng bi đi so với chỗ cũ: đường chéo từ chỗ này sang chỗ kia, phình sang bên lach đơn vị ở giữa để hai bi lách nhau. u: 0 ở chỗ cũ, 1 ở chỗ mới. */
export const lachQua = (u, lach) => { const v = Math.min(1, Math.max(0, u)), b = lach * Math.sin(Math.PI * v); return [12.6667 * u + 0.757 * b, -14.6667 * u + 0.653 * b]; };
/** bi(t): [dịch x, dịch y] của bi dưới trái; be: cỡ dọc đường bay, cỡ ngang; ten: cả mũi tên trái dạt; rut: đầu mũi thụt dọc thân (dương là thụt); nut: mốc nên lấy mẫu. */
export const doiCho = (dur, { bi, doc: sx, ngang: sy, goc = -49.2, ten, rut, nut }) => {
  const R = doc("tx", rut, dur), T = (i) => gonMoc((t) => bi(t)[i], dur, 0.03, nut, 0, 2), x = T(0), y = T(1), d = gonMoc((t) => R(t) / DAI / 1.01, dur, 0.002, nut, 0, 4);
  const nua = (n, h, o, dau) => { const s = h < 0 ? am : (m) => m; return {
    ["b" + n]: gon({ o, tx: s(x), ty: s(y), r: `183.333L ${goc}, ${dur - 200}L ${goc}, ${dur - 16.667}L 0`, sx, sy }), ["m" + n]: gon({ o: dau, tx: s(ten.tx), ty: s(ten.ty), r: ten.r }),
    ["t" + n]: gon({ o: dau, up: "m" + n, d }), ["d" + n]: gon({ o: dau, up: "m" + n, ty: s(am(rut)) }),
  }; };
  return spec(dur, { ...nua(1, 1, "5.6667 19.3333", "5.6667 13"), ...nua(2, -1, "18.3333 4.6667", "18.3333 11") }, { tron: true });
};
const B1 = "M5.6667 21.6667C6.9553 21.6667 8 20.6244 8 19.3333 8 18.0423 6.9553 17 5.6667 17 4.378 17 3.3333 18.0423 3.3333 19.3333 3.3333 20.6244 4.378 21.6667 5.6667 21.6667Z", B2 = "M18.3333 7C19.622 7 20.6667 5.9577 20.6667 4.6667 20.6667 3.3756 19.622 2.3333 18.3333 2.3333 17.0447 2.3333 16 3.3756 16 4.6667 16 5.9577 17.0447 7 18.3333 7Z";
const F1 = "M5.6667 22.3333C7.3235 22.3333 8.6667 20.9901 8.6667 19.3333 8.6667 17.6765 7.3235 16.3333 5.6667 16.3333 4.0098 16.3333 2.6667 17.6765 2.6667 19.3333 2.6667 20.9901 4.0098 22.3333 5.6667 22.3333Z", F2 = "M18.3333 7.6667C19.9901 7.6667 21.3333 6.3235 21.3333 4.6667 21.3333 3.0098 19.9901 1.6667 18.3333 1.6667 16.6765 1.6667 15.3333 3.0098 15.3333 4.6667 15.3333 6.3235 16.6765 7.6667 18.3333 7.6667Z";
const TEN = net("t1", "M12 4.3333H8.3333C6.86 4.3333 5.6667 5.52 5.6667 7V13") + net("t2", "M12 19.6667H15.6667C17.14 19.6667 18.3333 18.48 18.3333 17V11") + net("d1", "M2.3533 9.68 5.6773 13 9 9.68") + net("d2", "M21.6467 14.32 18.3227 11 15 14.32");
const MO = (f, o) => mang("b1", f ? F1 : B1, 2, `opacity="${o}"`) + mang("b2", f ? F2 : B2, 2, `opacity="${o}"`);
const DUR = 950, U = doc("tx", "233.333L 0, 300S .14, 466.667L .8, 550O 1.06, 600L 1.06, 700S .985, 800S 1", DUR);
export default {
  y: "Hai viên bi đổi ghế: mỗi mũi tên nhấc lên rồi giáng xuống đá văng viên bi trước mặt, hai mũi dội lùi nhường lối, hai bi lách sát qua nhau ở giữa theo đường chéo rồi ngồi phịch vào ghế của nhau, mũi tên trở lại nhấn một cái cho yên",
  spec: doiCho(DUR, {
    bi: (t) => lachQua(U(t), 3.2), nut: [233.333, 300, 466.667, 550, 600, 700, 800],
    doc: "183.333L 1, 233.333O 1.08, 300S 1, 383.333S .88, 466.667S .9, 550S .84, 633.333S 1.06, 733.333S 1", ngang: "183.333L 1, 233.333O .86, 300S .9, 383.333S .82, 466.667S .9, 550S 1.08, 633.333S .97, 733.333S 1",
    ten: { tx: "233.333L 0, 350S -1.2, 433.333L -1.2, 616.667S 0", ty: "133.333S -1.6, 166.667L -1.6, 233.333F 1, 350O -2.2, 433.333L -2.2, 616.667S .9, 766.667S 0" },
    rut: "233.333L 0, 350O 2.3, 433.333L 2.3, 600S 0",
  }),
  ve: {
    outline: net("b1", B1, 2) + net("b2", B2, 2) + TEN, "outline-duo": MO(0, 0.3) + net("b1", B1) + net("b2", B2) + TEN,
    fill: mang("b1", F1, 2) + mang("b2", F2, 2) + TEN, "fill-duo": MO(1, 0.4) + TEN,
  },
};
