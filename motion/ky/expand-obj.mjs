import { spec, net, mang, mo, den, khoet } from "./_dung.mjs";
import { doc, tach } from "../ky-td/_td.mjs";
import { gon, gonMoc, nutCua } from "./arrow-trend-down.mjs";
import { nhan, oBo } from "./grid-empty-obj-bottom-left.mjs";
import { k60 } from "./repeat-2.mjs";
// ===== Ô bột: vuông bo góc bị ép, kéo theo đường chéo. Viền là mảng ngoài trừ mảng trong; cạnh hình thoi nằm cách đều tâm nên hai mảng chỉ khác nhau một hệ số, nét lúc nào cũng dày 2, không có nấc. =====
const NUA = 4.3333, D = NUA * Math.SQRT2, O = (e) => oBo([12 - NUA - e, 12 - NUA - e, 12 + NUA + e, 12 + NUA + e], 2 + e);
/** doc: cỡ theo đường chéo trên trái tới dưới phải, ngang: cỡ theo đường chéo kia, r: quay, tx, ty: dời. Mốc đếm bằng khung 60 Hz. Trả ba bộ phận n (mép ngoài), v (giữa nét), l (mép trong). */
export const oBot = (dur, { doc: d, ngang, r = "1L 0", tx, ty }, deu) => {
  const m = [d, ngang, r].map(k60), A = doc("s", m[0], dur), B = doc("s", m[1], dur), Q = doc("r", m[2], dur), nut = nutCua(...m);
  const bp = (e) => {
    const f = (k) => (t) => { const a = A(t), b = B(t), h = (D * a * b) / Math.hypot(a, b), z = ((h + e) * NUA) / (h * (NUA + e)), c = Math.cos((Q(t) * Math.PI) / 180), s = Math.sin((Q(t) * Math.PI) / 180), u = (z * (a + b)) / 2, v = (z * (a - b)) / 2, T = tach(c * u - s * v, s * u + c * v, c * v - s * u, s * v + c * u); if (k === "r") T.r += Math.round((Q(t) - T.r) / 360) * 360; return T[k]; };
    const g = (k, sai, nghi) => gonMoc(f(k), dur, sai, nut, nghi);
    return gon({ o: "12 12", deu, r: g("r", 0.15, 0), k: g("k", 0.15, 0), sx: g("sx", 0.002, 1), sy: g("sy", 0.002, 1), tx: tx && k60(tx), ty: ty && k60(ty) });
  };
  return { n: bp(1), v: bp(0), l: bp(-1) };
};
const TAY = ["M3 8.3333V4.3333C3 3.5973 3.5973 3 4.3333 3H8.3333", "M15.6667 21H19.6667C20.4027 21 21 20.4027 21 19.6667V15.6667"], tay = (c) => net("ta", TAY[0], c) + net("tb", TAY[1], c), vien = khoet(den("l", O(-1)), mang("n", O(1)), "o");
export const VE = { outline: vien + tay(2), "outline-duo": mo(0.3, mang("v", O(0), 2)) + vien + tay(1), fill: mang("n", O(1)) + tay(2), "fill-duo": mo(0.4, mang("n", O(1), 2)) + tay(1) };
/** ep: hai tay tiến vào (dương) hay kéo ra trên mỗi trục; voi: [tay trên, tay dưới] với theo về góc trên phải. */
export const nhao = (dur, bot, ep, { voi, deu } = {}) => {
  const p = k60(ep), m = k60(nhan(-1, ep)), [a, b] = (voi ?? [[], []]).map((v) => (voi ? { tx2: k60(v), ty2: k60(nhan(-1, v)) } : {}));
  return spec(dur, { ...oBot(dur, bot, deu), ta: { o: "3 3", tx: p, ty: p, ...a }, tb: { o: "21 21", tx: m, ty: m, ...b } }, { tron: true });
};
export default {
  y: "Nhào bột: hai ngoặc là hai bàn tay mở ra rồi ấn vào, ép ô giữa bẹp chéo phình sang hai bên, nhả hờ rồi ấn thêm cú nữa, sau đó kéo phăng ra hai góc làm ô bột dài ngoẵng theo tay, rồi bột co phựt lại",
  spec: nhao(950, {
    doc: "9L 1, 14S .78, 16L .78, 20S .9, 24S .73, 27L .73, 36O 1.27, 38L 1.27, 44S .93, 50S 1", ngang: "9L 1, 14S 1.13, 16L 1.13, 20S 1.06, 24S 1.16, 27L 1.16, 36O .87, 38L .87, 44S 1.05, 50S 1",
  }, "6S -.8, 7L -.8, 14S 2.15, 16L 2.15, 20S 1.2, 24S 2.2, 27L 2.2, 36O -1.7, 38L -1.7, 46S .3, 52S 0"),
  ve: VE,
};
