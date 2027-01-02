import { spec, net, mang, mo, khoet, den, AN } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { yenDong } from "./chats.mjs";
import { khung, netDen } from "./file.mjs";
import { nhe } from "./download-2.mjs";
// Kính lăn như bánh xe dọc đáy ô: đi bao nhiêu thì xoay đúng bấy nhiêu theo vành. Viền ô hở ra trước kính và khép lại sau kính, khe giữ đúng 2 như lúc nghỉ.
const C = [17.3333, 16], DO = 180 / Math.PI, XA = 6.8, LAN = 4;
const VIEN = "M21.6667 10.5456V9C21.6667 7.5267 20.4733 6.3333 19 6.3333H5C3.5267 6.3333 2.3333 7.5267 2.3333 9V15C2.3333 16.4733 3.5267 17.6667 5 17.6667H10.556", PHAI = "M21.6667 10.3V15C21.6667 16.4733 20.4733 17.6667 19 17.6667H6";
const KINH = "M17.3333 19C18.9901 19 20.3333 17.6573 20.3333 16 20.3333 14.3427 18.9901 13 17.3333 13 15.6765 13 14.3333 14.3427 14.3333 16 14.3333 17.6573 15.6765 19 17.3333 19Z", CAN = "M19.4533 18.12 21.6667 20.3333";
const KINHT = "M22.3739 19.6263 20.7668 18.0192C21.1181 17.4241 21.3335 16.7396 21.3335 16 21.3335 13.7943 19.5392 12 17.3335 12 15.1277 12 13.3335 13.7943 13.3335 16 13.3335 18.2057 15.1277 20 17.3335 20 18.0731 20 18.7577 19.7845 19.3527 19.4333L20.9597 21.0404C21.1551 21.2357 21.4109 21.3333 21.6668 21.3333 21.9227 21.3333 22.1785 21.2357 22.3739 21.0404 22.7645 20.6497 22.7645 20.0168 22.3739 19.6263ZM15.3335 16C15.3335 14.8972 16.2307 14 17.3335 14 18.4363 14 19.3335 14.8972 19.3335 16 19.3335 16.5501 19.11 17.0488 18.7495 17.4105 18.7485 17.4115 18.7472 17.4119 18.7463 17.4128 18.7453 17.4137 18.7451 17.4151 18.7441 17.416 18.3823 17.7767 17.8836 18 17.3336 18 16.2308 18 15.3335 17.1028 15.3335 16Z";
// Các điểm dọc một cạnh viền: đứng từ y0 xuống, góc bo 2.6667, rồi ngang tới x1.
const diem = (x, h, y0, x1) => { const R = 2.6667, D = [], n = (p, q, k) => { for (let i = 0; i <= k; i++) D.push([p[0] + ((q[0] - p[0]) * i) / k, p[1] + ((q[1] - p[1]) * i) / k]); }; n([x, y0], [x, 15], 60); for (let i = 1; i < 60; i++) { const a = (i / 60) * (Math.PI / 2); D.push([x + h * R * (1 - Math.cos(a)), 15 + R * Math.sin(a)]); } n([x + h * R, 17.6667], [x1, 17.6667], 200); let s = 0; return D.map((p, i) => [...p, (s += i ? Math.hypot(p[0] - D[i - 1][0], p[1] - D[i - 1][1]) : 0)]); };
// Nét động của viền vẽ dư quá đầu một chút rồi cắt bằng `d`: cắt giữa chừng thì đúng chỗ, còn để hết cỡ thì Chromium vẽ hụt 0,3.
const DU = 1.2, DT = diem(2.3333, 1, 9, 10.556 + DU).map(([x, y, s]) => [x, y, s + 23.923]), DP = diem(21.6667, -1, 10.3, 6);
/** lui: mốc kính lăn sang trái bao xa; o: mốc của ô (kính nằm trong ô nên đi theo). */
export const lan = (dur, { lui, o }) => {
  const X = doc("tx", lui, dur), g = (t) => -X(t) / LAN;
  // Xa nhất mà nét còn cách vành và cách cán đúng khe.
  const tim = (D, t) => {
    const cx = C[0] - X(t), a = Math.PI / 4 + g(t), [ux, uy] = [Math.cos(a), Math.sin(a)], L = D.at(-1)[2]; let s = D[0];
    for (const p of D) { const [x, y] = p; const dx = x - cx, dy = y - C[1], k = Math.max(3, Math.min(6.13, dx * ux + dy * uy)); if (Math.hypot(dx, dy) < XA || Math.hypot(dx - k * ux, dy - k * uy) < 3.2) break; s = p; }
    return [s[1], (1 - Math.max(0.02, s[2]) / L) / 1.01];
  }, ngon = (D) => (t) => ({ d: tim(D, t)[1] });
  // Bản tô: phần ô bên phải kính, dưới đầu nét viền, hở theo đúng nét viền để không sót mảnh vụn cạnh cán.
  const gon = (t) => ({ tx: -X(t), ty: tim(DP, t)[0] + Math.max(2.77 - 2.38 * Math.max(0, X(t)), -2.4, Math.min(1.5, 4.875 * (X(t) - 3.4) - 2.4)) - 13.32 });
  return spec(dur, { o: { o: "12 17.6667", ...o }, ...nhe({ kinh: khung(dur, C.join(" "), "o", (t) => ({ tx: -X(t), r: g(t) * DO })), vyen: { o: "12 12", up: "o", op: yenDong(dur).yen }, vien: { ...khung(dur, "12 12", "o", ngon(DT)), op: yenDong(dur).dong }, phai: { ...khung(dur, "19 15", "o", ngon(DP)), op: yenDong(dur).dong }, gon: khung(dur, C.join(" "), "o", gon) }) }, { tron: true });
};
const HO = den("gon", "M17.3333 13.35H36V36H17.3333Z") + den("kinh", "M17.3333 10a6 6 0 1 0 0 12a6 6 0 1 0 0-12") + netDen("kinh", CAN, 6);
const vien = net("vyen", VIEN) + net("vien", VIEN.replace("10.556", `${10.556 + DU}`), 1, AN) + net("phai", PHAI, 1, AN), kinh = (c) => net("kinh", KINH, c) + net("kinh", CAN, c);
const o = (d) => khoet(HO, mang("o", d, 2)), NEN = "M5.3333 6.6667C3.86 6.6667 2.6667 7.86 2.6667 9.3333V14.6667C2.6667 16.14 3.86 17.3333 5.3333 17.3333H18.6667C20.14 17.3333 21.3333 16.14 21.3333 14.6667V9.3333C21.3333 7.86 20.14 6.6667 18.6667 6.6667Z", DAC = "M5 5.3333C2.978 5.3333 1.3333 6.9779 1.3333 9V15C1.3333 17.0221 2.978 18.6667 5 18.6667H19C21.0223 18.6667 22.6667 17.0221 22.6667 15V9C22.6667 6.9779 21.0223 5.3333 19 5.3333Z";
export default {
  y: "Kính lúp lăn như bánh xe dọc đáy ô nhập sang trái, cán quay lộn lên theo vòng lăn, đáy ô há ra trước kính và khép lại sau lưng kính, kính phanh gấp làm ô chúi theo, rồi lăn ngược về khớp đúng góc hở",
  spec: lan(980, { lui: "140S -.8, 390G 6.3, 435S 5.8, 475L 5.8, 700G -.25, 800S 0", o: { r: "180L 0, 400S -4, 470S -3, 690S .9, 830S 0", tx: "370L 0, 425O -.5, 620S 0" } }),
  ve: {
    outline: vien + kinh(2),
    "outline-duo": mo(0.3, o(NEN)) + vien + kinh(1),
    fill: khoet(HO, mang("o", DAC)) + mang("kinh", KINHT, 2),
    "fill-duo": mo(0.4, o(DAC)) + mang("kinh", KINHT),
  },
};
