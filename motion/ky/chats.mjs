import { spec, net, mang, khoet, AN } from "./_dung.mjs";
import { khung } from "./file.mjs";
import { chia } from "./link-2-slash.mjs";
import { theo } from "./pin-pen.mjs";
export { theo };
const YEN = "M15.9635 4.3333C15.5016 3.5397 14.6513 3 13.6667 3H5.6667C4.1939 3 3 4.194 3 5.6667V17.6667L5.6667 15.2425";
// Hai nửa viền bong bóng sau, cùng đi từ mũi đuôi (nối ở góc nhọn nên không thấy chỗ nối): lên cạnh trái, qua đỉnh rồi xuống cạnh phải; sang cạnh đáy.
const TREN = "M3 17.6667V5.6667C3 4.194 4.1939 3 5.6667 3H13.6667C15.1394 3 16.3333 4.194 16.3333 5.6667V12.5758", DUOI = "M3 17.6667L5.6667 15.2425H13.6667C15.1394 15.2425 16.3333 14.0486 16.3333 12.5758V8";
const TRUOC = "M11.6667 8.3333H19C20.104 8.3333 21 9.2293 21 10.3333V21.6667L17.3333 18.3333H11.6667C10.5627 18.3333 9.6667 17.4373 9.6667 16.3333V10.3333C9.6667 9.2293 10.5627 8.3333 11.6667 8.3333Z";
const TRUOCF = "M19 7.3333H11.6667C10.0133 7.3333 8.6667 8.6787 8.6667 10.3333V16.3333C8.6667 17.988 10.0133 19.3333 11.6667 19.3333H16.9467L20.3267 22.4067C20.516 22.5773 20.756 22.6667 21 22.6667C21.1373 22.6667 21.2747 22.6387 21.4053 22.5813C21.7667 22.4213 22 22.0627 22 21.6667V10.3333C22 8.6787 20.6533 7.3333 19 7.3333Z";
const TRUOCD = "M9.3333 11.6667C9.3333 10.0104 10.6771 8.6667 12.3333 8.6667H19.6667C21.3229 8.6667 22.6667 10.0104 22.6667 11.6667V21.6667C22.6667 22.0625 22.4332 22.4211 22.0712 22.5812C21.7092 22.7413 21.2869 22.6728 20.994 22.4067L17.6133 19.3333H12.3333C10.6771 19.3333 9.3333 17.9896 9.3333 16.3333V11.6667Z";
const SAUD = "M5 2C2.9749 2 1.3333 3.6416 1.3333 5.6667V17.6667C1.3333 18.0625 1.5668 18.4211 1.9288 18.5812C2.2908 18.7413 2.7131 18.6728 3.006 18.4067L6.3866 15.3333H13.6667C15.6917 15.3333 17.3333 13.6917 17.3333 11.6667V5.6667C17.3333 3.6416 15.6917 2 13.6667 2H5Z";
/** Đường gấp khúc của một đường vẽ (M, L, H, V, C viết hoa), mỗi khúc dài khoảng b. */
export const mauDuong = (d, b = 0.12) => {
  let x = 0, y = 0; const P = [];
  for (const [, c, n] of d.matchAll(/([MLHVC])([^MLHVCZ]*)/g)) {
    const v = n.match(/-?[\d.]+/g).map(Number), q = c === "H" ? [v[0], y] : c === "V" ? [x, v[0]] : v;
    for (let i = 0; i < q.length; i += c === "C" ? 6 : 2) {
      const X = q[i + (c === "C" ? 4 : 0)], Y = q[i + (c === "C" ? 5 : 1)], [a, e, f, g] = c === "C" ? q.slice(i) : [x + (X - x) / 3, y + (Y - y) / 3, x + (2 * (X - x)) / 3, y + (2 * (Y - y)) / 3];
      const N = c === "M" ? 1 : Math.max(1, Math.ceil(Math.hypot(X - x, Y - y) / b)), B = (k, p, r, s, z) => (1 - k) ** 3 * p + 3 * (1 - k) ** 2 * k * r + 3 * (1 - k) * k * k * s + k ** 3 * z;
      if (c === "M") P.push([X, Y]); else for (let j = 1; j <= N; j++) P.push([B(j / N, x, a, f, X), B(j / N, y, e, g, Y)]);
      x = X; y = Y;
    }
  }
  return P;
};
/** Khoảng cách từ một điểm tới một đường gấp khúc. */
export const cach = ([x, y], d) => { let m = Infinity; for (let i = 0; i < d.length; i++) { const [a, b] = d[i], [e, f] = d[Math.max(0, i - 1)], u = a - e, w = b - f, k = u || w ? Math.min(1, Math.max(0, ((x - e) * u + (y - f) * w) / (u * u + w * w))) : 0; m = Math.min(m, Math.hypot(x - e - k * u, y - f - k * w)); } return m; };
/** Đoạn phụ nối vào cuối nét, luôn nằm ở phần không vẽ: nới khung bao để Chromium không cắt mép nét đứt sát khung (nét bị mỏng, phẳng ở chỗ chạm khung bao). */
export const DU = "L26 26L-2 -2";
export const daiDu = ([x, y]) => Math.hypot(26 - x, 26 - y) + 28 * Math.SQRT2;
/** Nét né vật: nét d mọc từ điểm đầu, đầu kia luôn dừng cách vật khe đơn vị (tính mép tới mép): vật tới thì nét rút trước, vật đi thì nét mọc theo.
 * M(t): phép dời của nét; vat(t): đường gấp khúc của vật lúc t, day là nửa bề dày nét của vật; dau: đầu nét lúc nghỉ; khe: mép tới mép giữa lượt (lúc nghỉ lấy đúng khe của hình gốc); vẽ nét bằng d + DU. xa(t): không mọc quá đầu nghỉ bao nhiêu; v: tối đa mấy đơn vị mỗi khung hình. */
export const netNe = (dur, { o, d, M, vat, day = 1, dau, khe = 1.2, xa = () => 99, v = 1.7, mep = 7 }) => {
  const P = mauDuong(d), D = [0], n = Math.round(dur * 0.06); for (let i = 1; i < P.length; i++) D.push(D[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
  const L = D.at(-1) + daiDu(P.at(-1)), i0 = P.reduce((m, p, i) => (Math.hypot(p[0] - dau[0], p[1] - dau[1]) < Math.hypot(P[m][0] - dau[0], P[m][1] - dau[1]) ? i : m), 0);
  const ho = (i, t) => cach(M(t)(P[i]), vat(t)) - day - 1, h0 = ho(i0, 0) - 1e-3;
  const S = Array.from({ length: n + 1 }, (_, k) => {
    const t = (dur * k) / n; if (!k || k === n) return D[i0];
    const can = h0 + (Math.min(h0, khe) - h0) * Math.min(1, k / mep, (n - k) / mep), het = Math.min(D.at(-1), D[i0] + xa(t));
    for (let i = 1; i < P.length; i++) { if (D[i] > het) return het; const h = ho(i, t); if (h < can) { const g = ho(i - 1, t); return D[i - 1] + (D[i] - D[i - 1]) * Math.min(1, Math.max(0, (g - can) / (g - h || 1))); } }
    return het;
  });
  const E = S.map((_, i) => Math.min(...S.map((s, j) => s + v * Math.abs(i - j))));
  const dai = (t) => { const x = (t / dur) * n, i = Math.min(n - 1, Math.floor(x)); return E[i] + (E[i + 1] - E[i]) * (x - i); };
  return { kenh: (t) => (1 - dai(t) / L) / 1.01, ngon: (t) => { const s = dai(t), i = Math.max(1, D.findIndex((q) => q >= s)), k = (s - D[i - 1]) / (D[i] - D[i - 1]); return M(t)([P[i - 1][0] + (P[i][0] - P[i - 1][0]) * k, P[i - 1][1] + (P[i][1] - P[i - 1][1]) * k]); }, o };
};
export const yenDong = (dur) => ({ yen: `0L 1, 1L 0, ${dur - 3}L 0, ${dur - 2}L 1`, dong: `0L 0, 1L 1, ${dur - 3}L 1, ${dur - 2}L 0` });
/** Hai bong bóng: sau, truoc là chuyển động của từng cái; viền bong bóng sau luôn né bong bóng trước. */
export const haiBong = (dur, sau, truoc, khe = 1.1) => {
  const S = theo(dur, sau), T = theo(dur, truoc), F = mauDuong(TRUOC, 0.6), op = yenDong(dur);
  const nua = (d, dau) => { const { kenh } = netNe(dur, { d, dau, M: S, vat: (t) => F.map(T(t)), khe }); return { ...khung(dur, sau.o, "sau", (t) => ({ d: kenh(t) })), op: op.dong }; };
  return { sau, truoc, yen: { o: sau.o, up: "sau", op: op.yen }, tren: nua(TREN, [15.9635, 4.3333]), duoi: nua(DUOI, [5.6667, 15.2425]) };
};
const DUR = 900, veSau = (c) => net("yen", YEN, c) + net("tren", chia(TREN + DU), c, AN) + net("duoi", chia(DUOI + DU), c, AN);
export default {
  y: "Bong bóng trước lùi lấy đà rồi trượt chéo lên chen ngang, đè gần kín bong bóng sau, bong bóng sau ngả né ra góc, bong bóng trước trượt về thì bong bóng sau ló lại, chồm qua vai nó rồi ngồi yên",
  spec: spec(DUR, haiBong(DUR,
    { o: "3 17.6667", tx: "160L 0, 355O -.95, 440G -.95, 615O .3, 790G 0", ty: "160L 0, 355O -.9, 440G -.9, 615O -.6, 790G 0", r: "355L 0, 440G 0, 625O 7, 790G -1, 880G 0" },
    { o: "17 18.3333", tx: "135O .5, 160L .5, 355O -2.9, 440G -2.9, 630G .3, 780G 0", ty: "135O .3, 160L .3, 355O -2.9, 440G -2.9, 630G .3, 780G 0", r: "135O 2, 160L 2, 355O -2, 440G -2, 630G 1, 780G 0" },
  ), { tron: true }),
  ve: {
    outline: veSau(1) + net("truoc", TRUOC, 2),
    "outline-duo": mang("truoc", TRUOC, 2, 'opacity=".3"') + veSau(1) + net("truoc", TRUOC),
    fill: veSau(2) + mang("truoc", TRUOCF),
    "fill-duo": khoet(`<path data-part="truoc" fill="#000" stroke="#000" stroke-width="4" stroke-linejoin="round" d="${TRUOCD}"/>`, mang("sau", SAUD, 2, 'opacity=".4"')) + mang("truoc", TRUOCD),
  },
};
