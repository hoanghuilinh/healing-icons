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
export const D = "M12.828 14.876 15.524 10.8933C15.9733 10.2293 15.4973 9.3333 14.696 9.3333H9.304C8.5027 9.3333 8.0267 10.2293 8.476 10.8933L11.172 14.876C11.568 15.4613 12.432 15.4613 12.828 14.876Z";
// ===== square-caret-down: giọt nước =====
export default {
  y: "Giọt nước: tam giác rịn lên gần trần, trĩu dài ra rồi đứt rơi, mũi đập đáy hộp bẹp bè sang hai bên, đáy võng xuống kéo cả hộp lún theo, rồi giọt nước thun lại sóng sánh trôi về giữa",
  ...hopCaret(880, D, {
    h: { ty: "350L 0, 430O 1.05, 470L 1.05, 640S -.45, 790G 0" },
    duoi: "352L 0, 425O 1.3, 465L 1.3, 610S -.3, 740S 0", phai: "365L 0, 450S .5, 600S 0", trai: "365L 0, 450S .5, 600S 0",
  }, {
    o: "12 15.315", ty: "150S -1.5, 250S -1, 360F 2.9, 405O 4.3, 465L 4.4, 660S -.5, 820G 0",
    sy: "150S 1.05, 250S 1.2, 335L 1.17, 425O .78, 465L .78, 575S 1.14, 690S .94, 800G 1", sx: "150S .96, 250S .87, 335L .89, 425O 1.22, 465L 1.22, 575S .9, 690S 1.05, 800G 1",
  }),
};
