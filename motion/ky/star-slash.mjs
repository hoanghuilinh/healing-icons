import { spec, net, mo, khoet, den, mang, AN } from "./_dung.mjs";
import { VACH, chemXich, dai } from "./link-2-slash.mjs";
import { chemGhim, nuaTren } from "./pin-slash.mjs";
import { SAO } from "./star-lock.mjs";
const TREN = "M6.5947 17.4053L7.1667 14.068L2.3333 9.356L9.0133 8.3853L12 2.3333L14.9867 8.3853L15.5347 8.4653", DUOI = "M20.4731 9.1831L21.6667 9.356L16.8333 14.068L17.9747 20.72L12 17.58";
const NOI = [["n1", "M20.4731 9.1831L15.5347 8.4653"], ["n2", "M12 17.58L6.0253 20.72L6.5947 17.4053"]];
/** Sao bị chém, lưỡi chém kéo tuột nửa dưới xuống theo, nửa trên bật ngược lên. a, b: vạch bắt đầu chém, chém xong; nga: sao ngả một lần lúc vạch rút; tren, duoi: mỗi nửa trượt bao xa (mỗi trục); giu: giữ ở đỉnh. */
export const keoSao = (dur, { a, b, nga, tren, duoi, dai: D = 135, giu = 35, ve = 170, xa }) => {
  const C = chemXich(dur, 0.92, a, b).xuong(6) + 4, o = SAO.tam, k = (v) => `${C}L 0, ${C + D}O ${v}, ${C + D + giu}L ${v}, ${C + D + giu + ve}G ${-v * 0.13}, ${C + D + giu + ve + 105}G 0`;
  const bp = chemGhim(dur, { a, b, tren: { o, r: nga, tx: k(tren), ty: k(-tren) }, duoi: { o, r: nga, tx: k(-duoi), ty: k(duoi) }, ngaDuoi: `${C}L 0`, noi: { n1: [12.6, 14.2, "duoi", 14.6], n2: [4.6, 8.4, "duoi", 10, 5.4] }, ...(xa ? { xa } : {}) });
  // che: nối dài khe dưới vạch ở phía chân trái, để nửa dưới trôi xa vẫn không thò mẩu chân qua đầu vạch. chan: Outline Duo chỉ tô nền chân trái khi viền của nó đã mọc gần xong.
  const V = chemXich(dur, 0.92, a, b), an = (u, v) => ({ o, up: "duoi", op: `0L 1, ${u}L 1, ${u + 1}L 0, ${v}L 0, ${v + 1}L 1` });
  return { ...bp, che: an(V.len(4.6), V.xuong(5.4)), chan: an(V.len(9.4), V.xuong(9.6)) };
};
// Khe chỉ từ mép trên của vạch trở xuống, như heart-slash: lúc sao ngả mà vạch chưa ra hết thì không khấc trắng phía trên vạch.
const nuaD = (d, c, them = "") => khoet(them + den("che", "M10 18.2L2 26.2H-4V14H10Z") + den("duoi", "M62.87 -40L-40 62.87V-40Z") + dai("khe", -0.6, 3), mang("duoi", d, c), "b");
const vien = net("tren", TREN) + net("duoi", DUOI) + NOI.map(([p, d]) => net(p, d, 1, AN)).join(""), DUR = 840;
export default {
  y: "Vạch rút về góc cho ngôi sao liền lại và ngả đầu theo, sao vừa đứng thẳng thì vạch chém phập xuống kéo tuột nửa dưới trôi theo dọc vết cắt, nửa trên bật ngược lên, rồi hai nửa trượt về khớp lại",
  spec: spec(DUR, keoSao(DUR, { a: 265, b: 355, nga: "85L 0, 210O 12, 232L 12, 330S 0", tren: 0.95, duoi: 1.95 }), { tron: true }),
  ve: {
    outline: vien + net("vach", VACH, 2),
    "outline-duo": mo(0.3, nuaTren(SAO.nen, 2), nuaD(SAO.nen, 2, den("chan", "M11.3475 16.9423L12 17.58V17.65L5 21.7V17H11.3Z"))) + vien + net("vach", VACH),
    fill: nuaTren(SAO.khoi, 1) + nuaD(SAO.khoi, 1) + net("vach", VACH, 2),
    "fill-duo": mo(0.4, nuaTren(SAO.khoi, 2), nuaD(SAO.khoi, 2)) + net("vach", VACH),
  },
};
