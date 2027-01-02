import { spec, net } from "./_dung.mjs";
import { doc, ghi } from "../ky-td/_td.mjs";
import { nhe } from "./download-2.mjs";
import { luoi, nhan, veVien } from "./border-bottom.mjs";
import { lopDang } from "./import.mjs";
import { dangNe } from "./merge.mjs";
import { giuNac } from "./open-external.mjs";
import { quayVot } from "./subscription.mjs";
// ===== Kẹp gắp: hai vạch là hai càng kẹp, bản lề ở đầu trái; hai đầu phải chụm lại bóp trúng chấm cuối, chấm trơn tuột về phía bản lề dồn cả hàng =====
const A = 3.6667, B = 20.3333, L = 16.6667, RAD = Math.PI / 180, KHE = 0.5, s = (n) => +n.toFixed(2), C = luoi((c, r) => r % 4 === 0 || (r !== 2 && c !== 2));
/** bop: mốc góc chụm của mỗi càng (độ, âm là há ra); tuot: [lúc bắt đầu, lúc xong, quãng] chấm cuối tuột sang trái; nha: mốc cả hàng về chỗ (1 là đang dồn, 0 là yên); ve: mốc hai chấm trên dưới về chỗ (1 là đang bị ấn). */
export const kepGap = (dur, { bop, tuot, nha, ve, tho = 1 }) => {
  const G = doc("r", bop, dur), K = doc("tx", nha, dur), V = doc("tx", ve, dur), [t0, t1, q] = tuot, Q = doc("tx", `${t0}L 0, ${quayVot(t0, 0, t1, -q, 0.12, 0.55)}`, dur), giu = parseFloat(nha), giuV = parseFloat(ve);
  // Hàng giữa: chấm cuối tuột đi, húc tới chấm nào thì đẩy chấm ấy theo; rồi cả hàng giãn về.
  const day = (c, t) => { const v = Math.min(0, Q(t) + (4 - c) * (4.16667 - 2 - KHE)); return v; }, X = (c, t) => (t < 1 || t > dur - 1 ? 0 : t < giu ? day(c, t) : day(c, giu) * K(t));
  // Chấm trên, chấm dưới: càng ấn tới đâu lùi tới đó, rồi bật về.
  const an = (t) => { const g = G(t) * RAD; return Math.max(0, (2 + KHE + (12 - A) * Math.sin(g)) / Math.cos(g) - 4.16667); }, Y = (t) => (t < 1 || t > dur - 1 ? 0 : t < giuV ? an(t) : Math.max(an(t), an(giuV) * V(t)));
  const gon = (f, k) => nhe({ x: { o: "0 0", [k]: ghi(f, dur) } }).x[k], X0 = (t) => X(0, t), y = gon(Y, "ty");
  const P = dangNe(dur, "n", giuNac(dur, (t) => [G(t), X0(t)], [1.7 * tho, 0.5 * tho]), [0.01, 0.01]), R = L + 0.3333;
  const nen = ([g, x]) => { if (!g && !x) return "M20.6667 3.3333H3.3333V20.6667H20.6667Z"; const u = s(A + R * Math.cos(g * RAD)), v = R * Math.sin(g * RAD); return `M${u} ${s(3.3333 + v)}L3.33 3.33Q${s(3.3333 + 2 * x)} 12 3.33 20.67L${u} ${s(20.6667 - v)}Z`; };
  const bp = { ...P.bp, tren: { o: `${A} ${A}`, r: bop }, duoi: { o: `${A} ${B}`, r: nhan(bop, -1) } };
  for (const o of C) bp[o.n] = { o: `${o.x} ${o.y}`, ...(o.r === 2 ? { tx: gon((t) => X(o.c, t), "tx") } : { ty: o.r < 2 ? y : nhan(y, -1) }) };
  return { G, X, Y, spec: spec(dur, bp, { tron: true }), ve: veVien({ vach: (c) => net("tren", `M${A} ${A}H${B}`, c) + net("duoi", `M${A} ${B}H${B}`, c), nen: lopDang(P, nen, "mang", 2), nhom: C.map((o) => [o.n, [o]]) }) };
};
const { spec: sp, ve } = kepGap(900, {
  bop: "115S -4, 140L -4, 295S 20.2, 350L 20.2, 540G -3.6, 690S 1.2, 810S 0", tuot: [294, 446, 7.85], nha: "480L 1, 680G -.05, 800S 0", ve: "365L 1, 560G -.4, 700S .12, 810S 0",
});
export default { y: "Kẹp gắp: hai vạch là hai càng kẹp có bản lề bên trái, hai đầu phải há ra rồi chụm sập lại bóp trúng chấm cuối, chấm trơn tuột về phía bản lề húc dồn cả hàng giữa sang trái, rồi càng bật mở, hàng chấm lăn giãn về chỗ", spec: sp, ve };
