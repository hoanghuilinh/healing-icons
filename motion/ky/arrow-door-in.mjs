import { spec, net, mang, mo, AN } from "./_dung.mjs";
import { khung } from "./file.mjs";
import { yenDong } from "./chats.mjs";
import { chia } from "./link-2-slash.mjs";
import { doc, tach } from "../ky-td/_td.mjs";
import { tenKeo, veTen } from "./arrow-diagonal-in.mjs";
// ===== Dùng chung: cánh cửa phối cảnh quay quanh bản lề dọc (arrow-door-in, arrow-door-in-2, dành cho cả arrow-door-out, -2, -3) =====
// Viền cánh gồm bốn cạnh đổi độ dài thật và các góc bo đổi góc quét, nên nét luôn dày 2 và góc luôn tròn; ruột (`rt` nửa trên, `rd` nửa dưới) nghiêng xiên quanh bản lề, mép giấu dưới viền.
// C: { x: bản lề, tren, duoi: hai đầu bản lề, rong: bề rộng cánh lúc khép kín (cos), sau: [mép trên, mép dưới] dời dọc bao nhiêu khi cánh vuông góc với tường (sin; mở ra sau thì +, -; mở về phía mắt kiểu nghiêng thì +, +),
//      nghi: x của mép tự do lúc nghỉ, bo: bán kính góc [bản lề trên, mép trên, mép dưới, bản lề dưới], 0 là nhọn; lui: ở góc nhọn, [cạnh ngang, cạnh bản lề] bắt đầu cách đỉnh bao xa cho đầu nét không lồi ra ngoài góc bo của khung }.
const RAD = Math.PI / 180, DAI = 30, QUET = 170, so = (n) => +n.toFixed(4);
const cung = (r) => "M12 12" + Array.from({ length: QUET / 10 }, (_, i) => { const u = (i + 1) * 10 * RAD; return `A${r} ${r} 0 0 1 ${so(12 + r * Math.sin(u))} ${so(12 + r * (1 - Math.cos(u)))}`; }).join("");
/** Bốn đỉnh nhọn của cánh khi mép tự do ở x: [bản lề trên, mép trên, mép dưới, bản lề dưới]. */
export const dinhCanh = (C, x) => { const c = Math.min(1, Math.abs(x - C.x) / C.rong), s = Math.sqrt(1 - c * c); return [[C.x, C.tren], [x, C.tren + C.sau[0] * s], [x, C.duoi + C.sau[1] * s], [C.x, C.duoi]]; };
/** Các bộ phận của cánh. mo_: dãy mốc x của mép tự do; dich: { tx, ty } dãy mốc dời cả cửa; pre: tiền tố tên bộ phận khi có hai cánh. */
export const canhCua = (dur, C, mo_, dich = {}, pre = "") => {
  const X = doc("tx", `0L ${C.nghi}, ${mo_}`, dur), D = ["tx", "ty"].map((k) => (dich[k] ? doc(k, dich[k], dur) : () => 0)), op = yenDong(dur), B = {};
  const hinh = (t) => {
    const e = D[0](t), f = D[1](t), P = dinhCanh(C, X(t)).map(([a, b]) => [a + e, b + f]), dt = (P[1][0] - P[0][0]) * (P[3][1] - P[0][1]), chieu = Math.sign(dt);
    const V = P.map(([a, b], i) => { const [c, d] = P[(i + 1) % 4], l = Math.hypot(c - a, d - b) || 1e-6; return [(c - a) / l, (d - b) / l, l]; });
    const G = P.map((p, i) => { const u = V[(i + 3) % 4], v = V[i], re = Math.acos(Math.max(-1, Math.min(1, u[0] * v[0] + u[1] * v[1]))), r = C.bo[i], tg = Math.tan(Math.min(re, QUET * RAD) / 2), k = r ? Math.min(1, (0.48 * Math.min(u[2], v[2])) / (r * tg)) : 0; return { p, u, re, k, tl: r * tg * k, xa: r ? 0 : 1 }; });
    return { P, V, G, chieu };
  };
  const lien = (p) => { let truoc = null; p.r = p.r.split(", ").map((m) => { const [t, v] = m.split(" "); let x = +v; if (truoc !== null) x -= 360 * Math.round((x - truoc) / 360); truoc = x; return `${t} ${x.toFixed(4)}`; }).join(", "); return p; };
  for (const i of [0, 1, 2, 3]) {
    B[`${pre}c${i}`] = { ...lien(khung(dur, "12 12", undefined, (t) => { const { P, V, G } = hinh(t), u = V[i], g = G[i], h = G[(i + 1) % 4], n = C.lui[i === 3 ? 1 : 0], m = g.tl + g.xa * n; return { tx: P[i][0] + u[0] * m - 12, ty: P[i][1] + u[1] * m - 12, r: Math.atan2(u[1], u[0]) / RAD, d: (1 - Math.max(0.01, u[2] - m - h.tl - h.xa * n) / (DAI + 12)) / 1.01 }; })), op: op.dong };
    if (C.bo[i]) B[`${pre}g${i}`] = { ...lien(khung(dur, "12 12", undefined, (t) => { const { G, chieu } = hinh(t), { p, u, re, k, tl } = G[i]; return { tx: p[0] - u[0] * tl - 12, ty: p[1] - u[1] * tl - 12, r: Math.atan2(u[1], u[0]) / RAD, sx: k, sy: k * chieu, d: (1 - Math.min(QUET, re / RAD) / QUET) / 1.01 }; })), op: op.dong };
  }
  const P0 = dinhCanh(C, C.nghi), W = C.nghi - C.x;
  const ruot = (i) => khung(dur, `${C.x} 12`, undefined, (t) => { const P = dinhCanh(C, X(t)), m = tach((P[1][0] - C.x) / W, (P[i][1] - P0[i][1]) / W, 0, 1); return { tx: D[0](t), ty: D[1](t), ...m }; });
  return { ...B, [`${pre}rt`]: ruot(1), [`${pre}rd`]: ruot(2), [`${pre}canh`]: { ...khungCua(dur, dich), op: op.yen } };
};
/** Khung cửa đứng cứng, cùng dời với cánh (lấy mẫu cùng lưới để không lệch cánh); rut: đầu hở rút lại (đơn vị), dai: độ dài nét. */
export const khungCua = (dur, dich = {}, rut, dai) => { const D = ["tx", "ty"].map((k) => (dich[k] ? doc(k, dich[k], dur) : () => 0)), R = rut && doc("tx", rut, dur); return khung(dur, "12 12", undefined, (t) => ({ tx: D[0](t), ty: D[1](t), ...(R ? { d: R(t) / dai / 1.01 } : {}) })); };
/** Viền cánh lúc động (yen: viền lúc nghỉ của icon). */
export const vienCanh = (C, yen, c = 1, pre = "") => net(`${pre}canh`, yen, c) + [0, 1, 2, 3].map((i) => net(`${pre}c${i}`, `M12 12h${DAI}v4v-8`, c, AN) + (C.bo[i] ? net(`${pre}g${i}`, cung(C.bo[i]), c, AN) : "")).join("");
/** Ruột cánh: hai nửa chồng nhau ở giữa, góc mép tự do vát cho khỏi lòi ra ngoài góc bo. */
export const ruotCanh = (C, c = 1, pre = "") => {
  const [A, B, E, F] = dinhCanh(C, C.nghi), h = Math.sign(B[0] - A[0]), [v, w] = [1, 2].map((i) => (C.bo[i] < 1 ? 1.8 : 1.1)), p = (a) => `M${a.map((q) => q.map(so).join(" ")).join("L")}Z`, gi = (A[1] + F[1]) / 2, gm = (B[1] + E[1]) / 2, n1 = (B[1] - A[1]) / (B[0] - A[0]), n2 = (E[1] - F[1]) / (E[0] - F[0]);
  return mang(`${pre}rt`, p([A, [B[0] - h * v, B[1] - h * v * n1], [B[0], B[1] + v], [B[0], gm + 1.5], [A[0], gi + 1.5]]), c) + mang(`${pre}rd`, p([F, [E[0] - h * w, E[1] - h * w * n2], [E[0], E[1] - w], [E[0], gm - 1.5], [A[0], gi - 1.5]]), c);
};
// ===== arrow-door-in: bản lề bên phải, cánh mở ra sau =====
export const CUA = { x: 21, tren: 3.36, duoi: 20.64, rong: 11.3333, sau: [3.748, -3.748], nghi: 15.6653, bo: [0, 1.3333, 1.3333, 0], lui: [0.33, 1] };
export const TEN = { chop: [9, 12], canh: [[5.3333, 8.3333], [5.3333, 15.6667]], duoi: [1, 12] };
const K1 = chia("M21 12V4.3333C21 3.5973 20.4027 3 19.6667 3H11C10.264 3 9.6667 3.5973 9.6667 4.3333V7.0104"), K2 = chia("M21 12V19.6667C21 20.4027 20.4027 21 19.6667 21H11C10.264 21 9.6667 20.4027 9.6667 19.6667V16.9896"), DK = 23.2;
/** Cả cửa: canh: mốc x của mép cánh; rut: hai đầu khung hở rút lại (đơn vị); dich: dời cả cửa. */
export const cua = (dur, { canh, rut, dich }) => ({ ...canhCua(dur, CUA, canh, dich), k1: khungCua(dur, dich, rut, DK), k2: khungCua(dur, dich, rut, DK), nen: khungCua(dur, dich) });
const DUR = 960;
export default {
  y: "Mũi tên rụt lại, cánh cửa hé khép như nín thở rồi bung mở toang quanh bản lề, mũi tên khép cánh lách qua khung vào hẳn bên trong, cánh cửa đuổi khép lại đẩy mũi tên ra, chao nhẹ rồi yên",
  spec: spec(DUR, {
    ...tenKeo(DUR, TEN, { mui: "160S -1.2, 210L -1.2, 390F 5, 430O 5.5, 510L 5.5, 680G -.6, 820G 0", duoi: "1L .13, 40L .12, 250L .12, 415F 4, 460O 4.6, 520L 4.6, 700G .12, 959L .12, 960L 0", cup: "200L 0, 300S 15, 560L 15, 680S 0" }),
    ...cua(DUR, { canh: "160S 13.3, 215L 13.3, 340O 17.5, 520L 17.5, 700G 14, 850G 15.6653", rut: "215L 0, 285S .7, 570L .7, 690S 0" }),
  }, { tron: true }),
  ve: (() => {
    const Y = "M20.724 3.5307 16.296 6.276C15.904 6.5187 15.6653 6.948 15.6653 7.4093V16.592C15.6653 17.0533 15.904 17.4813 16.296 17.7253L20.7253 20.472", kh = net("k1", K1) + net("k2", K2), vien = vienCanh(CUA, Y), ruot = (c) => ruotCanh(CUA, c);
    return {
      outline: kh + vien + veTen(TEN, 2),
      "outline-duo": mo(0.3, ruot(2)) + vien + kh + veTen(TEN, 1),
      fill: ruot(1) + vien + kh + veTen(TEN, 2),
      "fill-duo": mang("nen", "M19.6667 22H11C9.7136 22 8.6667 20.9531 8.6667 19.6667V4.3333C8.6667 3.0469 9.7136 2 11 2H19.6667C20.9531 2 22 3.0469 22 4.3333V19.6667C22 20.9531 20.9531 22 19.6667 22Z", 2, 'opacity="0.4"')
        + mang("nen", "M20.7997 2.3067C21.5119 2.7064 22 3.4603 22 4.3333V19.6667C22 20.5404 21.5115 21.2943 20.7987 21.694L20 21.1987V2.8025Z") + ruot(1)
        + vien.replace(net("canh", Y), mang("canh", "M14.6653 7.4095V16.5917C14.6653 17.4036 15.0768 18.1445 15.7681 18.5748L20.7987 21.694V2.3067L15.7681 5.4259C15.078 5.8543 14.6653 6.5956 14.6653 7.4095Z")) + veTen(TEN, 1),
    };
  })(),
};
