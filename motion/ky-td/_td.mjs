// Bản tự do: cùng hình với motion/ky, chuyển động không bị giới hạn trong khung 24 x 24 (Linh duyệt 31/12/2026).
// Dùng nơi hình được phép tràn (web, gói npm). SVG dạng ảnh, Lottie và nút cắt viền dùng bản trong khung ở motion/ky.
// Luật thêm: vật tràn khung tối đa 6 đơn vị mỗi phía (Linh chốt 31/12/2026) và lúc nào cũng còn nhìn thấy, không bay mất rồi bay lại.
import { track } from "../ky/_dung.mjs";
export { spec, track } from "../ky/_dung.mjs";
const so = (n) => +n.toFixed(3), DO = 180 / Math.PI;
const cong = (e, x) => { const [x1, y1, x2, y2] = e.split(",").map(Number); let a = 0, b = 1; for (let i = 0; i < 30; i++) { const m = (a + b) / 2; if (3 * (1 - m) ** 2 * m * x1 + 3 * (1 - m) * m * m * x2 + m ** 3 < x) a = m; else b = m; } return 3 * (1 - a) ** 2 * a * y1 + 3 * (1 - a) * a * a * y2 + a ** 3; };
/** Đọc giá trị của một dãy mốc ở thời điểm t. */
export const doc = (key, moc, dur) => { const T = track(key, moc, dur); return (x) => { const t = Math.min(dur, x); if (t <= 0) return T[0][1]; const i = T.findIndex((m) => t <= m[0]), [a, u, e] = T[i - 1], [b, v] = T[i]; return u + (v - u) * (e ? cong(e, (t - a) / (b - a)) : (t - a) / (b - a)); }; };
/** Tách ma trận a b c d thành góc, xiên, co giãn. */
export const tach = (a, b, c, d) => { const sx = Math.hypot(a, b); return { r: Math.atan2(b, a) * DO, k: Math.atan2(a * c + b * d, a * d - b * c) * DO, sx, sy: (a * d - b * c) / sx }; };
/** Ghi một hàm theo thời gian thành dãy mốc thẳng, khoảng 16 ms một mốc. */
export const ghi = (f, dur) => { const n = Math.round(dur / 16.5); return Array.from({ length: n + 1 }, (_, i) => (dur * i) / n).map((t) => `${so(t)}L ${so(f(t))}`).join(", "); };
