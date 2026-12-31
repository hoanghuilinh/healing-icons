import { spec, track, net, mang, den, AN } from "./_dung.mjs";
import { khung, tai } from "./file.mjs";
import { bieuDo, veChart } from "./square-chart-heart.mjs";
import { chia, dodai } from "./link-2-slash.mjs";
import { theo } from "./pin-pen.mjs";
// ---- Dấu rời góc thì ô biểu đồ liền viền lại. Hai nét chỉ hiện lúc động chạy hết góc trên phải: "vt" từ trái sang, "vp" từ dưới lên;
// mỗi nét dừng sát khoảng hở quanh dấu, dấu tới thì rút, dấu đi thì mọc ra. Góc khuyết không gắn với khung mà đi theo dấu, nên mảng tô cũng tự lành. ----
const B = (k, a, b, c, d) => (1 - k) ** 3 * a + 3 * (1 - k) ** 2 * k * b + 3 * (1 - k) * k * k * c + k ** 3 * d, n4 = (v) => +v.toFixed(4);
const GOC = (R) => [[R - 2.6667, 4.3333], [R - 1.1933, 4.3333], [R, 5.5267], [R, 7]], ghep = (p) => p.map((q) => q.map(n4).join(" ")).join(" ");
const duong = (x) => { const g = GOC(19 + x), h = [...g].reverse(); return { vt: `M${n4(x + 6)} 4.3333L${ghep([g[0]])}C${ghep(g.slice(1))}L${n4(19 + x)} 17.3`, vp: `M${n4(19 + x)} 17.3L${ghep([h[0]])}C${ghep(h.slice(1))}L${n4(x + 6)} 4.3333` }; };
/** Hai nét thêm vào hình (hai bản Outline). */
export const netLien = (x) => Object.entries(duong(x)).map(([n, d]) => net(n, chia(d), 1, AN)).join("");
const cach = ([x, y], d) => { let m = Infinity; d.forEach(([a, b], i) => { const [e, f] = d[Math.max(0, i - 1)], u = a - e, w = b - f, k = u || w ? Math.min(1, Math.max(0, ((x - e) * u + (y - f) * w) / (u * u + w * w))) : 0; m = Math.min(m, Math.hypot(x - e - k * u, y - f - k * w)); }); return m; };
/** Bộ phận thay cho kt, kp, kt2, kp2 của bieuDo. khungP: bộ phận khung; hinh(t): khoảng hở lúc t, mỗi mảnh { d: đường gấp khúc, r: nửa bề rộng }; v: đầu nét đi nhiều nhất mấy đơn vị mỗi khung hình; sat: tâm đầu nét cách mép khoảng hở bao nhiêu lúc động. */
export const lienO = (dur, { x, tren, phai, khungP, hinh, v = 1.6, sat = 0.97 }) => {
  const M = theo(dur, khungP), n = Math.round(dur * 0.06), R = 19 + x, g = GOC(R), P = [];
  const thang = (a, b) => { const N = Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / 0.05); for (let i = 0; i <= N; i++) P.push([a[0] + ((b[0] - a[0]) * i) / N, a[1] + ((b[1] - a[1]) * i) / N]); };
  thang([x + 6, 4.3333], g[0]);
  for (let i = 1; i < 80; i++) P.push([0, 1].map((k) => B(i / 80, ...g.map((q) => q[k]))));
  thang(g[3], [R, 17.3]);
  const ho = Array.from({ length: n + 1 }, (_, k) => { const t = (dur * k) / n, m = M(t), h = hinh(t); return P.map((p) => { const Q = m(p); return Math.min(...h.map(({ d, r }) => cach(Q, d) - r)); }); });
  const mot = (dao, dau, d) => {
    const Q = dao ? [...P].reverse() : P, H = dao ? ho.map((h) => [...h].reverse()) : ho, D = [0], L = dodai(d);
    for (let i = 1; i < Q.length; i++) D.push(D[i - 1] + Math.hypot(Q[i][0] - Q[i - 1][0], Q[i][1] - Q[i - 1][1]));
    const nho0 = H[0][D.findIndex((s) => s >= dau)] - 1e-3;
    const S = H.map((h, k) => { if (!k || k === n) return dau; const nho = nho0 + (sat - nho0) * Math.min(1, k / 6, (n - k) / 6), i = h.findIndex((q) => q < nho); return i < 0 ? L : i ? D[i - 1] + (D[i] - D[i - 1]) * Math.min(1, Math.max(0, (h[i - 1] - nho) / (h[i - 1] - h[i]))) : 0; });
    const E = S.map((_, i) => Math.min(...S.map((s, j) => s + v * Math.abs(i - j))));
    return { ...khung(dur, `${R - 7} 12`, "khung", (t) => { const u = (t / dur) * n, i = Math.min(n - 1, Math.floor(u)); return { d: (1 - (E[i] + (E[i + 1] - E[i]) * (u - i)) / L) / 1.01 }; }), op: `0L 0, 1L 1, ${dur - 3}L 1, ${dur - 2}L 0` };
  };
  const yen = { o: `${n4(R - 7)} 12`, up: "khung", op: `0L 1, 1L 0, ${dur - 3}L 0, ${dur - 2}L 1` }, d = duong(x);
  return { kt: yen, kp: yen, kt2: yen, kp2: yen, vt: mot(false, tren - x - 6, d.vt), vp: mot(true, 17.3 - phai, d.vp) };
};


// ---- square-chart-pen ----
export const O = { x: 0, tren: 11.9353, phai: 12.2585 };
const NGOI = [14.6668, 9.3335], BUT = "M18.3945 8.2723L22.6095 4.0573C23.1301 3.5367 23.1301 2.6924 22.6095 2.1717L21.8284 1.3907C21.3077 .87 20.4635 .87 19.9428 1.3907L15.7279 5.6056L14.6668 9.3335L18.3945 8.2723Z";
const BUTT = "M23.1641 1.31L22.7169 .8628C21.8367 -.0194 20.2996 -.0187 19.4168 .8621L15.8971 4.3817C15.7896 4.4892 15.7083 4.6193 15.6588 4.7625L14.4309 8.3237C14.3059 8.6857 14.3984 9.0868 14.6692 9.3569C14.86 9.5477 15.1152 9.6499 15.3763 9.6499C15.4856 9.6499 15.5957 9.6323 15.7024 9.5952L19.2636 8.3673C19.4068 8.3179 19.5371 8.2365 19.6444 8.1291L23.164 4.6094C23.6048 4.1686 23.8476 3.5828 23.8476 2.9597C23.8476 2.336 23.6049 1.7501 23.1641 1.31Z";
// Phần khuyết của bản nhạt chạy dọc theo bút và gắn với bút.
const KHUYET = "M15.4883 12.2188C15.2252 12.2943 14.9472 12.3333 14.6667 12.3333C13.8652 12.3333 13.112 12.0215 12.5456 11.4544C11.7761 10.6849 11.483 9.5567 11.7818 8.5104L12.8424 4.7839L17 .6L24 6.5L19 11.4615L18.7636 11.286Z";
const GAY = [...BUTT.matchAll(/[MLC]([^MLCZ]*)/g)].map((m) => m[1].match(/-?[\d.]+/g).map(Number).slice(-2)), HO = (w) => den("but", BUTT, `stroke="#000" stroke-width="${w}" stroke-linejoin="round"`);
const NGOAI = [...BUT.matchAll(/[MLC]([^MLCZ]*)/g)].map((m) => m[1].match(/-?[\d.]+/g).map(Number).slice(-2)).concat([[18.3945, 8.2723]]);
// Cột ở hoành độ x cao được tới đâu thì mép còn cách bút (đường gấp khúc V nở r) đủ L0, tính từ tim cột.
const mep = (V, m, x, k, r, tran, L0) => { const G = V.map(m); let L = 0.15; while (L < tran && cach(k([x, 17 - L - 0.05]), G) >= r * m.s + L0) L += 0.05; return Math.min(L, tran); };
/** Bộ phận của square-chart-pen, bản trong khung và bản tự do dùng chung. di: { tx, ty, r, s } quanh đầu ngòi; bd: tham số của bieuDo, nhip của cột phải là hàm trả về các mốc sau B, nhận độ cao lúc B;
 * cột phải tính theo ngòi: tới D thì bị ấn lún (ngòi chạm tới mới nhúc nhích), từ D tới B đỉnh cột bám ngay dưới ngòi, nên ngòi kéo tới đâu cột mọc tới đó.
 * "c2f", "c3f" là hai cột của riêng bản Fill: thấp hơn một chút để luôn còn vách đen giữa lỗ cột và khoảng hở quanh bút. */
export const butVe = (dur, { D, B, khe = 0.74, vach = 0.9, tran = 7 }, bd, di) => {
  const but = { o: NGOI.join(" "), ...di }, M = theo(dur, but), thu = (n3) => bieuDo(dur, { ...O, cham: 0, cao: [1, 1, 1], ...bd, nhip: [bd.nhip[0], bd.nhip[1], n3] }), K = theo(dur, thu([[1, "L", 0]]).khung);
  const n = Math.round(dur * 0.06), T = Array.from({ length: n + 1 }, (_, i) => (dur * i) / n), DAI3 = 2.6667, dai = (tr, t) => 11 * (1 - 1.01 * tai(tr, t));
  const cot3 = (V, r, L0) => {
    const toi = (t) => mep(V, M(t), 15, K(t), r, tran, L0), S = track("d", `0L 0, ${bd.nhip[2](toi(B) - DAI3).map(([t, e, v]) => `${t}${e} ${v}`).join(", ")}`, dur);
    return T.map((t) => (t <= D ? Math.min(DAI3, toi(t)) : t <= B ? toi(t) : Math.min(toi(t), DAI3 + tai(S, t))));
  };
  const viet = (V) => ({ d: V.map((L, i) => `${T[i].toFixed(2)}L ${((1 - L / 11) / 1.01).toFixed(4)}`).join(", ") });
  const o = thu([[1, "L", 0]]), c2 = track("d", o.c2.d, dur);
  return {
    ...o, c3: { ...o.c3, ...viet(cot3(NGOAI, 1, 1 + khe)) }, c3f: { ...o.c3, ...viet(cot3(GAY, 2, 1 + vach)) },
    c2f: { ...o.c2, ...viet(T.map((t) => Math.min(dai(c2, t), mep(GAY, M(t), 10.6667, K(t), 2, 12, 1.68)))) },
    ...lienO(dur, { ...O, khungP: o.khung, sat: 0.6, hinh: (t) => [{ d: GAY.map(M(t)), r: 1.85 }] }), but,
  };
};
const DUR = 900, hinh = veChart({ ...O, ho: HO(3.7) + den("but", KHUYET), hoT: HO(4) }, (c, s) => (/fill/.test(s) ? mang("but", BUTT, c) : netLien(O.x) + (c === 1 ? mang("but", BUT, 2, 'opacity=".3"') : "") + net("but", BUT, c)));
export default {
  y: "Bút nhấc lên lấy đà rồi cắm xuống đầu cột phải ấn cột lún còn một mẩu, sau đó kéo ngòi lên vẽ lại cột ấy vươn cao lên, hai cột kia thụp xuống nhường, nhấc bút thì cột rơi về số cũ",
  spec: spec(DUR, butVe(DUR, { D: 300, B: 530 }, {
    nhip: [[[300, "L", 0], [500, "S", -1.7], [545, "L", -1.7], [690, "G", 0.5], [810, "G", 0]], [[225, "L", 0], [425, "S", -3.5], [600, "L", -3.5], [830, "G", 0]], (v) => [[540, "L", v], [650, "F", -0.6], [765, "O", 0.2], [845, "G", 0]]],
    nghieng: 1, nhipK: [[130, "L", 0], [255, "S", 2.4], [305, "L", 2.4], [525, "S", -1.5], [550, "L", -1.5], [690, "G", 0.6], [810, "G", 0]],
  }, {
    tx: "100O .8, 255G 1, 300L 1, 525S -1.4, 575L -1.4, 740G 0", ty: "100O -.8, 255G 3.8, 300L 3.8, 525S -1, 575L -1, 740G 0",
    r: "100O 0, 255G -18, 300L -18, 525S 8, 575L 8, 740G 0", s: "2L .984, 100O .88, 255G 1, 300L 1, 525S .97, 575L .97, 740G .984, 897L .984, 899L 1",
  }), { tron: true }),
  ve: { ...hinh, fill: hinh.fill.replace('data-part="c2"', 'data-part="c2f"').replace('data-part="c3"', 'data-part="c3f"') },
};
