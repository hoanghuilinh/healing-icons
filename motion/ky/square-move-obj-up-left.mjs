import { spec, net, mang, mo, khoet, den } from "./_dung.mjs";
import { tenKeo, veTen } from "./arrow-diagonal-in.mjs";
import { nhe } from "./download-2.mjs";
import { lopDang } from "./import.mjs";
import { dangNe } from "./merge.mjs";
import { netDen } from "./file.mjs";
import { doc } from "../ky-td/_td.mjs";
// ===== Dùng chung với square-move-obj-up-right: khung đứng yên, mũi tên ba cỡ (cùng cách vẽ với square-move-obj-down-left) =====
const so = (n) => `${+n.toFixed(2) + 0}`.replace(/^(-?)0\./, "$1.");
export const KHUNG = "M6.3333 3.6667H17.6667A2.6667 2.6667 0 0 1 20.3333 6.3333V17.6667A2.6667 2.6667 0 0 1 17.6667 20.3333H6.3333A2.6667 2.6667 0 0 1 3.6667 17.6667V6.3333A2.6667 2.6667 0 0 1 6.3333 3.6667Z";
export const KHUNG1 = "M6.3333 2.6667H17.6667A3.6667 3.6667 0 0 1 21.3333 6.3333V17.6667A3.6667 3.6667 0 0 1 17.6667 21.3333H6.3333A3.6667 3.6667 0 0 1 2.6667 17.6667V6.3333A3.6667 3.6667 0 0 1 6.3333 2.6667Z";
const dich = (x, y, k) => `<g data-lop="" transform="translate(${x} ${y})">${k}</g>`;
/** Mũi tên ba cỡ theo hướng mui [±1, 1] tính từ T của Outline: Fill lệch ra 1,3333 (màu đen để khoét), Fill Duo lệch ra 0,6667 với cánh 4, thân ngắn hơn một chút nhưng chạy chung mốc. */
export const tenO = (T, [a, b]) => {
  const T4 = { ...T, canh: T.canh.map(([x, y]) => [T.chop[0] + Math.sign(x - T.chop[0]) * 4, T.chop[1] + Math.sign(y - T.chop[1]) * 4].map((v) => +v.toFixed(4))), duoi: [T.chop[0] - a * 3.6667, T.chop[1] - b * 3.6667].map((v) => +v.toFixed(4)) };
  return { fill: dich(a * 1.3333, b * 1.3333, veTen(T, 1, (p, d, x) => netDen(p, d, 2, x))), duo: dich(a * 0.6667, b * 0.6667, veTen(T4, 1).replace(/(data-part="can"[^>]*L)[\d. -]+/, (m, d) => `${d}${so(T.chop[0] - a * 12.741)} ${so(T.chop[1] - b * 12.741)}`)) };
};
// ===== Nhổ củ cải: đuôi mũi tên móc vào góc ô, giật ô bật khỏi góc phòng, ô treo lủng lẳng rồi rơi =====
// Ô xoay quanh tâm cung bo của chính góc bị móc, nên đung đưa bao nhiêu chỗ móc vẫn khớp đuôi mũi tên. Ba cỡ vẽ có tâm riêng theo góc bo.
const T = { chop: [7.6667, 7.6667], canh: [[12, 7.6667], [7.6667, 12]], duoi: [11.6667, 11.6667] }, s = (n) => `${+n.toFixed(3)}`, MOC = -3.38;
/** Ô vuông a tới b, ba góc bo r, góc dưới phải đổi từ R (khớp góc phòng) sang r khi đã rời góc (k 0 tới 1). */
const o = (a, b, r, R) => ([k]) => { const q = R + (r - R) * k, g = (x, y, n = r) => `A${s(n)} ${s(n)} 0 0 1 ${s(x)} ${s(y)}`; return `M${s(a + r)} ${s(a)}H${s(b - r)}${g(b, a + r)}V${s(b - q)}${g(b - q, b, q)}H${s(a + r)}${g(a, b - r)}V${s(a + r)}${g(a + r, a)}Z`; };
const NET = o(13.6667, 20.3333, 1.3333, 2.6667), LO = o(12, 18.6667, 1.3333, 1.3333)([1]), DAC = o(12, 21.3333, 2.3333, 3.6667);
const GOC = "M15 20.3333A1.3333 1.3333 0 0 1 13.6667 19V15A1.3333 1.3333 0 0 1 15 13.6667H19A1.3333 1.3333 0 0 1 20.3333 15", DACN = "M21.3333 12V17.6667A3.6667 3.6667 0 0 1 17.6667 21.3333H12V14.3333A2.3333 2.3333 0 0 1 14.3333 12Z";
/** ra: ô rời góc bao nhiêu (mỗi trục), du: ô đu quanh góc bị móc (độ); ten: { mui, cup, buong: mốc đuôi sau khi nhả móc }; moc: [ms đuôi chạm ô, ms nhả]; h: cả khối. */
export const nhoO = (dur, { ra, du, ten, moc: [m0, m1], h }) => {
  const M = doc("tx", ra, dur), D = doc("tx", ten.duoi, dur), n = Math.round(dur * 0.12), am = ra.split(", ").map((x) => { const [a, v] = x.split(" "); return `${a} ${-v}`; }).join(", ");
  const duoi = Array.from({ length: n + 1 }, (_, i) => (dur * i) / n).map((t) => `${+t.toFixed(1)}L ${(t >= m0 && t <= m1 ? MOC + M(t) * Math.SQRT2 : D(t)).toFixed(3)}`).join(", ");
  const theo = (c) => ({ o: `${c} ${c}`, tx: am, ty: am, r: du }), dang = (ten_, c) => dangNe(dur, ten_, (t) => [Math.min(1, M(t) / 1.2)], [0.5], { o: `${c} ${c}`, up: c === 15 ? "o" : "dac", tranh: [ra, du, ...Object.values(h)] }), F = dang("n", 15), G = dang("d", 14.3333), K = tenO(T, [-1, -1]);
  const vien = lopDang(F, (q) => (q[0] ? NET(q) : GOC), "net");
  return {
    spec: spec(dur, { root: { o: "12 12", ...h }, o: theo(15), lo: theo(13.3333), dac: theo(14.3333), ...F.bp, ...G.bp, ...nhe(tenKeo(dur, T, { ...ten, duoi })) }, { tron: true }),
    ve: {
      outline: net("khung", KHUNG) + vien + veTen(T, 2), "outline-duo": mo(0.3, khoet(lopDang(F, NET, "mang", "#000"), mang("khung", KHUNG, 2))) + net("khung", KHUNG) + vien + veTen(T, 1),
      fill: khoet(den("lo", LO) + K.fill, mang("khung", KHUNG1)), "fill-duo": mo(0.4, mang("khung", KHUNG1, 2)) + lopDang(G, (q) => (q[0] ? DAC(q) : DACN), "mang") + K.duo,
    },
  };
};
export default {
  y: "Nhổ củ cải: mũi tên thò đuôi móc vào góc ô, ghì cho căn phòng nhón theo, rồi giật phựt, ô bật khỏi góc phòng, treo lủng lẳng ở đuôi mũi tên đu qua đu lại, tuột móc rơi bịch về góc cũ làm phòng nảy chúi xuống",
  ...nhoO(940, {
    ra: "212L 0, 352O 4, 400S 3.8, 478L 3.8, 606F 0", du: "212L 0, 285S -6, 405S 18, 510S 7, 606S 0", moc: [140, 478],
    ten: { mui: "140S -.7, 180L -.7, 285O 1.55, 480L 1.55, 680S -.35, 830S 0", duoi: `140S ${MOC}, 478L ${(MOC + 3.8 * Math.SQRT2).toFixed(3)}, 540O 2.5, 720S -.3, 850S 0`, cup: "180L 0, 285O 4, 480L 4, 680S 0" },
    h: { tx: "150L 0, 228S -1.2, 380S .2, 604L .2, 662O 1.7, 800S -.3, 900S 0", ty: "150L 0, 228S -1.2, 380S .2, 604L .2, 662O 1.7, 800S -.3, 900S 0", r: "150L 0, 228S 3, 380S 0, 604L 0, 662O 4, 800S -1.2, 900S 0" },
  }),
};
