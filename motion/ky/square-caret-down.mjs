import { spec, mang, mo, khoet, den } from "./_dung.mjs";
import { lopDang } from "./import.mjs";
import { dangNe } from "./merge.mjs";
import { doc } from "../ky-td/_td.mjs";
// ===== Dùng chung cho square-caret-*, square-chevron-*: hộp kính vách mềm, trong có một vật =====
// Hộp dời, nghiêng cả khối (`h`, là `root` của spec); vật đi theo hộp nên toạ độ vật luôn tính theo hộp. Mỗi dáng hộp là một đường liền, thay nhau theo khung hình (`dangNe`).
// Dáng q = [t, p, d, r, w, c]: bốn vách trên, phải, dưới, trái phồng ra (âm là lõm vào); w, c: mỗi bên rộng thêm, cao thêm. Góc bo to dần theo độ phồng nên bản Fill không thành đa giác.
const s = (n) => `${+n.toFixed(2) + 0}`.replace(/^(-?)0\./, "$1."), RAD = Math.PI / 180, NUA = 8.3333, BO = 2.6667;
const P = ([x, y], r, a) => [x + r * Math.cos(a * RAD), y + r * Math.sin(a * RAD)];
/** Bốn cạnh [đầu, cuối, góc nửa cung] theo chiều kim đồng hồ từ cạnh trên: vách phồng là một cung tròn nối liền hướng với hai góc bo. no: nở ra (bản tô 1). */
const canhHop = ([t, p, d, r, w, c], no) => {
  const V = [t, p, d, r], W = NUA + w, H = NUA + c, bo = [3, 0, 1, 2].map((i) => BO + 0.45 * (Math.max(0, V[i]) + Math.max(0, V[(i + 1) % 4]))), goc = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b], i) => [12 + a * (W - bo[i]), 12 + b * (H - bo[i])]);
  const E = V.map((v, i) => { const j = (i + 1) % 4, [A, B] = [goc[i], goc[j]], n = Math.atan2(B[1] - A[1], B[0] - A[0]) / RAD - 90, g = (2 * Math.atan((2 * v) / Math.hypot(B[0] - A[0], B[1] - A[1]))) / RAD; return [P(A, bo[i] + no, n - g), P(B, bo[j] + no, n + g), g]; });
  return { E, bo: bo.map((x) => x + no) };
};
export const duongHop = (no) => (q) => {
  const { E, bo } = canhHop(q, no); let [x, y] = E[0][0].map((v) => +v.toFixed(2)), d = `M${s(x)} ${s(y)}`;
  const toi = ([u, v]) => { const o = [s(u - x), s(v - y)]; [x, y] = [x + +o[0], y + +o[1]]; return o.join(" ").replace(/ -/g, "-"); };
  E.forEach(([a, b, g], i) => { const k = s(Math.hypot(b[0] - a[0], b[1] - a[1]) / (2 * Math.sin(Math.abs(g) * RAD))); d += Math.abs(g) < 0.2 ? `l${toi(b)}` : `a${k} ${k} 0 0 ${g > 0 ? 1 : 0} ${toi(b)}`; const R = s(bo[(i + 1) % 4]); d += `a${R} ${R} 0 0 1 ${toi(E[(i + 1) % 4][0])}`; });
  return `${d}Z`;
};
const VACH = ["tren", "phai", "duoi", "trai", "rong", "cao"];
/** hop: mốc của { tren, phai, duoi, trai, rong, cao } (mặc định 0) và h: { o, tx, ty, r }; vat: các bộ phận của vật. nac: nấc làm tròn của dáng hộp. */
export const nhipHop = (dur, { h, ...vach }, vat, nac = 0.12) => {
  const f = VACH.map((k) => (vach[k] ? doc("tx", vach[k], dur) : () => 0)), A = { o: "12 12", ...h };
  const F = dangNe(dur, "o", (t) => f.map((g) => g(t)), VACH.map(() => nac), { tranh: ["tx", "ty", "r"].flatMap((k) => A[k] ?? []) });
  return { hinh: F, spec: spec(dur, { root: A, ...F.bp, ...vat }, { tron: true }) };
};
/** Bốn style. F: `hinh` của nhipHop; ve(màu): vật ở màu 1, 2; lo: vật màu đen để khoét ở Fill. */
export const veHop = (F, ve, lo) => ({
  outline: lopDang(F, duongHop(0), "net", 1) + ve(2),
  "outline-duo": mo(0.3, lopDang(F, duongHop(0), "mang", 2)) + lopDang(F, duongHop(0), "net", 1) + ve(1),
  fill: khoet(lo, lopDang(F, duongHop(1), "mang", 1)),
  "fill-duo": mo(0.4, lopDang(F, duongHop(1), "mang", 2)) + ve(1),
});
/** Hộp có tam giác `t` (path gốc d). */
export const hopCaret = (dur, d, hop, t, nac) => { const K = nhipHop(dur, hop, { t }, nac); return { spec: K.spec, ve: veHop(K.hinh, (c) => mang("t", d, c), den("t", d)) }; };
/** Rơi nhanh dần đều từ giá trị a (lúc t0) tới b (lúc t1): không giật bước ở khung cuối như đường F. */
export const roi = (t0, a, t1, b, n = 6) => Array.from({ length: n }, (_, i) => `${+(t0 + ((t1 - t0) * (i + 1)) / n).toFixed(1)}L ${+(a + (b - a) * ((i + 1) / n) ** 2).toFixed(3)}`).join(", ");
export const D = "M12.828 14.876 15.524 10.8933C15.9733 10.2293 15.4973 9.3333 14.696 9.3333H9.304C8.5027 9.3333 8.0267 10.2293 8.476 10.8933L11.172 14.876C11.568 15.4613 12.432 15.4613 12.828 14.876Z";
// ===== square-caret-down: giọt nước =====
export default {
  y: "Giọt nước: tam giác rịn lên một chút rồi trĩu dài ra, đứt rơi nhanh dần, mũi đập đáy hộp bẹp bè, đáy võng xuống kéo cả hộp lún theo, rồi giọt nước thun lại sóng sánh trôi về giữa",
  ...hopCaret(840, D, {
    h: { ty: "322L 0, 405S 1.05, 435L 1.05, 600S -.45, 750G 0" }, duoi: "322L 0, 385O 1.3, 430L 1.3, 570S -.3, 700S 0",
  }, {
    o: "12 15.315", ty: `120S -.8, 205S -.4, ${roi(205, -0.4, 325, 3)}, 385O 4.35, 430L 4.35, 620S -.5, 780G 0`,
    sy: "120S 1.05, 205S 1.2, 305L 1.15, 390O .78, 430L .78, 540S 1.14, 655S .94, 765G 1", sx: "120S .96, 205S .87, 305L .9, 390O 1.22, 430L 1.22, 540S .9, 655S 1.05, 765G 1",
  }),
};
