import { spec, net, mang, mo, AN } from "./_dung.mjs";
import { gon, gonMoc, hienDong, nutCua, yenNghi } from "./arrow-trend-down.mjs";
import { quay } from "./play-rotate-clockwise.mjs";
import { cungTu, tai } from "./refresh-3.mjs";
import { doc } from "../ky-td/_td.mjs";
// ===== Dùng chung cho refresh-3-clockwise-slash: vòng hai mũi bị vạch chéo cắt làm hai nửa. Khe nằm yên quanh vạch, cung quay chạy qua khe; mỗi nửa (trên trái "u", dưới phải "l") dời riêng được. =====
// Nửa trên trái chạy tới tim vạch, nửa dưới phải hở một khe như hình nghỉ.
const CUA = { u: [135, 315], l: [339.5, 470.5] };
/** H: { h: 1 xuôi kim, -1 ngược; cung: [[góc đầu, góc cuối], ...] theo chiều tăng, trong đó mũi ở đầu cuối nếu h = 1; canh: đầu ngạnh của từng cung }. quay: dãy mốc góc vòng quay so với vạch. Trả danh sách mẩu cung nhìn thấy. */
const mau = (H, dur, q) => H.cung.flatMap(([a, b], i) => Object.entries(CUA).flatMap(([n, [lo, hi]]) => [-360, 0, 360].flatMap((k) => {
  const dau = (t) => Math.min(Math.max(a + q(t), lo + k), hi + k), dai = (t) => { const l = Math.min(b + q(t), hi + k) - dau(t); return l < 6 ? 0 : l; }; // ngắn hơn 6 độ chỉ là một chấm rời: ẩn hẳn
  let toi = 0; for (let t = 0; t <= dur; t += 4) toi = Math.max(toi, dai(t));
  return toi > 0.5 ? [{ ten: `${n}${i}${k < 0 ? "a" : k ? "c" : "b"}`, nua: n, dau, dai, goc: dau(0), toi: toi + 2 }] : [];
})));
const trongCua = (g) => { for (const [n, [lo, hi]] of Object.entries(CUA)) for (const k of [-360, 0, 360]) if (g >= lo + k - 0.01 && g <= hi + k + 0.01) return [n, g - lo - k, hi + k - g]; };
/** vong: kênh của cả hình (vòng và vạch); quay: góc vòng so với vạch; u, l: { tx, ty } của từng nửa; vach: kênh của vạch; canh: ngạnh ngắn đi (0 đến 1). */
export const xeVong = (dur, H, { vong, quay: qm, u = {}, l = {}, vach, canh, root }) => {
  const q = doc("tx", qm, dur), ca = canh ? doc("tx", canh, dur) : () => 0, op = hienDong(dur), nut = nutCua(qm), N = { u, l }, f = Object.fromEntries(["u", "l"].map((n) => [n, { tx: N[n].tx ? doc("tx", N[n].tx, dur) : () => 0, ty: N[n].ty ? doc("tx", N[n].ty, dur) : () => 0 }]));
  const o = { ...(root ? { root } : {}), yen: yenNghi(dur), vong: { o: "12 12", ...vong }, vach: gon({ o: "12 12", up: "vong", ...vach }), nu: gon({ o: "12 12", up: "vong", ...u }), nl: gon({ o: "12 12", up: "vong", ...l }) };
  for (const m of mau(H, dur, q)) o[m.ten] = gon({ o: "12 12", up: "vong", ...N[m.nua], op, r: gonMoc((t) => m.dau(t) - m.goc, dur, 0.2, nut, 0, 2), d: gonMoc((t) => (1 - m.dai(t) / m.toi) / 1.01, dur, 0.003, nut, 0, 4) });
  H.cung.forEach((c, i) => {
    const mui = H.h > 0 ? c[1] : c[0], o2 = (k) => (t) => { const w = trongCua(mui + q(t)); return w ? f[w[0]][k](t) : 0; };
    // Ngạnh tắt khi mũi chui dưới vạch, mọc dần khi mũi đã ra khỏi khe đủ xa (ngạnh chĩa ngược về phía vạch).
    const ng = (t) => { const w = trongCua(mui + q(t)); return w ? 1 - (1 - ca(t)) * Math.min(1, Math.max(0, (H.h > 0 ? w[1] : w[2]) - 20) / 14, (H.h > 0 ? w[2] : w[1]) / 3) : 1; };
    o["n" + i] = gon({ o: "12 12", up: "vong", op, r: qm, tx: gonMoc(o2("tx"), dur, 0.02, nutCua(u.tx, l.tx), 0, 3), ty: gonMoc(o2("ty"), dur, 0.02, nutCua(u.ty, l.ty), 0, 3), d: gonMoc((t) => ng(t) / 1.01, dur, 0.01, nut) });
  });
  return o;
};
export const VACH = "M2.6667 21.3333L21.3333 2.6667";
const NEN = ["m18.8353 5.1647c-1.7493-1.7493-4.166-2.8313-6.8353-2.8313C6.6613 2.3333 2.3333 6.6615 2.3333 12c0 2.6693 1.082 5.086 2.8313 6.8353L18.8353 5.1647Z", "m7.9623 20.7755c1.2293.5681 2.5947.8912 4.0377.8912 5.3387 0 9.6667-4.3281 9.6667-9.6667 0-1.4372-.3203-2.7971-.8839-4.0221-.0541-.1177-.4499-.0685-.4499-.0685L7.9197 20.3224s-.0699.4012.0425.4532Z"];
/** Bốn style. quay, dur phải đúng như đưa vào xeVong (các mẩu cung phụ thuộc góc quay). yen: các nét nghỉ; to: các mảng tô nghỉ. */
export const veXeVong = (dur, H, qm, { yen, to }) => {
  const M = mau(H, dur, doc("tx", qm, dur)), dong = (c) => M.map((m) => net(m.ten, cungTu(m.goc, m.toi), c, AN)).join("") + H.cung.map((a, i) => net("n" + i, `M${tai(H.h > 0 ? a[1] : a[0])}L${H.canh[i].join(" ")}`, c, AN)).join("");
  const v = (c) => yen.map((d) => net("yen", d, c)).join("") + dong(c), t = (c) => to.map((d) => mang("yen", d, c)).join("") + dong(c);
  return {
    outline: v(1) + net("vach", VACH, 2), "outline-duo": mang("nu", NEN[0], 2, 'opacity=".3"') + mang("nl", NEN[1], 2, 'opacity=".3"') + v(1) + net("vach", VACH),
    fill: t(1) + net("vach", VACH, 2), "fill-duo": mo(0.4, t(2)) + net("vach", VACH),
  };
};
/** Vạch trượt dọc theo chính nó: dãy mốc, dương là về phía dưới trái. */
export const doc2 = (m) => ({ tx: m.replace(/(-?[\d.]+)(?=\s*(,|$))/g, (x) => +(-x * Math.SQRT1_2).toFixed(3) || 0), ty: m.replace(/(-?[\d.]+)(?=\s*(,|$))/g, (x) => +(x * Math.SQRT1_2).toFixed(3) || 0) });
// ===== refresh-3-anticlockwise-slash =====
export const HINH = { h: -1, cung: [[202.285, 358.41], [22.285, 178.41]], canh: [[2.3333, 4.3333], [21.6667, 19.6667]] };
export const YEN = ["M21.052 8.604a9.6 9.6 0 0 1 .611 3.128", "m2.333 4.333.72 4a9.67 9.67 0 0 1 15.781-3.167", "M5.166 18.834a9.64 9.64 0 0 1-2.83-6.566", "m21.667 19.667-.72-4a9.67 9.67 0 0 1-12.343 5.386"];
export const TO = [
  "m21.6621 12.7317c-.5397 0-.9844-.4297-.9987-.9727-.0267-.9648-.2103-1.9083-.5469-2.804-.194-.5169.0677-1.0937.5847-1.2877.5163-.194 1.0937.0671 1.2877.5847.4147 1.1041.6413 2.2656.6732 3.4525.0156.5521-.4199 1.0117-.972 1.0267-.0091.0007-.0189.0007-.028.0007Z",
  "m3.054 9.3333c-.0352 0-.0703-.002-.1061-.0059-.442-.0469-.8001-.3796-.8789-.8171l-.72-4c-.0976-.5436.2637-1.0632.8073-1.1615.5429-.0899 1.0632.2631 1.1615.8073l.2369 1.3191c1.9857-2.5788 5.0736-4.1419 8.4453-4.1419 2.8483 0 5.5267 1.11 7.5416 3.1251.3907.3907.3907 1.0235 0 1.414s-1.0235.3907-1.414 0c-1.6373-1.6373-3.8139-2.5391-6.1276-2.5391-3.5325 0-6.6809 2.1113-8.0215 5.3796-.1549.3783-.5228.6204-.9245.6204Z",
  "m5.1653 19.8347c-.2559 0-.5117-.0976-.7071-.2929-1.9381-1.9388-3.0463-4.5124-3.1204-7.2461-.0149-.5521.4199-1.0117.972-1.0267.5293-.0488 1.0117.4199 1.0267.972.0605 2.2207.9609 4.3112 2.5359 5.8867.3907.3907.3907 1.0241 0 1.414-.1953.1953-.4512.2929-.7071.2929Z",
  "m12 22.6667c-1.2884 0-2.5495-.2279-3.748-.6777-.5169-.194-.7787-.7701-.5847-1.2877.1947-.5169.7735-.78 1.2877-.5847.9727.3652 1.9973.5501 3.0449.5501 3.5325 0 6.6809-2.1113 8.0215-5.3796.1687-.4115.5865-.6595 1.0305-.6145.442.0469.8001.3796.8789.8171l.72 4c.0976.5436-.2637 1.0632-.8073 1.1615-.5364.0957-1.0632-.2631-1.1615-.8073l-.2369-1.3191c-1.9857 2.5788-5.0736 4.1419-8.4453 4.1419Z",
];
const DUR = 1100, Q = quay(DUR, [[0, 100, 0, 8, 50, 50], [116.667, 450, 8, -183, 66, 50], [450, 566.667, -183, -180, 50, 50]]);
export default {
  y: "Cưa vòng: vạch chéo là lưỡi cưa kéo lên đẩy xuống hai nhát trong lúc vòng quay ngược kim đồng hồ, nhát cuối ăn đứt, vòng khựng lại tách làm hai nửa hé ra hai bên lưỡi cưa, rồi khép đánh cạch, lưỡi cưa nẩy nhẹ",
  spec: spec(DUR, xeVong(DUR, HINH, {
    vong: { s: "100S .88, 816.667L .88, 1000S 1" }, quay: Q,
    vach: doc2("100S -3, 216.667S 3.2, 333.333S -3, 450S 3.2, 650L 3.2, 833.333S -.6, 966.667S 0"),
    u: { tx: "450L 0, 566.667O -2.3, 633.333L -2.3, 750F .2, 866.667S 0", ty: "450L 0, 566.667O -2.3, 633.333L -2.3, 750F .2, 866.667S 0" },
    l: { tx: "450L 0, 566.667O 1.3, 633.333L 1.3, 750F -.15, 866.667S 0", ty: "450L 0, 566.667O 1.3, 633.333L 1.3, 750F -.15, 866.667S 0" },
  }), { tron: true }),
  ve: veXeVong(DUR, HINH, Q, { yen: YEN, to: TO }),
};
