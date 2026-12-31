import { spec, net, mang, mo, track, AN } from "./_dung.mjs";
import { khung, tai } from "./file.mjs";
import { yenDong } from "./chats.mjs";
const DO = 180 / Math.PI, n4 = (v) => +v.toFixed(4);
/** Đường tròn tâm (x, y). */
export const tron = ([x, y], r) => `M${n4(x - r)} ${y}a${r} ${r} 0 1 0 ${n4(2 * r)} 0a${r} ${r} 0 1 0 ${n4(-2 * r)} 0Z`;
/** Đường vẽ của dây lúc động: từ đầu s đi thẳng qua e tới hết độ dài toi, rồi thêm một khúc ngang không bao giờ vẽ tới, để nới khung bao (Chromium cắt mép nét đứt sát khung bao). */
const DU = 4.5;
export const duongDay = ([sx, sy], [ex, ey], toi) => { const l = Math.hypot(ex - sx, ey - sy), u = (ex - sx) / l, v = (ey - sy) / l; return `M${sx} ${sy}l${n4(u * toi)} ${n4(v * toi)}l${n4(-v * 1.5)} ${n4(u * 1.5)}l${n4(v * 3)} ${n4(-u * 3)}`; };
/** Các mốc xen giữa hai khung hình: vật chạy vòng nhanh mà chỉ nối thẳng từng khung thì đầu dây trượt khỏi chỗ cắm. */
const giua = (dur) => { const n = Math.round(dur * 0.06); return Array.from({ length: n }, (_, i) => +((dur * (i + 0.5)) / n).toFixed(2)); };
/** Dây nối hai chấm, tính từng khung theo tâm hai chấm A(t), B(t): đầu dây luôn cắm vào chấm sâu đúng như hình gốc, dài ngắn bằng d nên nét không đổi độ dày.
 * s, e: hai đầu nét gốc; toi: độ dài lớn nhất dây có thể vươn tới; sang: [s, e, p] nếu cuối lượt dây nằm ở chỗ khác (s, e mới, p(t) từ 0 tới 1). */
export const noiDay = (dur, A, B, s, e, toi, sang) => {
  // Chỗ cắm so với tâm chấm, theo hệ trục dọc và ngang của đoạn nối hai tâm.
  const cam = (a, b, p, q) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]), u = (b[0] - a[0]) / l, v = (b[1] - a[1]) / l, f = ([x, y], [cx, cy]) => [(x - cx) * u + (y - cy) * v, (y - cy) * u - (x - cx) * v]; return [...f(p, a), ...f(q, b)]; };
  const c0 = cam(A(0), B(0), s, e), c1 = sang ? cam(A(dur), B(dur), sang[0], sang[1]) : c0, L = toi + DU, g0 = Math.atan2(e[1] - s[1], e[0] - s[0]);
  let cu = 0;
  const f = (t) => {
    const a = A(t), b = B(t), l = Math.hypot(b[0] - a[0], b[1] - a[1]), u = (b[0] - a[0]) / l, v = (b[1] - a[1]) / l, p = sang ? Math.min(1, Math.max(0, sang[2](t))) : 0, c = c0.map((x, i) => x + (c1[i] - x) * p);
    const P = [a[0] + c[0] * u - c[1] * v, a[1] + c[0] * v + c[1] * u], Q = [b[0] + c[2] * u - c[3] * v, b[1] + c[2] * v + c[3] * u];
    let r = (Math.atan2(Q[1] - P[1], Q[0] - P[0]) - g0) * DO; if (t <= 0) cu = 0; r -= 360 * Math.round((r - cu) / 360); cu = r;
    return { tx: P[0] - s[0], ty: P[1] - s[1], r, d: (1 - Math.hypot(Q[0] - P[0], Q[1] - P[1]) / L) / 1.01 };
  };
  return { ...khung(dur, s.join(" "), undefined, f, giua(dur)), op: yenDong(dur).dong };
};
/** Bộ phận chấm: tâm nghỉ c, vị trí C(t). */
export const chamDi = (dur, c, C) => khung(dur, c.join(" "), undefined, (t) => { const [x, y] = C(t); return { tx: x - c[0], ty: y - c[1] }; }, giua(dur));
/** Bốn style của một mạng chấm và dây. cham: [tên, tâm], tâm và bán kính nét r; chamD: tâm và bán kính rd ở Fill Duo; day: [tên, s, e]; toi: như noiDay. */
export const veMang = ({ cham, r, chamD, rd, day, toi }) => {
  const D = (c) => day.map(([n, s, e]) => net("yen", `M${s.join(" ")}L${e.join(" ")}`, c) + net(n, duongDay(s, e, toi), c, AN)).join(""), C = (f) => cham.map(([n, c]) => f(n, c)).join("");
  return {
    outline: D(2) + C((n, c) => net(n, tron(c, r))),
    "outline-duo": C((n, c) => mang(n, tron(c, r), 2, 'opacity=".3"')) + D(1) + C((n, c) => net(n, tron(c, r))),
    fill: D(2) + C((n, c) => mang(n, tron(c, r + 1))),
    "fill-duo": mo(0.4, D(2)) + chamD.map(([n, c]) => mang(n, tron(c, rd))).join(""),
  };
};

const TAM = [[12, 6], [18.6667, 18], [5.3333, 18]], TAMD = [[12, 5.6667], [19, 18.3333], [5, 18.3333]], G = [12, 14];
const DAU = [[[13.4564, 8.6216], [17.2107, 15.3793]], [[15.6871, 18.3333], [8.3333, 18.3333]], [[6.7893, 15.3793], [10.5436, 8.6216]]], TOI = 14;
/** Ba chấm đuổi nhau một phần ba vòng: chay: mốc của quãng đường (0 là chỗ cũ, 1 là chỗ chấm kế); tre: chấm sau trễ hơn chấm trước mấy ms; rong: bán kính quỹ đạo nhân thêm; nang: tâm quỹ đạo nhấc lên; buoc: đi mấy phần ba vòng. */
export const duoiNhau = (dur, { chay, tre, rong, nang, buoc = 1 }) => {
  const P = track("tx", chay, dur - 2 * tre), R = track("s", rong, dur), N = track("ty", nang, dur), p = (k) => (t) => tai(P, Math.min(dur - 2 * tre, Math.max(0, t - k * tre)));
  const di = (T, k) => { const cuc = ([x, y]) => [Math.atan2(y - G[1], x - G[0]), Math.hypot(x - G[0], y - G[1])], [g, a] = cuc(T[k]), [h0, b] = cuc(T[(k + buoc) % 3]), h = h0 < g ? h0 + 2 * Math.PI : h0, q = p(k); return (t) => { const m = q(t), w = g + (h - g) * m, l = (a + (b - a) * Math.min(1, Math.max(0, m))) * tai(R, t); return [G[0] + l * Math.cos(w), G[1] + tai(N, t) + l * Math.sin(w)]; }; };
  const C = [0, 1, 2].map((k) => di(TAM, k)), E = [0, 1, 2].map((k) => di(TAMD, k));
  return { C, bp: {
    yen: { o: "12 12", op: yenDong(dur).yen },
    ...Object.fromEntries(C.flatMap((c, k) => [[`c${k}`, chamDi(dur, TAM[k], c)], [`e${k}`, chamDi(dur, TAMD[k], E[k])], [`d${k}`, noiDay(dur, c, C[(k + 1) % 3], ...DAU[k], TOI, [...DAU[(k + buoc) % 3], p(k)])]])),
  } };
};
const DUR = 900;
export default {
  y: "Chấm đỉnh lùi lại lấy đà rồi lao xuống trước, hai chấm kia lần lượt đuổi theo, dây giãn ra rồi co lại, cả tam giác chạy một phần ba vòng để mỗi chấm vào đúng chỗ chấm kế",
  spec: spec(DUR, duoiNhau(DUR, {
    chay: "135O -.1, 155L -.1, 490S 1.05, 650G .985, 765G 1", tre: 45,
    rong: "165L 1, 340S .98, 560S 1", nang: "120L 0, 335S -2, 425L -2, 645S 0",
  }).bp, { tron: true }),
  ve: veMang({ cham: TAM.map((c, k) => [`c${k}`, c]), r: 3, chamD: TAMD.map((c, k) => [`e${k}`, c]), rd: 3.6667, day: DAU.map((d, k) => [`d${k}`, ...d]), toi: TOI }),
};
