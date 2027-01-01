import { spec, net, mang, mo, khoet, den, AN } from "./_dung.mjs";
import { VACH, chemGhim, nuaTren } from "./pin-slash.mjs";
import { chemXich, dai } from "./link-2-slash.mjs";
import { TIM1 } from "./heart-lock.mjs";
const TREN = "M19.284 4.716C18.432 4.072 17.3827 3.6733 16.232 3.6667C14.5293 3.688 12.9467 4.5467 12.0013 5.96C11.0546 4.5453 9.4733 3.688 7.7706 3.6667C4.9399 3.684 2.6586 5.9854 2.6679 8.812C2.6679 12.372 4.6919 15.1693 6.8546 17.1467", DUOI = "M10.0921 19.5641C10.6008 19.8762 11.0448 20.1237 11.3733 20.2946C11.7693 20.5013 12.232 20.5013 12.628 20.2946C14.7213 19.2025 21.3333 15.2454 21.3333 8.8106C21.3338 8.6557 21.3161 8.5062 21.3004 8.3558";
const NOI = [["n1", "M21.3004 8.3558C21.1874 6.8649 20.4226 5.5555 19.284 4.716"], ["n2", "M10.0921 19.5641C9.1522 18.9937 7.9824 18.184 6.8546 17.1467"]];
/** Tim bị chém, hai nửa trượt ngược chiều nhau dọc vết cắt. a, b: vạch bắt đầu chém, chém xong; nga: tim ngả một lần lúc vạch rút; tren, duoi: mỗi nửa trượt bao xa (mỗi trục); giu: giữ ở đỉnh; n1, n2: nhịp hai đoạn nối (xem noi ở chemGhim). */
export const truotTim = (dur, { a, b, nga, tren, duoi, dai: D = 135, giu = 35, ve = 170, xa, n1 = [12.4, 14.4, "duoi", 14.5], n2 = [6.6, 7.6, "duoi", 9.4] }) => {
  const C = chemXich(dur, 0.92, a, b).xuong(5) + 4, k = (v) => `${C}L 0, ${C + D}O ${v}, ${C + D + giu}L ${v}, ${C + D + giu + ve}G ${-v * 0.14}, ${C + D + giu + ve + 110}G 0`;
  return chemGhim(dur, { a, b, tren: { r: nga, tx: k(-tren), ty: k(tren) }, duoi: { r: nga, tx: k(duoi), ty: k(-duoi) }, ngaDuoi: `${C}L 0`, noi: { n1, n2 }, ...(xa ? { xa } : {}) });
};
// Dải khoét dưới vạch kéo dài thêm ra ngoài góc trên phải, để lúc nửa dưới trồi lên không sót mẩu tim ở quá đầu vạch.
const NGOAI = '<path data-part="hat" fill="none" stroke="#000" stroke-width="7" d="M20.8 2.49L31 -7.71"/>', 
  // Khe chỉ từ mép trên của vạch trở xuống (nuaDuoi của pin-slash khoét rộng hơn): lúc tim ngả mà vạch chưa ra hết thì không khấc trắng phía trên vạch.
  duoi = (d, c) => khoet(den("duoi", "M62.87 -40L-40 62.87V-40Z") + dai("khe", -0.6, 3) + NGOAI, mang("duoi", d, c), "b");
const vien = net("tren", TREN) + net("duoi", DUOI) + NOI.map(([p, d]) => net(p, d, 1, AN)).join(""), DUR = 840;
export default {
  y: "Vạch rút về góc cho quả tim liền lại và ngả ra, vừa đứng thẳng thì vạch chém phập xuống, hai nửa tim trượt ngược chiều nhau dọc vết cắt, nửa trên tuột xuống, nửa dưới trồi lên, rồi trượt về khớp lại",
  spec: spec(DUR, truotTim(DUR, { a: 265, b: 355, nga: "80L 0, 200O -5.5, 225L -5.5, 325S 0", tren: 1.45, duoi: 1.45 }), { tron: true }),
  ve: {
    outline: vien + net("vach", VACH, 2),
    "outline-duo": mo(0.3, nuaTren(TIM1.nen, 2), duoi(TIM1.nen, 2)) + vien + net("vach", VACH),
    fill: nuaTren(TIM1.khoi, 1) + duoi(TIM1.khoi, 1) + net("vach", VACH, 2),
    "fill-duo": mo(0.4, nuaTren(TIM1.khoi, 2), duoi(TIM1.khoi, 2)) + net("vach", VACH),
  },
};
