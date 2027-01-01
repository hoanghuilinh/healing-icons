import { spec, net, mo, AN } from "./_dung.mjs";
import { chemXich } from "./link-2-slash.mjs";
import { nuaTren, nuaDuoi } from "./pin-slash.mjs";
import { TIM2 } from "./heart-2-lock.mjs";
// ---- Quả tim bị chém theo đường chéo, hai nửa há ra như một vết rách quanh bản lề ở đầu trên phải. "tren": nửa hai múi, dính với vạch; "duoi": nửa mang mũi tim. "n1" (múi phải), "n2" (cạnh trái) là hai đoạn viền chỉ mọc ra lúc vạch đã rút. ----
export const VACHT = "M21.3333 2.6667L3.6667 20.3333";
const TREN = "M7.6413 16.3587L3.732 12.296C1.796 10.2587 1.88 7.0374 3.9173 5.1027C5.9546 3.1667 9.176 3.2507 11.1106 5.288C11.4706 5.6667 11.7706 6.1 11.9986 6.5707C13.3293 3.8294 16.7959 2.82 19.4253 4.5747", DUOI = "M10.4153 19.2409L11.0386 19.8881C11.5626 20.4333 12.4359 20.4333 12.9599 19.8881L20.2666 12.296C21.3058 11.2029 21.8303 9.6639 21.6067 8.0496";
const NOI = [["n1", "M21.6067 8.0496C21.58 7.835 21.541 7.62 21.488 7.408C21.2467 6.4893 20.7213 5.6467 20.008 5.0213C19.82 4.8564 19.626 4.7085 19.4253 4.5747"], ["n2", "M10.4153 19.2409L7.6413 16.3587"]];
/** Bộ phận của tim bị chém. a, b: vạch bắt đầu chém, chém xong; phong: [dãy mốc sx, dãy mốc sy] tim liền thân co thắt hay phồng quanh mũi tim trước nhát chém, giá trị là phần cộng thêm vào 1;
 * ha: nửa dưới há ra bao nhiêu độ; giat: nửa trên giật ngược bao nhiêu độ; mui: mũi tim; bl: bản lề. xa: dãy mốc cộng thêm cho vạch; cho: múi phải chờ thêm mấy ms cho vạch ra hẳn rồi mới nối. */
export const chemTim = (dur, { a, b, phong: [px, py], ha, giat, dai = 130, giu = 30, ve = 175, mui = TIM2.mui, bl = "20.6 4", xa = {}, cho = 0 }) => {
  const V = chemXich(dur, 0.92, a, b), C = b - 12, [mx, my] = mui.split(" ").map(Number), [hx, hy] = bl.split(" ").map(Number);
  const doi = (s, f) => s.split(",").map((m) => { const [t, v] = m.trim().split(/\s+/); return `${t} ${f(+v).toFixed(4)}`; }).join(", ");
  // Phồng quanh mũi tim mà gốc của bộ phận là bản lề: bù bằng một quãng dịch cùng nhịp.
  const nen = { sx: doi(px, (v) => 1 + v), sy: doi(py, (v) => 1 + v), tx: doi(px, (v) => (hx - mx) * v), ty: doi(py, (v) => (hy - my) * v) };
  const van = (g) => `${C}L 0, ${C + dai}O ${g}, ${C + dai + giu}L ${g}, ${C + dai + giu + ve}G ${-g * 0.1}, ${C + dai + giu + ve + 105}G 0`;
  const noi = (tu, toi, moc, tre = 0) => { const u = V.len(tu) + tre, v = V.xuong(toi) - 6; return { o: bl, up: "duoi", d: `0L 1, ${u}L 1, ${u + moc}O 0, ${v}L 0, ${v + 26}L 1`, op: `0L 0, ${u}L 0, ${u + 1}L 1, ${v + 26}L 1, ${v + 27}L 0` }; };
  return { tren: { o: bl, ...nen, r: van(giat) }, duoi: { o: bl, ...nen, r: van(-ha) }, hat: { o: bl, r: van(giat) }, vach: { ...V.vach, up: "hat", ...xa }, khe: { ...V.khe(bl, "duoi"), ...xa }, n1: noi(14, 14.6, 36, cho), n2: noi(6.4, 7.6, 55) };
};
const vien = net("tren", TREN) + net("duoi", DUOI) + NOI.map(([p, d]) => net(p, d, 1, AN)).join("");
const DUR = 830;
export default {
  y: "Vạch rút về góc cho quả tim liền lại, tim co thắt lại, vừa nở bung ra thì vạch chém phập xuống, nửa mang mũi tim há bật ra như vết rách quanh múi phải, nửa trên giật ngược lên, rồi hai nửa khép vào nhau",
  spec: spec(DUR, chemTim(DUR, { a: 255, b: 350, phong: ["120L 0, 230O -.09, 322F .02, 460O 0", "120L 0, 230O -.13, 322F .03, 460O 0"], ha: 8.5, giat: 2.5, cho: 8 }), { tron: true }),
  ve: {
    outline: vien + net("vach", VACHT, 2),
    "outline-duo": mo(0.3, nuaTren(TIM2.nen, 2), nuaDuoi(TIM2.nen, 2)) + vien + net("vach", VACHT),
    fill: nuaTren(TIM2.khoi, 1) + nuaDuoi(TIM2.khoi, 1) + net("vach", VACHT, 2),
    "fill-duo": mo(0.4, nuaTren(TIM2.khoi, 2), nuaDuoi(TIM2.khoi, 2)) + net("vach", VACHT),
  },
};
