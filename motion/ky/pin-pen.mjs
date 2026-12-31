import { spec, track, net, mang, den, AN } from "./_dung.mjs";
import { veGhim } from "./pin-clock.mjs";
import { chia, dodai } from "./link-2-slash.mjs";
import { khung, tai } from "./file.mjs";
const BUT = "M17.0612 21.6056L21.2761 17.3907C21.7968 16.87 21.7968 16.0257 21.2761 15.5051L20.4951 14.724C19.9744 14.2033 19.1301 14.2033 18.6095 14.724L14.3945 18.9389L13.3335 22.6668L17.0612 21.6056Z";
const BUTT = "M21.8076 14.6293L21.3604 14.1821C20.4801 13.3 18.9431 13.3006 18.0603 14.1815L13.8453 18.3963C13.7379 18.5037 13.6565 18.6339 13.6071 18.7771L12.3792 22.3383C12.2541 22.7003 12.3467 23.1013 12.6175 23.3715C12.8083 23.5623 13.0635 23.6644 13.3245 23.6644C13.4339 23.6644 13.544 23.6468 13.6507 23.6097L17.2119 22.3819C17.3551 22.3324 17.4853 22.2511 17.5927 22.1436L21.8075 17.9288C22.2483 17.488 22.4911 16.9021 22.4911 16.2791C22.4911 15.6553 22.2484 15.0695 21.8076 14.6293Z";
// Bản nhạt khuyết dọc theo bút: phần khuyết gắn với bút, bút đi thì lớp nhạt lành lại.
const KHUYET = "M19 11.3246C18.2404 11.4328 17.4424 11.7957 16.8151 12.3073L16.668 12.4401L12.276 16.8151C11.9616 17.1296 11.7684 17.4681 11.6484 17.7409L11.5495 17.9896L11.5091 18.1172L10.6068 21.2839L10.5 23H14L22 15V11.3246Z";
export const TRAI = "C6.5817 2.3333 3 5.9173 3 10.3333";
const PHAI = "M11 2.3333C15.4183 2.3333 19 5.9173 19 10.3333C19 16.3333 13.1111 21 11 21.6667", CHAN = "M3 10.3333C3 16.3333 8.8889 21 11 21.6667C13.1111 21 19 16.3333 19 10.3333";
const YEN = (dur) => `0L 1, 1L 0, ${dur - 3}L 0, ${dur - 2}L 1`, DONG = (dur) => `0L 0, 1L 1, ${dur - 3}L 1, ${dur - 2}L 0`;
/** Hai nét ghim ở hai bản Outline, phai (từ đỉnh vòng bên phải) và chan (từ vai trái tới mũi). Lúc nghỉ là nét gốc; lúc động là nét dài hết đường viền, đầu nét do lienNet đặt. */
export const haiNet = (phai, chan, ten = "chan") => net("phai0", phai) + net("chan0", chan) + net("phai", chia(PHAI), 1, AN) + net(ten, chia(CHAN), 1, AN);
/** Hàm đưa một điểm của bộ phận p tới chỗ của nó lúc t: (t) => ([x, y]) => [x, y], kèm s là độ phồng. */
export const theo = (dur, p) => {
  const [ox, oy] = p.o.split(" ").map(Number), T = Object.fromEntries(["tx", "ty", "r", "s", "sx", "sy"].filter((k) => p[k]).map((k) => [k, track(k, p[k], dur)])), v = (k, t, n) => (T[k] ? tai(T[k], t) : n);
  return (t) => { const g = (v("r", t, 0) * Math.PI) / 180, c = Math.cos(g), k = Math.sin(g), s = v("s", t, 1), a = v("sx", t, 1) * s, b = v("sy", t, 1) * s, X = ox + v("tx", t, 0), Y = oy + v("ty", t, 0); return Object.assign(([x, y]) => [X + (x - ox) * a * c - (y - oy) * b * k, Y + (x - ox) * a * k + (y - oy) * b * c], { s }); };
};
const cach = ([x, y], d) => { let m = Infinity; d.forEach(([a, b], i) => { const [e, f] = d[Math.max(0, i - 1)], u = a - e, w = b - f, k = u || w ? Math.min(1, Math.max(0, ((x - e) * u + (y - f) * w) / (u * u + w * w))) : 0; m = Math.min(m, Math.hypot(x - e - k * u, y - f - k * w)); }); return m; };
/** Đầu hai nét ghim luôn đi sát mép khoảng hở quanh dấu, đúng như mép lớp nhạt: dấu tới gần thì nét rút, dấu rời đi thì nét mọc ra cho đường viền liền lại.
 * than: bộ phận than; hinh(t): khoảng hở lúc t, mỗi mảnh { d: đường gấp khúc, r: nửa bề rộng } theo toạ độ khung; phai, chan: đầu nét gốc, chan2: đầu nét chân khi Outline Duo dừng ở chỗ khác; v: nét dài ra hay rút lại nhiều nhất mấy đơn vị mỗi khung hình. */
export const lienNet = (dur, { than, hinh, phai, chan, chan2, v = 1.6 }) => {
  const M = theo(dur, than), n = Math.round(dur * 0.06), N = 240, B = (k, a, b, c, d) => (1 - k) ** 3 * a + 3 * (1 - k) ** 2 * k * b + 3 * (1 - k) * k * k * c + k ** 3 * d;
  const mau = (d) => { const q = d.match(/-?[\d.]+/g).map(Number), P = [[q[0], q[1]]]; for (let i = 0; i < 2; i++) { const [a, b, c, e, f, g, h, l] = q.slice(i * 6, i * 6 + 8); for (let j = 1; j <= N; j++) P.push([B(j / N, a, c, f, h), B(j / N, b, e, g, l)]); } const D = [0]; for (let i = 1; i < P.length; i++) D.push(D[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); return { P, D }; };
  const ho = (P, t) => { const Q = M(t)(P); return Math.min(...hinh(t).map(({ d, r }) => cach(Q, d) - r)); };
  const mot = (d, [ex, ey]) => {
    const { P, D } = mau(d), L = dodai(d), i0 = P.reduce((m, p, i) => (Math.hypot(p[0] - ex, p[1] - ey) < Math.hypot(P[m][0] - ex, P[m][1] - ey) ? i : m), 0), nho0 = ho(P[i0], 0) - 1e-3;
    const S = Array.from({ length: n + 1 }, (_, k) => { const t = (dur * k) / n; if (!k || k === n) return D[i0]; const nho = nho0 + Math.max(0, 0.97 - nho0) * Math.min(1, k / 6, (n - k) / 6); for (let i = 1; i < P.length; i++) { const h = ho(P[i], t); if (h < nho) { const g = ho(P[i - 1], t); return D[i - 1] + (D[i] - D[i - 1]) * Math.min(1, Math.max(0, (g - nho) / (g - h))); } } return L; });
    // Nét không vọt: mỗi khung hình đi nhiều nhất v đơn vị, luôn về phía ngắn hơn nên không bao giờ lấn vào khoảng hở.
    const E = S.map((_, i) => Math.min(...S.map((s, j) => s + v * Math.abs(i - j))));
    return khung(dur, "11 22.6667", "than", (t) => { const x = (t / dur) * n, i = Math.min(n - 1, Math.floor(x)), e = E[i] + (E[i + 1] - E[i]) * (x - i); return { d: (1 - e / L) / 1.01 }; });
  };
  const yen = { o: "11 22.6667", up: "than", op: YEN(dur) };
  return { phai0: yen, chan0: yen, phai: { ...mot(PHAI, phai), op: DONG(dur) }, chan: { ...mot(CHAN, chan), op: DONG(dur) }, ...(chan2 ? { chan2: { ...mot(CHAN, chan2), op: DONG(dur) } } : {}) };
};
const n2 = (v) => +v.toFixed(2);
/** Bút viết một gợn từ trái sang phải; nét mực là đúng vết ngòi đi qua. x, rong: chỗ đặt ngòi và bề ngang; cao: độ cao gợn; goc: [góc lúc đặt bút, góc quay thêm]; dau: các mốc [lúc, đường cong, tx, ty, r] trước khi đặt bút; dat: đường cong lúc ngòi hạ xuống giấy.
 * thu: [bắt đầu, xong] lúc nét mực rút hết dưới ngòi; ve: các mốc [lúc, đường cong, tx, ty, r] bút về chỗ. Trả về hai bộ phận but, muc và đường nét mực. */
export const vietNet = ({ T0, T1, x, rong, cao, song = 1.5, goc: [g0, g1], dau, dat = "O", thu: [A, B], ve }) => {
  const N = 28, vet = Array.from({ length: N + 1 }, (_, i) => { const u = i / N, e = 0.6 * u + 0.4 * u * u * (3 - 2 * u); return { t: Math.round(T0 + (T1 - T0) * u), x: x + rong * e, y: 22.6667 - cao * (1 - Math.cos(2 * Math.PI * song * e)), r: g0 - g1 * Math.min(1, e * 1.12) }; });
  const dai = [0]; vet.slice(1).forEach((v, i) => dai.push(dai[i] + Math.hypot(v.x - vet[i].x, v.y - vet[i].y)));
  const moc = (f) => vet.map((v, i) => `${v.t}${i ? "L" : dat} ${n2(f(v, i))}`).join(", "), lui = 0.6667, L = dai[N], qua = (ds, k) => ds.map((m) => `${m[0]}${m[1]} ${m[k]}`).join(", ");
  const d = `0L 1, ${moc((_, i) => 1 - Math.max(0, dai[i] - lui) / L)}, ${A}L ${n2(lui / L)}, ${B}G ${n2(lui / L - 1)}`, D = track("d", d, B + 1);
  return {
    but: { o: "13.3333 22.6667", tx: `${qua(dau, 2)}, ${moc((v) => v.x - 13.3333)}, ${qua(ve, 2)}`, ty: `${qua(dau, 3)}, ${moc((v) => v.y - 22.6667)}, ${qua(ve, 3)}`, r: `${qua(dau, 4)}, ${moc((v) => v.r)}, ${qua(ve, 4)}` },
    muc: { o: "18 21", d, op: `${T0 - 1}L 0, ${T0}L 1, ${B - 1}L 1, ${B}L 0` },
    /** Phần mực đang thấy lúc t. */
    thay: (t) => { const o = tai(D, t) * 1.01, a = Math.max(0, -o) * L, b = Math.min(1, 1 - o) * L; return t < T0 || t > B || b <= a ? [] : vet.filter((_, i) => dai[i] >= a - 0.4 && dai[i] <= b + 0.4).map((q) => [q.x, q.y]); },
    net: "M" + vet.map((v) => `${n2(v.x)} ${n2(v.y)}`).join("L"),
  };
};
const HO_BUT = (w) => den("but", BUTT, `stroke="#000" stroke-width="${w}" stroke-linejoin="round"`);
/** Bốn style; muc: đường nét mực. Khoảng hở đi theo cả nét mực, nên mực không dính vào ghim ở một màu. */
export const veBut = (muc) => {
  const HM = `<path data-part="muc" fill="none" stroke="#000" stroke-width="4.6" stroke-linecap="round" stroke-linejoin="round" d="${muc}" ${AN}/>`;
  return veGhim({ vien: Array(2).fill("M11 2.3333" + TRAI), ho: HO_BUT(3.7) + den("but", KHUYET) + HM, hoT: HO_BUT(4) + HM, hoD: HO_BUT(4) + HM, cao: 1.3333, xD: 12 }, (c, s) =>
    (/fill/.test(s) ? "" : haiNet("M11 2.3333C15.4183 2.3333 19 5.9173 19 10.3333", "M3 10.3333C3 15.322 7.0655 19.3799 9.6512 20.9925")) + net("muc", muc, 1, AN) + (/fill/.test(s) ? mang("but", BUTT, c) : (c === 1 ? mang("but", BUT, 2, 'opacity=".3"') : "") + net("but", BUT, c)));
};
const BUTG = [...BUTT.matchAll(/[MLC]([^MLCZ]*)/g)].map((m) => m[1].match(/-?[\d.]+/g).map(Number).slice(-2));
/** Hai nét ghim né bút và nét mực; than: bộ phận than, b: kết quả của vietNet. */
export const lienBut = (dur, than, b) => { const M = theo(dur, b.but); return lienNet(dur, { than, hinh: (t) => { const m = b.thay(t); return [{ d: BUTG.map(M(t)), r: 1.85 }, ...(m.length ? [{ d: m, r: 1.9 }] : [])]; }, phai: [19, 10.3333], chan: [9.6512, 20.9925] }); };
const DUR = 900, B = vietNet({ x: 12.9, rong: 6.85, cao: 1, song: 1.5, goc: [2, 40], T0: 150, T1: 520, dau: [[90, "S", 0, -1.5, 1]], thu: [535, 612], ve: [[618, "L", 6.25, -2.2, -38], [775, "G", -0.25, 0.1, 2], [880, "G", 0, 0, 0]] });
const than = { o: "11 22.6667", r: "150L 0, 225O -1.8, 310S .8, 415S -2, 530S .3, 640S 0", sy: "150L 1, 225O .93, 310S .99, 415S .915, 540S .96, 660G 1.025, 780G 1", sx: "150L 1, 225O 1.02, 310S 1, 415S 1.025, 540S 1.01, 660G .99, 780G 1" };
export default {
  y: "Bút nhấc lên rồi viết một nét lượn dài dưới chân ghim, cây ghim bị tay viết ấn nhún xuống từng nhịp, lỗ tròn dồn theo, bút nhấc về thì ghim vươn thẳng lại",
  spec: spec(DUR, {
    than, vong: { o: "11 10.3333", up: "than", tx: "60L 0, 215S -1.1, 300L -1.1, 440S -.6, 620S 0", ty: "150L 0, 245O .4, 330S -.2, 435S .5, 560S .1, 680G -.3, 800G 0" },
    ...lienBut(DUR, than, B), but: B.but, muc: B.muc,
  }, { tron: true }),
  ve: veBut(B.net),
};
