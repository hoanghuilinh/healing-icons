import { spec, net, AN } from "./_dung.mjs";
import { khung } from "./file.mjs";
import { DU, daiDu, mauDuong, yenDong } from "./chats.mjs";
import { chia } from "./link-2-slash.mjs";
import { MUI, butDi, doc, veButMuc } from "./pen-writing.mjs";
const so = (p) => p.map((v) => +v.toFixed(4)).join(" ");
/** Đổi đường vẽ (M, L, H, V, C viết hoa) thành danh sách khúc cong [4 điểm]; dao: đi ngược lại; ve: viết ra lại. */
export const khuc = (d) => { let p = [0, 0]; const K = []; for (const [, c, n] of d.matchAll(/([MLHVC])([^MLHVC]*)/g)) { const v = n.match(/-?[\d.]+/g).map(Number); if (c === "M") p = v; else if (c === "C") for (let i = 0; i < v.length; i += 6) { K.push([p, v.slice(i, i + 2), v.slice(i + 2, i + 4), v.slice(i + 4, i + 6)]); p = v.slice(i + 4, i + 6); } else { const q = c === "H" ? [v[0], p[1]] : c === "V" ? [p[0], v[0]] : v; K.push([p, p.map((a, i) => a + (q[i] - a) / 3), p.map((a, i) => a + ((q[i] - a) * 2) / 3), q]); p = q; } } return K; };
export const dao = (K) => K.map((k) => [...k].reverse()).reverse();
export const veKhuc = (K) => `M${so(K[0][0])}` + K.map((k) => `C${so(k[1])} ${so(k[2])} ${so(k[3])}`).join("");
/** Nét mực trên một đường: tai(s) là điểm cách đầu đường s đơn vị; d(s) là giá trị track để nét dài đúng s (vẽ đường + DU). */
export const duongMuc = (d) => { const P = mauDuong(d), D = [0]; for (let i = 1; i < P.length; i++) D.push(D[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); const L = D.at(-1), T = L + daiDu(P.at(-1)); return { L, d: (s) => (1 - Math.min(L, Math.max(0, s)) / T) / 1.01, tai: (s) => { const q = Math.min(L, Math.max(0, s)), i = Math.max(1, D.findIndex((x) => x >= q)), k = (q - D[i - 1]) / (D[i] - D[i - 1]); return [0, 1].map((j) => P[i - 1][j] + (P[i][j] - P[i - 1][j]) * k); } }; };
// Nét gợn gốc, đi từ trái sang phải; phần nối thêm bên trái là cùng một sóng, càng về đầu càng cao tay.
const GOC = "M13.3333 19.5733C14.3453 18.5613 15.988 18.5613 17 19.5733C18.012 20.5853 19.6547 20.5853 20.6667 19.5733", BUOC = 7.3333;
const noi = (x0, cao) => { const y = (x) => { const u = (13.3333 - x) / (13.3333 - x0); return 19.5733 + (1.167 + (cao - 1.167) * u * u * (3 - 2 * u)) * Math.sin((2 * Math.PI * (13.3333 - x)) / BUOC); }, N = Math.ceil((13.3333 - x0) / 0.62), h = (13.3333 - x0) / N, f = (x) => (y(x + 1e-4) - y(x - 1e-4)) / 2e-4; return Array.from({ length: N }, (_, i) => { const a = x0 + i * h, b = a + h; return [[a, y(a)], [a + h / 3, y(a) + (f(a) * h) / 3], [b - h / 3, y(b) - (f(b) * h) / 3], [b, y(b)]]; }); };
/** Ký một nét gợn dài. x0, cao: chỗ đặt bút và chiều cao sóng ở đầu; ky: [bắt đầu, xong]; xoa: nét cũ chạy trốn về bên phải; rut: phần thừa bên trái thu lại; x, y, r: bút lúc chưa ký và sau khi ký (dãy mốc quanh chỗ nghỉ); lac: độ lắc đuôi bút theo sóng. */
export const kySong = (dur, { x0, cao, ky: [k0, k1], xoa: [o0, o1], rut: [r0, r1], x, y, r, lac, lui = 0.5, bien }) => {
  const K = [...noi(x0, cao), ...khuc(chia(GOC))], W = duongMuc(veKhuc(K)), N = duongMuc(veKhuc(dao(K))), goc = duongMuc(GOC).L, op = yenDong(dur);
  const X = doc(dur, x, MUI[0]), V = doc(dur, y, MUI[1]), R = doc(dur, r), em = (t, a, b) => { const u = Math.min(1, Math.max(0, (t - a) / (b - a))); return u * u * (3 - 2 * u); };
  const di = (t) => { const u = Math.min(1, Math.max(0, (t - k0) / (k1 - k0))); return W.L * (0.7 * u + 0.3 * u * u * (3 - 2 * u)); }, ngoi = (t) => W.tai(di(t));
  const A = W.tai(0), B = W.tai(W.L), x1 = (t) => (t <= k0 ? X(t) : t < k1 ? ngoi(t)[0] : X(t)), y1 = (t) => (t <= k0 ? V(t) : t < k1 ? ngoi(t)[1] : V(t));
  // Đuôi bút vung ngược chiều với ngòi: ngòi lên thì đuôi ngả sang phải.
  const song = (t) => (t <= k0 || t >= k1 ? 0 : Math.cos((2 * Math.PI * (13.3333 - ngoi(t)[0])) / BUOC) * lac * Math.min(1, (t - k0) / 70, (k1 - t) / 60));
  return {
    ...butDi(dur, { x: x1, y: y1, r: (t) => R(t) + song(t) }, bien), yen: { o: "12 12", op: op.yen },
    viet: { ...khung(dur, "12 12", undefined, (t) => ({ d: W.d(di(t) - lui) })), op: `0L 0, ${k0 + 8}L 0, ${k0 + 9}L 1, ${k1 + 8}L 1, ${k1 + 9}L 0` },
    cu: { ...khung(dur, "12 12", undefined, (t) => ({ d: N.d(t < o1 + 18 ? goc * (1 - Math.min(1, Math.max(0, (t - o0) / (o1 - o0))) ** 3) : t < k1 + 8 ? N.L : N.L + (goc - N.L) * em(t, r0, r1)) })), op: `0L 0, 1L 1, ${o1 - 1}L 1, ${o1}L 0, ${k1 + 8}L 0, ${k1 + 9}L 1, ${dur - 3}L 1, ${dur - 2}L 0` },
    dau: A, cuoi: B,
  };
};
export const veSong = (x0, cao) => { const K = [...noi(x0, cao), ...khuc(chia(GOC))]; return veButMuc((c) => net("yen", GOC, c) + net("cu", veKhuc(dao(K)) + DU, c, AN) + net("viet", veKhuc(K) + DU, c, AN)); };
export const kySpec = (dur, o) => { const { dau, cuoi, ...bp } = kySong(dur, o); return spec(dur, bp, { tron: true }); };
const DUR = 1000, X0 = 4.4, CAO = 1.7;
// Ngòi lúc đặt bút (4.4, 21.24) và lúc ký xong (20.67, 19.57), tính từ chỗ nghỉ.
export default {
  y: "Bút ký một chữ lượn dài từ trái sang phải, đuôi bút vẫy qua lại theo từng nhịp sóng, nét cũ chạy trốn trước ngòi, ký xong bút hất lên bay về và phần đầu chữ ký cuộn lại",
  spec: kySpec(DUR, {
    x0: X0, cao: CAO, ky: [135, 560], xoa: [60, 330], rut: [565, 700], lac: 11,
    x: "75S -.5, 135S .7333, 559L .7333, 560L 17, 640O 16.6, 835G -.4, 950G 0", y: "75S -1.3, 135S .9, 559L .9, 560L -.76, 645O -2.9, 705L -2.9, 845S .3, 950G 0", r: "135S -20, 350S -42, 560S -57, 640G -52, 835G 4, 950G 0",
  }),
  ve: veSong(X0, CAO),
};
