import { spec, mang, mo } from "./_dung.mjs";
import { tenKeo, veTen } from "./arrow-diagonal-in.mjs";
import { nhe } from "./download-2.mjs";
import { roi } from "./square-caret-down.mjs";
import { lopDang } from "./import.mjs";
import { dangNe } from "./merge.mjs";
import { doc } from "../ky-td/_td.mjs";
// ===== Dùng chung cho square-dotted-arrow-*: mũi tên và mười một hạt rời quanh ô =====
const s = (n) => `${+n.toFixed(2) + 0}`;
const hat = (i, [x, y], c) => mang(`h${i}`, `M${x} ${+(y - 1).toFixed(4)}a1 1 0 1 0 0 2a1 1 0 1 0 0-2Z`, c);
/** T: mũi tên như tenKeo; HAT: [[x, y]...]; ten: mốc mũi tên; hat: mỗi hạt { tx, ty }; nen: { f: (t) => số của dáng, nac, ve: dáng thành đường } là tấm nhạt Outline Duo khuyết theo mũi tên, hoặc một đường nếu tấm đứng yên. */
export const oHat = (dur, T, HAT, { ten, hat: di, nen }) => {
  const F = typeof nen === "string" ? null : dangNe(dur, "o", nen.f, nen.nac), cac = (c) => HAT.map((p, i) => hat(i, p, c)).join(""), M = nhe(tenKeo(dur, T, ten));
  // Cánh và thân đi theo `chop`, chỉ giữ phần cụp và dài ngắn: nhẹ hơn hẳn. Vì vậy `ten` không có `nghieng`.
  for (const k of ["canhA", "canhB", "can"]) { const { tx: _, ty: __, ...m } = M[k]; M[k] = { ...m, up: "chop" }; }
  return {
    spec: spec(dur, { ...F?.bp, ...Object.fromEntries(HAT.map((p, i) => [`h${i}`, { o: p.join(" "), ...di[i] }])), ...M }, { tron: true }),
    ve: { outline: cac(1) + veTen(T, 2), "outline-duo": mo(0.3, F ? lopDang(F, nen.ve, "mang", 2) : mang("o", nen, 2)) + cac(1) + veTen(T, 1), fill: cac(1) + veTen(T, 2), "fill-duo": mo(0.4, cac(2)) + veTen(T, 1) },
  };
};
/** Đường mềm đi qua mọi điểm P, tiếp tuyến liền, nối tiếp từ P[0]; goc: thứ tự các điểm là góc bo (đường lượn qua trước góc, bo tới `bo` mỗi cạnh). */
export const mem = (P, goc, bo = 2.6667) => {
  const G = new Set(goc), n = P.length, x1 = (v) => `${+v.toFixed(1) + 0}`.replace(/^(-?)0\./, "$1."), xa = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]), huong = (a, b) => { const l = xa(a, b) || 1; return [(b[0] - a[0]) / l, (b[1] - a[1]) / l]; };
  const Q = P.flatMap((p, i) => { if (!G.has(i)) return [{ p, h: huong(P[Math.max(0, i - 1)], P[Math.min(n - 1, i + 1)]) }]; return [P[i - 1], P[i + 1]].map((q, j) => { const l = Math.min(bo, 0.6 * xa(p, q)), u = huong(p, q); return { p: [p[0] + u[0] * l, p[1] + u[1] * l], h: j ? u : [-u[0], -u[1]], ra: j ? 0 : 1, l }; }); });
  let [x, y] = P[0].map((v) => +v.toFixed(2)), d = "", cu = null;
  for (let i = 0; i < Q.length - 1; i++) {
    const a = Q[i], b = Q[i + 1], l = xa(a.p, b.p) / 3, [e, f] = a.ra ? [a.l * 0.55, b.l * 0.55] : [l, l];
    const v = [[a.p[0] + a.h[0] * e, a.p[1] + a.h[1] * e], [b.p[0] - b.h[0] * f, b.p[1] - b.h[1] * f], b.p].map(([p, q]) => [p - x, q - y]), noi = cu && xa(cu, v[0]) < 0.2; // điểm điều khiển đầu gần đối xứng với khúc trước thì viết tắt bằng `s`
    d += `${noi ? "s" : "c"}${v.slice(noi ? 1 : 0).map((p) => p.map(x1).join(" ")).join(" ").replace(/ -/g, "-")}`;
    const [X, Y] = v[2].map((p) => +x1(p)); cu = [X - +x1(v[1][0]), Y - +x1(v[1][1])]; x += X; y += Y;
  }
  return d;
};
// ===== square-dotted-arrow-bottom-left: pít tông =====
const T = { chop: [11.6667, 12.3333], canh: [[3.6667, 12.3333], [11.6667, 20.3333]], duoi: [3.6667, 20.3333] }, A = 3.6667, B = 7.8333, C = 12, D = 16.1667, E = 20.3333;
const HAT = [[C, A], [E, C], [E, A], [D, A], [B, A], [A, A], [E, E], [D, E], [E, D], [E, B], [A, B]];
/** Đẩy mạnh bao nhiêu phần: hai hàng đối diện võng nhất ở giữa, hạt ở gần đuôi tên hầu như đứng yên. */
const PHAN = [1, 1, 0.85, 1.08, 0.62, 0.22, 0.22, 0, 0.62, 1.08, 0];
/** Hướng dạt của từng hạt khi đẩy mạnh 1 đơn vị. */
const HUONG = HAT.map(([x, y], i) => { const a = x - 11, b = y - 13, l = Math.hypot(a, b); return [(a / l) * PHAN[i], (b / l) * PHAN[i]]; });
/** Ô nhạt: k là đầu tên đi tới mỗi trục, p là hạt bị đẩy bao nhiêu. */
const nenO = ([k, p]) => {
  const x = 11.6667 + k, y = 12.3333 - k, o = (q, i) => [q[0] + p * HUONG[i][0], q[1] + p * HUONG[i][1]], M = 3.3333, N = 20.6667;
  if (!k && !p) return "M20.6667 6C20.6667 4.5272 19.4728 3.3333 18 3.3333L6 3.3333C4.5272 3.3333 3.3333 4.5272 3.3333 6L3.3333 12.3333 11.6667 12.3333 11.6667 20.6667 18 20.6667C19.4728 20.6667 20.6667 19.4728 20.6667 18L20.6667 6Z";
  return `M${s(x)} ${N}V${s(y)}H${M}${mem([[M, y], o([M, M], 5), o([B, M], 4), o([C, M], 0), o([D, M], 3), o([N, M], 2), o([N, B], 9), o([N, C], 1), o([N, D], 8), o([N, N], 6), [x, N]], [1, 5, 9])}Z`;
};
/** mui: mốc mũi tên; day, hut: hạt dạt ra, bị hút vào xa nhất; moc: [lúc hạt gần nhất rời chỗ, dạt xa nhất, hết giữ, hút sâu nhất, về]; tre: hạt xa trễ thêm (ms mỗi đơn vị). */
export const pitTong = (dur, ten, { day, hut, moc: [t0, t1, t2, t3, t4], tre = 4, nac = [0.55, 0.35] }) => {
  const mui = doc("tx", ten.mui, dur), nho = (h) => doc("tx", h, dur);
  const cho = HAT.map(([x, y], i) => { const l = Math.hypot(x - 11, y - 13), e = Math.round((l - 9) * tre), m = (u) => `${t0 + e}L 0, ${t1 + e}O ${s(u * day)}, ${t2 + e}L ${s(u * day)}, ${t3 + e}S ${s(-u * hut)}, ${t4 + e}S 0`; return PHAN[i] ? { tx: m(HUONG[i][0]), ty: m(HUONG[i][1]) } : {}; });
  const day_ = nho(cho[0].ty);
  return oHat(dur, T, HAT, { ten, hat: cho, nen: { f: (t) => [mui(t) * Math.SQRT1_2, day_(t) / HUONG[0][1]], nac, ve: nenO } });
};
export default {
  y: "Pít tông: mũi tên rút về góc lấy hơi rồi thọc thẳng vào giữa ô, dồn hơi làm hai hàng hạt đối diện phồng võng ra như màng trống, mũi rút phắt lại thì hạt bị hút lõm vào đuổi theo, rồi xếp về hàng",
  ...pitTong(880, { mui: `165S -1.6, 200L -1.6, ${roi(200, -1.6, 312, 4.2)}, 360O 5.2, 405L 5.2, 560S -1, 740G 0`, duoi: "165S -1.3, 210L -1.3, 360S 1.2, 405L 1.2, 580S -.5, 750G 0", cup: "200L 0, 310S 7, 380O -3, 560S 0" }, { day: 2.45, hut: 1.1, moc: [268, 365, 420, 585, 760] }),
};
