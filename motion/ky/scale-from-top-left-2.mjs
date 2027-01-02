import { spec, mo } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { dangNe } from "./merge.mjs";
import { gon, lopGon } from "./rect-layout-grid-3.mjs";
// Ô là tấm chuông treo bằng góc trên trái. Dáng ô [ngang, dọc] nới thêm; dáng khung [đầu trên rụt, đầu trái rụt].
const A = 3.6667, K = 0.5523;
const chuong = ([x, y], no = 0, c0 = 8) => {
  const g = gon, a = A - no, b = A + c0 + x + no, d = A + c0 + y + no, r = 2.6667 + no, R = r + 0.25 * Math.max(0, Math.min(x, y)), q = r * (1 - K), Q = R * (1 - K);
  return `M${g(b - R)} ${g(a)}H${g(a + r)}C${g(a + q)} ${g(a)} ${g(a)} ${g(a + q)} ${g(a)} ${g(a + r)}V${g(d - R)}C${g(a)} ${g(d - Q)} ${g(a + Q)} ${g(d)} ${g(a + R)} ${g(d)}H${g(b - R)}C${g(b - Q)} ${g(d)} ${g(b)} ${g(d - Q)} ${g(b)} ${g(d - R)}V${g(a + R)}C${g(b)} ${g(a + Q)} ${g(b - Q)} ${g(a)} ${g(b - R)} ${g(a)}Z`;
};
const khung = ([a, b]) => `M3.6667 ${gon(14.3333 + b)}V17.6667C3.6667 19.14 4.86 20.3333 6.3333 20.3333H17.6667C19.14 20.3333 20.3333 19.14 20.3333 17.6667V6.3333C20.3333 4.86 19.14 3.6667 17.6667 3.6667H${gon(14.3333 + a)}`;
const NEN = "M17.6668 2.6667H6.3335C4.3084 2.6667 2.6668 4.3083 2.6668 6.3333V17.6667C2.6668 19.6917 4.3084 21.3333 6.3335 21.3333H17.6668C19.6919 21.3333 21.3335 19.6917 21.3335 17.6667V6.3333C21.3335 4.3083 19.6919 2.6667 17.6668 2.6667Z";
/** Khe (giữa hai đường nét) từ đầu khung (trên: tren true, trái: false) đã rụt x tới ô đang nghiêng r độ. */
export const kheDau = (w, h, r, tx, ty, tren, x) => { const q = (-r * Math.PI) / 180, u = (tren ? 14.3333 + x - A : 0) + tx, v = (tren ? 0 : 14.3333 + x - A) + ty, c = [u * Math.cos(q) - v * Math.sin(q), u * Math.sin(q) + v * Math.cos(q)], R = 2.6667 + 0.25 * Math.max(0, Math.min(w, h)), W = (8 + w) / 2, H = (8 + h) / 2, dx = Math.abs(c[0] - W) - W + R, dy = Math.abs(c[1] - H) - H + R; return Math.hypot(Math.max(dx, 0), Math.max(dy, 0)) + Math.min(0, Math.max(dx, dy)) - R; };
export const danhChuong = (dur, { ngang, doc: cao, lac, rutTren, rutTrai, khung: K0, nac = 0.35 }) => {
  const [w, h, a0, b0, r, tx, ty] = [ngang, cao, rutTren, rutTrai, lac, K0.tx, K0.ty].map((m) => doc("tx", m, dur)), can = (t, tren, co) => { let x = co; while (x < 3.3 && kheDau(w(t), h(t), r(t), tx(t), ty(t), tren, x) < 2.68) x += 0.05; return Math.max(co, Math.min(3.3, x)); }, a = (t) => (w(t) > 0.1 ? can(t, true, a0(t)) : a0(t)), b = (t) => (h(t) > 0.1 ? can(t, false, b0(t)) : b0(t)), P = dangNe(dur, "o", (t) => [w(t), h(t)], [nac, nac], { o: "3.6667 3.6667", up: "lac", tranh: [lac] }), B = dangNe(dur, "k", (t) => [a(t), b(t)], [0.3, 0.3], { o: "12 12", up: "khung", tranh: Object.values(K0) });
  const k = lopGon(B, khung, "net"), o = (c) => lopGon(P, (v) => chuong(v), "net", c);
  return { spec: spec(dur, { lac: { o: "3.6667 3.6667", r: lac }, khung: { o: "12 12", ...K0 }, ...P.bp, ...B.bp }, { tron: true }), ve: {
    outline: k + o(2), "outline-duo": mo(0.3, lopGon(P, (v) => chuong(v), "mang", 2)) + k + o(1), fill: k + lopGon(P, (v) => chuong(v, 1), "mang", 2),
    "fill-duo": mo(0.4, `<path data-color="color-2" data-part="khung" style="fill:var(--hi-c2,currentColor)" d="${NEN}"/>`) + lopGon(P, (v) => chuong(v, 1, 7.3333), "mang"),
  } };
};
export default {
  y: "Chuông treo: ô móc ở góc trên trái co lên lấy đà, rồi phình nặng xuống phía dưới phải, văng lên đập đầu khung bên trên làm khung giật sang phải, văng ngược lại đập đầu khung bên trái làm khung giật xuống, rồi thu về góc, đu thêm một nhịp nhỏ rồi yên",
  ...danhChuong(950, {
    ngang: "140S -1.2, 170L -1.2, 330G 3.6, 560L 3.6, 720S -.4, 850S 0", doc: "140S -1.2, 170L -1.2, 330G 3.6, 560L 3.6, 720S -.4, 850S 0",
    lac: "140S 4, 170L 4, 330S -12, 360L -12, 520S 11, 550L 11, 720S -4, 860S 0",
    rutTren: "200L 0, 320S 3.3, 560L 3.3, 740S -.3, 860S 0", rutTrai: "200L 0, 320S 3.3, 560L 3.3, 740S -.3, 860S 0",
    khung: { tx: "238L 0, 335S 2.1, 375L 2.1, 480S .7, 560L .7, 730S -.3, 860S 0", ty: "238L 0, 330S .7, 464L .7, 540S 2.1, 590L 2.1, 760S -.3, 870S 0" },
  }),
};
