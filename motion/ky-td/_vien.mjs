// Người có dấu ở góc dưới phải (user-plus, user-minus, user-check, user-xmark): hình nghỉ hở viền vai để chừa chỗ cho dấu.
// Bản tự do dấu và người rời xa nhau, nên viền vai mọc dài thêm cho liền thân, dấu về thì rút lại. Bản tô dùng thân đủ, khoảng hở khoét theo dấu.
import { doc } from "./_td.mjs";
import { net, AN } from "../ky/_dung.mjs";
const so = (n) => +n.toFixed(3);
/** Thân đủ của icon user, bản tô. Khoét nét rộng 6 quanh dấu là ra đúng hình nghỉ. */
export const THAN = "M3.4736 17.5565C4.9208 14.2876 8.1889 12 12 12C15.6845 12 18.8616 14.1383 20.3763 17.2343C20.4752 17.4365 20.5719 17.6435 20.6396 17.8525C21.1532 19.4407 20.2415 21.1403 18.6499 21.6417C16.94 22.1805 14.6763 22.6667 12 22.6667C9.3238 22.6667 7.06 22.1805 5.3501 21.6417C3.659 21.1089 2.7355 19.2248 3.4736 17.5565Z";
const B = (k, p, i) => (1 - k) ** 3 * p[0][i] + 3 * (1 - k) ** 2 * k * p[1][i] + 3 * (1 - k) * k * k * p[2][i] + k ** 3 * p[3][i];
// Nửa phải viền vai bản nét, từ giữa vai (12 13) vòng xuống góc rồi về giữa chân (12 21.6667).
const DOAN = [[[12, 13], [15.4, 13], [18.3187, 15.04], [19.612, 17.9613]], [[19.612, 17.9613], [20.0986, 19.06], [19.496, 20.3267], [18.3493, 20.688]], [[18.3493, 20.688], [16.716, 21.2027], [14.5546, 21.6667], [12, 21.6667]]];
const DIEM = DOAN.flatMap((p, j) => Array.from({ length: 60 }, (_, i) => [B((i + (j ? 1 : 0)) / 60, p, 0), B((i + (j ? 1 : 0)) / 60, p, 1)]));
const gan = (P, [x, y]) => P.reduce((m, p, i) => (Math.hypot(p[0] - x, p[1] - y) < Math.hypot(P[m][0] - x, P[m][1] - y) ? i : m), 0);
const veD = (P) => "M" + P.map(([x, y]) => `${so(x)} ${so(y)}`).join("L");
/** Hai đoạn viền còn thiếu: tu là đầu hở phía vai, den là đầu hở phía chân. Gặp nhau ở góc dưới phải. */
export const thieu = (tu, den) => {
  const a = gan(DIEM, tu), b = gan(DIEM, den), g = Math.round(Math.min(b - 12, Math.max(a + 12, 88))), loc = (P) => P.filter((_, i) => i % 4 === 0 || i === P.length - 1);
  return [loc([tu, ...DIEM.slice(a + 1, g + 1)]), loc([den, ...DIEM.slice(g, b).reverse()])];
};
export const netThieu = (hai) => hai.map((P, i) => net(`noi${i}`, veD(P), 1, AN)).join("");
/** Phép đưa điểm của bộ phận tới chỗ của nó lúc t; ds là bộ phận rồi tới bộ phận mang nó. */
export const dua = (dur, ...ds) => {
  const F = ds.map((p) => { const [ox, oy] = p.o.split(" ").map(Number), f = (k, n) => (p[k] ? doc(k, p[k], dur) : () => n), [tx, ty, r, s, sx, sy] = [["tx", 0], ["ty", 0], ["r", 0], ["s", 1], ["sx", 1], ["sy", 1]].map(([k, n]) => f(k, n)); return (t, [x, y]) => { const g = (r(t) * Math.PI) / 180, c = Math.cos(g), k = Math.sin(g), X = (x - ox) * sx(t) * s(t), Y = (y - oy) * sy(t) * s(t); return [ox + tx(t) + X * c - Y * k, oy + ty(t) + X * k + Y * c]; }; });
  return (t, p) => F.reduce((q, f) => f(t, q), p);
};
const cach = ([x, y], [[a, b], [c, d]]) => { const u = c - a, w = d - b, l = u * u + w * w, k = l ? Math.min(1, Math.max(0, ((x - a) * u + (y - b) * w) / l)) : 0; return Math.hypot(x - a - k * u, y - b - k * w); };
/** Mốc cho hai đoạn viền: đầu nét luôn cách tâm nét của dấu từ `ho` đơn vị trở lên, mỗi khung hình dài ra hay rút lại tối đa v đơn vị.
 * vai, nguoi: bộ phận vai và bộ phận mang nó; dau(t): các đoạn thẳng của dấu lúc t. */
export const moc = (dur, hai, vai, nguoi, dau, { ho = 3.6, v = 1.5 } = {}) => {
  const n = Math.round(dur / 16.5), D = dua(dur, vai, ...(nguoi ? [nguoi] : []));
  return Object.fromEntries(hai.map((P, j) => {
    const L = [0]; for (let i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
    const tong = L.at(-1), hang = (x) => { let i = 1; while (i < P.length - 1 && L[i] < x) i++; const k = (x - L[i - 1]) / (L[i] - L[i - 1]); return [P[i - 1][0] + (P[i][0] - P[i - 1][0]) * k, P[i - 1][1] + (P[i][1] - P[i - 1][1]) * k]; };
    const S = Array.from({ length: n + 1 }, (_, i) => { if (!i || i === n) return 0; const t = (dur * i) / n, K = dau(t); for (let x = 0; x <= tong; x += 0.15) { const q = D(t, hang(x)); if (K.some((s) => cach(q, s) < ho)) return Math.max(0, x - 0.15); } return tong; });
    const E = S.map((_, i) => Math.min(...S.map((s, k) => s + v * Math.abs(i - k)))), d = E.map((e) => so(1 - e / tong));
    const M = d.map((x, i) => [so((dur * i) / n), x]).filter((m, i, A) => !i || i === n || m[1] !== A[i - 1][1] || m[1] !== A[i + 1][1]);
    const dau0 = Math.max(1, M.find((m) => m[1] < 1)?.[0] - 17 || 1), het = Math.min(dur - 2, (M.filter((m) => m[1] < 1).at(-1)?.[0] ?? dur - 20) + 17);
    return [`noi${j}`, { ...vai, d: M.map(([t, x]) => `${t}L ${x}`).join(", "), op: `0L 0, ${so(dau0)}L 0, ${so(dau0 + 1)}L 1, ${so(het)}L 1, ${so(het + 1)}L 0` }];
  }));
};
/** Rơi tự do từ a tới b: mỗi 17 ms một mốc thẳng, nhanh dần đều. */
export const roi = (t0, t1, a, b) => { const n = Math.round((t1 - t0) / 17); return Array.from({ length: n }, (_, i) => `${so(t0 + ((t1 - t0) * (i + 1)) / n)}L ${so(a + (b - a) * ((i + 1) / n) ** 2)}`).join(", "); };
/** Hình bản tự do từ hình bản trong khung: thêm hai đoạn viền, bản tô đổi sang thân đủ và khoảng hở rộng đúng bằng hình gốc. */
export const hinh = (ve, hai, doi = (s) => s) => Object.fromEntries(Object.entries(ve).map(([st, s]) => [st, doi(/^outline/.test(st) ? netThieu(hai) + s : s.replace(/(data-part="vai"[^>]*? d=")[^"]*/, `$1${THAN}`).replaceAll('stroke-width="5.4667"', 'stroke-width="6"'))]));
