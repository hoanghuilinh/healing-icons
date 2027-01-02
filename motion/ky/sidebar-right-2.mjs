import { spec, net, mang, mo, khoet, den } from "./_dung.mjs";
import { doc, ghi } from "../ky-td/_td.mjs";
import { nhe } from "./download-2.mjs";
import { VO, KHOI } from "./layout-move-to-bottom.mjs";
// Thẻ là hình chữ nhật đối xứng nên lộn đúng nửa vòng quanh tâm là trùng hình nghỉ. Fill Duo có thẻ lệch tâm 0,6667 nên dùng bộ phận riêng `theD`.
const THE = "M13.6667 7.6667H17.6667V16.3333H13.6667Z", DAC = "M17.6667 17.3333H13.6667C13.1146 17.3333 12.6667 16.8854 12.6667 16.3333V7.6667C12.6667 7.1146 13.1146 6.6667 13.6667 6.6667H17.6667C18.2188 6.6667 18.6667 7.1146 18.6667 7.6667V16.3333C18.6667 16.8854 18.2188 17.3333 17.6667 17.3333Z";
const DACD = "M18.3335 6H14.3335C13.7812 6 13.3335 6.4477 13.3335 7V17C13.3335 17.5523 13.7812 18 14.3335 18H18.3335C18.8857 18 19.3335 17.5523 19.3335 17V7C19.3335 6.4477 18.8857 6 18.3335 6Z";
/** the: mốc { tx, ty, r } của thẻ quanh tâm nó (r kết thúc ở bội của 180); hop: cả hộp; noc: mép trên của thẻ không lên quá độ cao này, thẻ xoay tới đâu né tới đó; troi: thẻ bay ngoài hộp nên độ cao ấy tính theo khung hình, không theo hộp. */
export const lonThe = (dur, { the: { tx, ty, r }, noc, troi, hop: { o = "12 12", ...hop } }) => {
  const Y = doc("ty", ty, dur), R = doc("r", r, dur), L = troi ? doc("ty", hop.ty, dur) : () => 0, cao = (t) => { const g = (R(t) * Math.PI) / 180; return noc + 5.3333 * Math.abs(Math.cos(g)) + 3 * Math.abs(Math.sin(g)) - 12 - L(t); };
  const the = { ...nhe({ the: { ty: ghi((t) => Math.max(Y(t), cao(t)), dur) } }).the, tx, r };
  // Viền hộp không hiện xuyên qua ruột thẻ khi thẻ vắt qua nóc.
  const vien = khoet(den("the", THE), net("hop", VO), "v");
  return {
    spec: spec(dur, { hop: { o, ...hop }, the: { o: "15.6667 12", up: "hop", ...the }, theD: { o: "16.3335 12", up: "hop", ...the } }, { tron: true }),
    ve: {
      outline: vien + net("the", THE, 2), "outline-duo": mo(0.3, khoet(den("the", THE), mang("hop", VO, 2))) + vien + net("the", THE),
      fill: net("hop", VO) + mang("the", DAC, 2), "fill-duo": mo(0.4, mang("hop", KHOI, 2)) + mang("theD", DACD),
    },
  };
};
export default {
  y: "Lộn nhào trong hộp: ngăn rời nhún xuống ngả ra sau, rồi bật lên sang trái, lộn nửa vòng ngược chiều kim đồng hồ, giữa chừng nằm ngang lơ lửng sát nóc, rơi trở về đúng chỗ cũ làm hộp lún xuống một cái rồi yên",
  ...lonThe(880, {
    noc: 5.3,
    the: { r: "115S 9, 130L 9, 470S -184, 575S -178.5, 690S -180", tx: "115S .5, 130L .5, 300S -3.9, 480S .15, 590S 0", ty: "115S .7, 130L .7, 302S -3.4, 480S .7, 590O -.25, 680S 0" },
    hop: { ty: "115S .5, 135L .5, 235O -.5, 400S 0, 478L 0, 535O 1.5, 660S -.4, 790S 0" },
  }),
};
