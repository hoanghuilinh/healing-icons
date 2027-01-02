// Tờ giấy có dấu ở góc dưới phải (file-plus, file-check, file-download, file-search, file-pen): hình nghỉ hở viền để chừa chỗ cho dấu.
// Bản tự do dấu và giấy rời nhau nên cạnh phải, cạnh đáy mọc dài theo; dấu về thì rút lại. Mốc do `moc` ở _vien.mjs tính.
import { gap } from "../ky/file.mjs";
import { netThieu, dua } from "./_vien.mjs";
const so = (n) => +n.toFixed(3);
const cung = (a, b) => Array.from({ length: 7 }, (_, i) => { const g = ((a + ((b - a) * i) / 6) * Math.PI) / 180; return [so(17.6667 + 2.6667 * Math.cos(g)), so(19 + 2.6667 * Math.sin(g))]; });
/** Hai đoạn viền còn thiếu: cạnh phải từ độ cao y đi xuống, cạnh đáy từ x đi sang, gặp nhau giữa góc bo. */
export const thieuGiay = (y, x) => [[[20.3333, y], ...cung(0, 45)], [[x, 21.6667], ...cung(90, 45)]];
/** Bỏ bớt mốc nằm gần như trên đường nối hai mốc bên cạnh, sai không quá e. */
export const bot = (s, e) => {
  const m = s.split(", ").map((x) => x.split("L ").map(Number)), giu = new Set([0, m.length - 1]);
  const chia = (a, b) => { let k = -1, x = e; for (let i = a + 1; i < b; i++) { const d = Math.abs(m[i][1] - m[a][1] - ((m[b][1] - m[a][1]) * (m[i][0] - m[a][0])) / (m[b][0] - m[a][0])); if (d > x) [k, x] = [i, d]; } if (k > 0) { giu.add(k); chia(a, k); chia(k, b); } };
  chia(0, m.length - 1);
  return m.filter((_, i) => giu.has(i)).map(([t, v]) => `${so(t)}L ${so(v)}`).join(", ");
};
/** Góc gập phất nửa chừng (giữ từ 0,5 trở lên): không lật ra ngoài nên bỏ cung bo phía ngoài và độ mờ cho nhẹ. */
export const phat = (dur, goc) => {
  const { gc: _, ...g } = gap(dur, goc);
  return Object.fromEntries(Object.entries(g).map(([n, p]) => [n, Object.fromEntries(Object.entries(p).filter(([k]) => k !== "op").map(([k, s]) => [k, k === "o" || k === "up" ? s : bot(s, /^[rk]$/.test(k) ? 0.25 : /^t/.test(k) ? 0.02 : 0.005)]))]));
};
/** Hình bản tự do từ hình bản trong khung: thêm hai đoạn viền ở hai bản Outline; doi sửa thêm theo từng icon. */
export const hinhGiay = (ve, hai, doi = (s) => s) => Object.fromEntries(Object.entries(ve).map(([st, s]) => [st, doi(/^outline/.test(st) ? netThieu(hai) + s : s, st)]));
/** Mốc `d` cho một nét của tờ giấy rút ngắn khỏi vật đi ngang qua: P là nét chẻ thành đoạn thẳng, tính TỪ đầu sẽ rút; đầu rút phải nằm ở cuối đường vẽ.
 * vat(t): các đoạn thẳng của vật, mỗi đoạn một khoảng cách tối thiểu trong ho; mỗi khung hình rút hay dài tối đa v đơn vị, chỉ rút trong `den` đơn vị đầu. */
export const ne = (dur, P, than, vat, ho, v = 3, den = 99) => {
  const n = Math.round(dur / 16.5), D = dua(dur, than), L = [0]; for (let i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
  const tong = L.at(-1), hang = (x) => { let i = 1; while (i < P.length - 1 && L[i] < x) i++; const k = (x - L[i - 1]) / (L[i] - L[i - 1]); return [0, 1].map((a) => P[i - 1][a] + (P[i][a] - P[i - 1][a]) * k); };
  const cach = ([x, y], [[a, b], [c, d]]) => { const u = c - a, w = d - b, l = u * u + w * w, k = l ? Math.min(1, Math.max(0, ((x - a) * u + (y - b) * w) / l)) : 0; return Math.hypot(x - a - k * u, y - b - k * w); };
  const S = Array.from({ length: n + 1 }, (_, i) => { const t = (dur * i) / n, K = vat(t); for (let x = Math.min(tong, den); x >= 0; x -= 0.1) { const q = D(t, hang(x)); if (K.some((s, j) => cach(q, s) < ho[j])) return Math.min(tong, x + 0.1); } return 0; });
  const E = S.map((_, i) => Math.max(0, ...S.map((s, k) => s - v * Math.abs(i - k))));
  return bot(E.map((e, i) => `${so((dur * i) / n)}L ${so(e / tong)}`).join(", "), 0.004);
};
