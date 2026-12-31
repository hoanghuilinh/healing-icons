import { spec, track, net, mang, khoet, den, AN } from "./_dung.mjs";
import { tai, khung, netDen } from "./file.mjs";
import { chia } from "./link-2-slash.mjs";
// ---- Dùng chung cho heart-* và heart-2-* có dấu ở góc dưới phải. Tim co giãn quanh mũi tim; hai đầu nét viền dài ngắn theo dấu ở từng khung hình, luôn cách dấu một khe 2 như hình gốc.
//   const bp = timTheo(DUR, TIM2, { tim: { sx, sy, r... }, bp: { <bộ phận của dấu> }, dau: [["bộ phận", "đường vẽ"]...], nghi: [đầu nét trên, đầu nét dưới lúc nghỉ], khe });
//   spec: spec(DUR, bp, { tron: true }), ve: veTim(TIM2, { yen: "nét viền gốc (hở)", ho: (style) => khoảng hở quanh dấu trong mặt nạ }, (màu, style) => dấu).
// Họ heart-* (nhóm 15) khai một hình cùng dạng với TIM2: mui (gốc co giãn), phai và trai (hai nửa viền, cùng đi từ khe giữa hai múi, vòng hai bên và gặp nhau dưới dấu), nen (lòng kín), khoi (bản tô kín).
// heart-2 có hai cạnh dưới thẳng, gặp nhau ở 12 20.886: co giãn đều quanh điểm đó thì hai cạnh chỉ trượt trên chính nó, chữ V không xê dịch.
export const TIM2 = {
  mui: "12 20.886",
  phai: "M11.9987 6.5707C13.4307 3.6213 17.3347 2.6773 20.008 5.0213C20.7213 5.6467 21.2467 6.4893 21.488 7.408C21.972 9.252 21.4427 11.0587 20.2667 12.296L16.6134 16.092",
  trai: "M11.9987 6.5707C11.7707 6.1 11.4707 5.6667 11.1107 5.288C9.176 3.2507 5.9547 3.1667 3.9173 5.1027C1.88 7.0373 1.796 10.2587 3.732 12.296L11.0387 19.888C11.5627 20.4333 12.436 20.4333 12.96 19.888L16.6134 16.092",
  nen: "M20.2667 12.296L12.96 19.888C12.436 20.4333 11.5627 20.4333 11.0387 19.888L3.732 12.296C1.796 10.2587 1.88 7.0373 3.9173 5.1027C5.9547 3.1667 9.176 3.2507 11.1107 5.288C11.4707 5.6667 11.7707 6.1 11.9987 6.5707C13.4307 3.6213 17.3347 2.6773 20.008 5.0213C20.7213 5.6467 21.2467 6.4893 21.488 7.408C21.972 9.252 21.4427 11.0587 20.2667 12.296Z",
  khoi: "M11.9986 21.2975C11.358 21.2975 10.7604 21.0423 10.3177 20.58L3.0117 12.9895C1.8866 11.8059 1.2929 10.2609 1.3347 8.6347C1.3776 7.0091 2.0495 5.4973 3.2292 4.3775C4.4076 3.2583 5.9492 2.6686 7.5781 2.7056C9.2044 2.7472 10.7161 3.4198 11.836 4.5988C11.8907 4.6568 11.9441 4.7153 11.9975 4.7752C12.8647 3.7811 14.0379 3.0936 15.3751 2.8234C17.254 2.4426 19.1863 2.9699 20.6668 4.2693C21.5288 5.0239 22.1641 6.0487 22.4559 7.1528C23.008 9.2596 22.4597 11.4392 20.9923 12.9848L13.6797 20.5811C13.2382 21.042 12.6405 21.2975 11.9986 21.2975Z",
};
const DO = Math.PI / 180, so2 = (o) => o.split(" ").map(Number);
/** Các điểm dọc đường vẽ [x, y, đã đi được bao nhiêu], cách nhau khoảng buoc. Chỉ nhận M, L, H, V, C viết hoa, một nét hay nhiều nét. */
export const rai = (d, buoc = 0.1) => {
  let x = 0, y = 0, L = 0; const P = [];
  for (const [, c, n] of d.matchAll(/([MLHVC])([^MLHVC]*)/g)) {
    const v = (n.match(/-?[\d.]+/g) ?? []).map(Number), q = c === "H" ? [v[0], y] : c === "V" ? [x, v[0]] : v;
    if (c === "M") { [x, y] = q; P.push([x, y, L]); continue; }
    for (let i = 0; i < q.length; i += c === "C" ? 6 : 2) {
      const [a, b, e, f, X, Y] = c === "C" ? q.slice(i, i + 6) : [x, y, q[i], q[i + 1], q[i], q[i + 1]], N = Math.max(1, Math.ceil((Math.hypot(a - x, b - y) + Math.hypot(e - a, f - b) + Math.hypot(X - e, Y - f)) / buoc)), x0 = x, y0 = y;
      for (let j = 1; j <= N; j++) { const k = j / N, m = 1 - k, t = c === "C" ? [m ** 3, 3 * m * m * k, 3 * m * k * k, k ** 3] : [m, 0, 0, k], nx = t[0] * x0 + t[1] * a + t[2] * e + t[3] * X, ny = t[0] * y0 + t[1] * b + t[2] * f + t[3] * Y; L += Math.hypot(nx - x, ny - y); x = nx; y = ny; P.push([x, y, L]); }
    }
  }
  return P;
};
/** Đường vẽ (M, L, C viết hoa, một nét) đi ngược từ cuối về đầu. */
export const nguoc = (d) => {
  let p = null; const K = [];
  for (const [, c, n] of d.matchAll(/([MLC])([^MLC]*)/g)) { const v = n.match(/-?[\d.]+/g).map(Number); if (c === "M") { p = v; continue; } for (let i = 0; i < v.length; i += c === "C" ? 6 : 2) { const q = v.slice(i, i + (c === "C" ? 6 : 2)); K.push([c, p, q]); p = q.slice(-2); } }
  return `M${p.join(" ")}` + K.reverse().map(([c, a, q]) => (c === "C" ? `C${[q[2], q[3], q[0], q[1], ...a].join(" ")}` : `L${a.join(" ")}`)).join("");
};
/** Bộ phận viết bằng dãy mốc thành hàm đưa điểm về chỗ của nó lúc t (kể cả bộ phận mang nó). Có thêm d(t), hien(t), co(t) (cỡ đều theo track s). */
export const dangCua = (bp, ten, dur) => {
  const { o, up, deu, ...k } = bp[ten], [ox, oy] = so2(o), K = Object.entries(k).map(([a, s]) => [a, track(a, s, dur)]), cha = up ? dangCua(bp, up, dur) : null; void deu;
  const cong = (re, t) => K.reduce((v, [a, T]) => (re.test(a) ? v + tai(T, t) : v), 0), nhan = (re, t) => K.reduce((v, [a, T]) => (re.test(a) ? v * tai(T, t) : v), 1);
  const f = (t) => {
    const r = cong(/^r/, t) * DO, x = cong(/^tx/, t), y = cong(/^ty/, t), g = Math.tan(cong(/^k/, t) * DO), sx = nhan(/^(s2?|sx\d?)$/, t), sy = nhan(/^(s2?|sy\d?)$/, t), c = Math.cos(r), s = Math.sin(r), M = cha?.(t);
    return ([X, Y]) => { const v = (Y - oy) * sy, u = (X - ox) * sx + v * g, q = [u * c - v * s + ox + x, u * s + v * c + oy + y]; return M ? M(q) : q; };
  };
  const D = K.find(([a]) => a === "d")?.[1], H = K.find(([a]) => a === "op")?.[1];
  f.d = (t) => (D ? tai(D, t) : 0); f.hien = (t) => (H ? tai(H, t) > 0.5 : true);
  f.co = (t) => nhan(/^s2?$/, t) * (cha?.co(t) ?? 1);
  return f;
};
/** Tim và hai đầu nét viền đi theo dấu. chan: [nửa phải, nửa trái] dài nhất bao nhiêu (để đầu nét không vòng qua mũi tim thành cục tròn). dau: các nét của dấu dùng để đo khe; nghi: hai đầu nét viền lúc nghỉ; khe: khoảng cách từ đường giữa nét viền tới đường giữa nét dấu (tới mép dấu nếu dấu là mảng), dấu thu nhỏ hay phóng to bằng track s thì khe đổi theo đúng như khoảng hở trong mặt nạ. */
export const timTheo = (dur, HINH, { tim, bp, dau, nghi, khe = 4, chan = [] }) => {
  const T = { ...bp, tim: { o: HINH.mui, ...tim } }, dt = dangCua(T, "tim", dur), D = dau.map(([p, d]) => { const P = rai(d, 0.2), f = dangCua(T, p, dur); return (t) => { if (!f.hien(t)) return []; const g = f(t), L = P.at(-1)[2] * (1 - f.d(t) * 1.01); const c = 1 + (khe - 1) * f.co(t); return P.filter((q) => q[2] <= L + 1e-6).map((q) => [...g(q), c]); }; });
  const op = `0L 0, 1L 1, ${dur - 3}L 1, ${dur - 2}L 0`;
  const canh = (d, [x, y], toida = Infinity) => {
    const P = rai(d), L = P.at(-1)[2], s0 = P.reduce((m, q) => (Math.hypot(q[0] - x, q[1] - y) < Math.hypot(m[0] - x, m[1] - y) ? q : m))[2];
    // Đầu nét dừng ở điểm đầu tiên cách dấu dưới khe.
    const toi = (t) => { const g = dt(t), Q = D.flatMap((f) => f(t)); let truoc = 9, s = 0; for (const p of P) { const [X, Y] = g(p); let m = 99; for (const q of Q) { const h = Math.hypot(q[0] - X, q[1] - Y) - q[2]; if (h < m) m = h; } if (m < 0) return p[2] - (p[2] - s) * (m / (m - truoc)); truoc = m; s = p[2]; } return L; };
    const bu = s0 - toi(0), dai = (t) => Math.min(L, toida, Math.max(0.5, toi(t) + bu));
    // Outline Duo: quãng viền đang ẩn khoét luôn mép mảng nhạt nằm trên nó (vào dần trong 90 ms đầu, ra dần trong 110 ms cuối), để mảng nhạt không thò quá đầu nét.
    const vao = (t) => 7 * Math.max(0, 1 - t / 90, 1 - (dur - t) / 110);
    return [{ ...khung(dur, HINH.mui, "tim", (t) => ({ d: (1 - dai(t) / L) / 1.01 })), op }, { ...khung(dur, HINH.mui, "tim", (t) => { const con = L - dai(t) - 1.1 - vao(t); return { d: con <= 0 ? 1 : (1 - con / L) / 1.01 }; }), op }];
  };
  const [vienP, anP] = canh(HINH.phai, nghi[0], chan[0]), [vienT, anT] = canh(HINH.trai, nghi[1], chan[1]);
  return { ...T, vienP, anP, vienT, anT, yen: { o: HINH.mui, up: "tim", op: `0L 1, 1L 0, ${dur - 3}L 0, ${dur - 2}L 1` } };
};
/** Bốn style. yen: nét viền gốc lúc nghỉ; ho(style): các mảng đen quanh dấu; dau(màu, style): dấu. */
export const veTim = (HINH, { yen, ho }, dau) => {
  const vien = net("yen", yen) + net("vienP", chia(HINH.phai), 1, AN) + net("vienT", chia(HINH.trai), 1, AN);
  return {
    outline: vien + dau(2, "outline"),
    "outline-duo": khoet(ho("outline-duo") + netDen("anP", chia(nguoc(HINH.phai)), 1.4, AN) + netDen("anT", chia(nguoc(HINH.trai)), 1.4, AN), mang("tim", HINH.nen, 2, 'opacity=".3"')) + vien + dau(1, "outline-duo"),
    fill: khoet(ho("fill"), mang("tim", HINH.khoi)) + dau(2, "fill"),
    "fill-duo": khoet(ho("fill-duo"), mang("tim", HINH.khoi, 2, 'opacity=".4"')) + dau(1, "fill-duo"),
  };
};
export { netDen };

// ---- Ổ khoá ở góc dưới phải của heart-2-lock, heart-lock (hai icon cùng chỗ, cùng cỡ). Bản tô gốc nằm thấp hơn 1,3333 nên càng có gốc xoay riêng ("cangt"). ----
export const CANG = "M15.6667 17V15C15.6667 13.896 16.5627 13 17.6667 13C18.7707 13 19.6667 13.896 19.6667 15V17", KHOA = "M20.3333 17H15C14.2636 17 13.6667 17.5969 13.6667 18.3333V20.3333C13.6667 21.0697 14.2636 21.6667 15 21.6667H20.3333C21.0697 21.6667 21.6667 21.0697 21.6667 20.3333V18.3333C21.6667 17.5969 21.0697 17 20.3333 17Z";
const CANGT = "M15.6667 18.3333V16.3333C15.6667 15.2293 16.5627 14.3333 17.6667 14.3333C18.7707 14.3333 19.6667 15.2293 19.6667 16.3333V18.3333", KHOAT = "M15 17.3333H20.3333C21.62 17.3333 22.6667 18.38 22.6667 19.6667V21.6667C22.6667 22.9533 21.62 24 20.3333 24H15C13.7133 24 12.6667 22.9533 12.6667 21.6667V19.6667C12.6667 18.38 13.7133 17.3333 15 17.3333Z";
const lo = (p, d, w) => den(p, d, `stroke="#000" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"`);
/** Bộ phận của khoá: khoa (thân), cang (càng) là dãy mốc như một bộ phận thường. */
export const boKhoa = (khoa, cang) => ({ khoa: { o: "17.6667 22.6667", ...khoa }, cang: { o: "19.6667 17", up: "khoa", ...cang }, cangt: { o: "19.6667 18.3333", up: "khoa", ...cang } });
export const DAU_KHOA = [["cang", CANG], ["khoa", KHOA]];
export const hoKhoa = (s) => (/fill/.test(s) ? lo("cangt", CANGT, 6) + lo("khoa", KHOAT, 4) : lo("cang", CANG, 6) + lo("khoa", KHOA, 6));
export const veKhoa = (c, s) => (/fill/.test(s) ? net("cangt", CANGT, c) + mang("khoa", KHOAT, c) : (c === 1 ? mang("khoa", KHOA, 2, 'opacity=".3"') : "") + net("cang", CANG, c) + net("khoa", KHOA, c));

// ---- heart-2-lock ----
const YEN = "M21.4219 10.3249C21.7108 9.4229 21.755 8.4222 21.4882 7.4078C21.2469 6.4905 20.7215 5.6477 20.0082 5.0214C17.3349 2.6773 13.4309 3.6214 11.9989 6.5706C11.7709 6.0999 11.4709 5.6679 11.1109 5.2881C9.1749 3.2506 5.9549 3.1666 3.9176 5.1025C1.8803 7.0374 1.7963 10.2584 3.7323 12.2958L9.667 18.4621";
const CHAN = rai("M11.9987 6.5707C11.7707 6.1 11.4707 5.6667 11.1107 5.288C9.176 3.2507 5.9547 3.1667 3.9173 5.1027C1.88 7.0373 1.796 10.2587 3.732 12.296L10.75 19.588").at(-1)[2];
/** Bộ phận của cả icon, bản trong khung và bản tự do dùng chung. */
export const khoaTim = (dur, tim, khoa, cang) => timTheo(dur, TIM2, { tim, bp: boKhoa(khoa, cang), dau: DAU_KHOA, nghi: [[21.4219, 10.3249], [9.667, 18.4621]], chan: [undefined, CHAN] });
const DUR = 940, T = 545;
export default {
  y: "Khoá nhún xuống siết quả tim, càng bật mở thì tim được thả bung ra đập thình thịch hai nhịp, khoá sập lại bóp nghẹt tim đang giữa nhịp, kéo nó ngả về phía khoá, rồi tim nở về cỡ cũ",
  spec: spec(DUR, khoaTim(DUR,
    { sx: `125O .94, 150L .94, 295O 1.06, 400G .98, 465O 1.04, ${T}L 1.02, ${T + 75}O .87, ${T + 215}G 1.02, ${T + 325}G 1`, sy: `125O .91, 150L .91, 295O 1.13, 400G .97, 465O 1.09, ${T}L 1.05, ${T + 75}O .84, ${T + 215}G 1.03, ${T + 325}G 1`, r: `150L 0, 295O -2, 400G 0, 465O -2, ${T}L -1, ${T + 75}O 6, ${T + 215}G -1, ${T + 325}G 0` },
    { tx: `2L 0, 260G -.3, ${T}L -.3, 800G 0`, ty: `2L -.16, 60G -.3, ${T + 210}L -.3, 890G -.16, ${DUR - 2}L -.16, ${DUR - 1}L 0`, sy: `125O .84, 285O 1, ${T}L 1, ${T + 65}O .82, ${T + 210}G 1` },
    { r: `120G 0, 330P 47, ${T - 115}G 45, ${T}F 0`, ty: `120G 0, 290O -.4, ${T - 115}L -.4, ${T}F 0` },
  ), { tron: true }),
  ve: veTim(TIM2, { yen: YEN, ho: hoKhoa }, veKhoa),
};
