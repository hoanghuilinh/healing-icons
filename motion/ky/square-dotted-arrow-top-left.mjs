import { spec, mang, mo } from "./_dung.mjs";
import { veTen } from "./arrow-diagonal-in.mjs";
import { yenDong } from "./chats.mjs";
import { nhe } from "./download-2.mjs";
import { khung } from "./file.mjs";
import { lopDang } from "./import.mjs";
import { dangNe } from "./merge.mjs";
import { roi } from "./square-caret-down.mjs";
import { doc } from "../ky-td/_td.mjs";
// ===== Dùng chung cho square-dotted-arrow-top-*: mũi tên cầm đuôi vung được, mười một hạt rời, tấm nhạt khuyết theo hai cánh =====
export const s = (n) => `${+n.toFixed(2) + 0}`;
const RAD = Math.PI / 180, quay = ([x, y], g) => [x * Math.cos(g * RAD) - y * Math.sin(g * RAD), x * Math.sin(g * RAD) + y * Math.cos(g * RAD)];
/** T: { chop, canh: [[x, y], [x, y]], duoi }; f(t) trả { x, y: chóp dời bao nhiêu; r: xoay quanh chóp (độ); dai: thân dài thêm; cup: hai cánh khép về thân (độ) }. Vẽ bằng `veTen`. */
export const tenVung = (dur, T, f) => {
  const { chop: [x, y], duoi: [p, q] } = T, l = Math.hypot(x - p, y - q), a = (x - p) / l, b = (y - q) / l, o = `${x} ${y}`, op = yenDong(dur), M = [1, 2, dur - 3, dur - 2];
  const canh = ([e, g]) => { const h = Math.sign((e - x) * -b + (g - y) * a); return khung(dur, o, "chop", (t) => ({ r: h * f(t).cup }), M); };
  return { chop: khung(dur, o, undefined, (t) => { const v = f(t); return { tx: v.x, ty: v.y, r: v.r }; }, M), canhA: canh(T.canh[0]), canhB: canh(T.canh[1]), cany: { o, op: op.yen }, can: { ...khung(dur, o, "chop", (t) => ({ d: (1 - (l + f(t).dai) / (l + 14)) / 1.01 }), M), op: op.dong } };
};
/** Chóp, và hai điểm trên đường cánh kéo dài: trúng mép trên của ô (trả x) và trúng mép bên (trả y). dung: cánh nào chĩa lên. */
export const khuyet = (T, v, dung, ben) => {
  const C = [T.chop[0] + v.x, T.chop[1] + v.y], [u, w] = [dung, 1 - dung].map((i) => { const [e, g] = T.canh[i], k = [e - T.chop[0], g - T.chop[1]], a = T.chop[0] - T.duoi[0], b = T.chop[1] - T.duoi[1]; return quay(k, v.r + Math.sign(k[0] * -b + k[1] * a) * v.cup); });
  return [...C, C[0] + (u[0] / u[1]) * (3.3333 - C[1]), C[1] + (w[1] / w[0]) * (ben - C[0])];
};
/** HAT: [[x, y]...]; hat: [{ tx, ty }...]; ten: f(t) của `tenVung`; nen: { f, nac, ve } là tấm nhạt Outline Duo đổi dáng. */
export const hatRoi = (dur, T, HAT, { ten, hat, nen }) => {
  const F = dangNe(dur, "o", nen.f, nen.nac), cac = (c) => HAT.map(([x, y], i) => mang(`h${i}`, `M${x} ${+(y - 1).toFixed(4)}a1 1 0 1 0 0 2a1 1 0 1 0 0-2Z`, c)).join("");
  return {
    spec: spec(dur, { ...F.bp, ...nhe(Object.fromEntries(HAT.map((p, i) => [`h${i}`, { o: p.join(" "), ...hat[i] }]))), ...nhe(tenVung(dur, T, ten)) }, { tron: true }),
    ve: { outline: cac(1) + veTen(T, 2), "outline-duo": mo(0.3, lopDang(F, nen.ve, "mang", 2)) + cac(1) + veTen(T, 1), fill: cac(1) + veTen(T, 2), "fill-duo": mo(0.4, cac(2)) + veTen(T, 1) },
  };
};
// ===== square-dotted-arrow-top-left: búa nện mặt bàn =====
const K = 11.6667, A = 3.6667, B = 7.8333, C = 12, D = 16.1667, E = 20.3333, T = { chop: [K, K], canh: [[K, A], [A, K]], duoi: [A, A] }, L = Math.hypot(K - A, K - A);
const HAT = [[A, D], [A, E], [B, E], [C, E], [D, E], [E, E], [E, D], [E, C], [E, B], [E, A], [D, A]];
const nenBua = ([x, y, a, b]) => `M${s(a)} 3.33H18C19.47 3.33 20.67 4.53 20.67 6V18C20.67 19.47 19.47 20.67 18 20.67H6C4.53 20.67 3.33 19.47 3.33 18V${s(b)}L${s(x)} ${s(y)}Z`;
/** goc: góc vung quanh đuôi (dương là bổ xuống); vuon: cán dài thêm; cham: lúc đầu búa chạm bàn; cao: mỗi hạt nẩy cao bao nhiêu (theo thứ tự HAT); lun: ba hạt ngay dưới búa bị dộng lún; tre: mỗi hạt rời bàn trễ mấy ms; bay: thời gian bay cho độ cao 1. */
export const bua = (dur, { goc, vuon, cup, cham, cao, lun, tre, bay = 172, ngang = 0.25, nac = 0.9 }) => {
  const [G, M, U] = [goc, vuon, cup].map((m) => doc("tx", m, dur)), ten = (t) => { const g = (45 + G(t)) * RAD, l = L + M(t); return { x: A + l * Math.cos(g) - K, y: A + l * Math.sin(g) - K, r: G(t), dai: M(t), cup: U(t) }; };
  const hat = HAT.map(([x], i) => {
    const H = cao[i], t0 = cham + tre[i], T1 = bay * Math.sqrt(H), T2 = T1 * 0.38, lu = lun[i] ?? 0, nua = (t, a, b, h) => (t > a && t < b ? 4 * h * ((t - a) / (b - a)) * (1 - (t - a) / (b - a)) : 0);
    const f = (t) => nua(t, t0, t0 + T1, H) + nua(t, t0 + T1, t0 + T1 + T2, H * 0.145) - (t > cham && t < t0 ? lu * Math.sin((Math.PI * (t - cham)) / (t0 - cham)) : 0), k = khung(dur, "0 0", undefined, (t) => ({ ty: -f(t), ...(x > 12 && ngang ? { tx: ngang * Math.max(0, f(t)) } : {}) }), [cham, t0, t0 + T1, t0 + T1 + T2].map((t) => +t.toFixed(1)));
    return { ty: k.ty, ...(k.tx ? { tx: k.tx } : {}) };
  });
  return hatRoi(dur, T, HAT, { ten, hat, nen: { f: (t) => khuyet(T, ten(t), 0, 3.3333), nac: [nac, nac, nac, nac], ve: nenBua } });
};
export default {
  y: "Búa nện mặt bàn: mũi tên cầm chắc đuôi giơ đầu búa lên, bổ xuống sát hàng hạt dưới đáy, mấy hạt ngay dưới búa bị dộng lún, các hạt còn lại nẩy bật khỏi chỗ, mỗi hạt văng một độ cao nên đáp xuống lệch nhau, rồi búa giật nẩy về",
  ...bua(880, {
    goc: `150S -9, 178L -9, ${roi(178, -9, 284, 16.5)}, 330L 16.5, 510S -3.5, 660S 1, 780S 0`, vuon: `150S -.6, 178L -.6, ${roi(178, -0.6, 284, 4.3)}, 330L 4.3, 500S -.5, 660S 0`, cup: `178L 0, 284S 17, 330L 17, 500S 0`,
    cham: 284, cao: [1.2, 1.5, 1.3, 1.3, 2.7, 3.2, 2.5, 3.1, 2.4, 2.45, 1.9], lun: { 2: 0.7, 3: 0.8 }, tre: [95, 75, 90, 80, 8, 16, 26, 20, 32, 30, 34],
  }),
};
