import { spec, track, net, mang, mo, AN } from "./_dung.mjs";
// Gốc của cả họ mũi tên thẳng: arrow-left, arrow-up, arrow-down nhập `muiTen` từ đây và chỉ đưa hướng cùng hình của mình.
// Đầu tên và đuôi thân có quãng đường riêng (đơn vị, dương là đi tới). Thân đổi chiều dài thật nên nét luôn dày 1,5 và đầu nét luôn tròn:
//   lúc động chỉ dùng `noi`: một nét liền dài hơn thân 4,5 đơn vị ở phía đuôi, bớt đuôi bằng d nên không có chỗ chồng, mép không bị đậm;
//   `than` là thân lúc nghỉ, chỉ hiện khi đứng yên.
const DUR = 800, DAI = 12.5, THEM = 4.5, so = (n) => +n.toFixed(3);
const cong = (e, x) => { const [x1, y1, x2, y2] = e.split(",").map(Number); let a = 0, b = 1; for (let i = 0; i < 30; i++) { const m = (a + b) / 2; if (3 * (1 - m) ** 2 * m * x1 + 3 * (1 - m) * m * m * x2 + m ** 3 < x) a = m; else b = m; } return 3 * (1 - a) ** 2 * a * y1 + 3 * (1 - a) * a * a * y2 + a ** 3; };
const doc = (moc) => { const T = track("t", moc, DUR); return (t) => { if (t <= 0) return T[0][1]; const i = T.findIndex((m) => t <= m[0]), [a, u, e] = T[i - 1], [b, v] = T[i]; return u + (v - u) * (e ? cong(e, (t - a) / (b - a)) : 1); }; };
const DAU = doc("180S -3.9, 205L -3.9, 320S 1.85, 455L 1.85, 720G 0"), DUOI = doc("180S -1.3, 270L -1.3, 445G 3.1, 465L 3.1, 740G 0");
const LUC = Array.from({ length: 94 }, (_, i) => (DUR * i) / 93), ghi = (f) => LUC.map((t) => `${so(t)}L ${so(f(t))}`).join(", ");
const dan = (t) => DAU(t) - DUOI(t);
/** Thân dài thêm về phía đuôi, tổng dài đúng DAI + THEM kể cả khi thân bản tô bắt đầu lùi vào 0,25 (gấp lại một khúc trong bề dày nét). */
const keoDai = (d, [x, z]) => {
  const m = /^M([\d.]+) ([\d.]+)([HV])([\d.]+)$/.exec(d), ngang = m[3] === "H", dau = +(ngang ? m[1] : m[2]), duoi = +m[4], h = ngang ? x : z;
  const thieu = so(DAI - Math.abs(dau - duoi));
  return `M${m[1]} ${m[2]}${thieu ? `${m[3]}${so(dau - h * thieu / 2)}${m[3]}${dau}` : ""}${m[3]}${so(duoi - h * THEM)}`;
};
/** huong: [x, y] của hướng chỉ. goc: đuôi thân lúc nghỉ. than: bản nét rồi bản tô, mỗi bản là [thân vẽ từ đầu tên về đuôi]. dau: d của đầu tên [nét, tô, tô duo]. */
export const muiTen = (y, [x, z], than, dau) => {
  const di = (f) => ({ ...(x ? { tx: ghi((t) => x * f(t)) } : {}), ...(z ? { ty: ghi((t) => z * f(t)) } : {}) });
  const nua = ([d], c) => net("than", d, c) + net("noi", keoDai(d, [x, z]), c, AN);
  return {
    y,
    // Thân đổi giữa hai nét lúc bắt đầu và kết thúc, nên rê chuột lại thì chạy nốt lượt.
    spec: spec(DUR, {
      dau: { o: "9 9", ...di(DAU) },
      than: { o: "9 9", op: "0L 0" },
      noi: { o: "9 9", ...di(DAU), d: ghi((t) => (1 - (DAI + dan(t)) / (DAI + THEM)) / 1.01), op: "0L 1" },
    }, { tron: true }),
    ve: {
      outline: nua(than[0], 2) + net("dau", dau[0]),
      "outline-duo": nua(than[0], 1) + net("dau", dau[0]),
      fill: nua(than[1], 2) + mang("dau", dau[1]),
      "fill-duo": mo(0.4, nua(than[1], 2)) + mang("dau", dau[2]),
    },
  };
};
export default muiTen(
  "Mũi tên nén lại lùi về sau như cung kéo, đầu tên phóng sang phải trước, thân căng dài, đuôi đuổi kịp rồi cả hai trượt về",
  [1, 0],
  [["M15.25 9H2.75"], ["M15 9H2.75"]],
  ["M11 4.75L15.25 9L11 13.25", "M11,14c-.192,0-.384-.073-.53-.22-.293-.293-.293-.768,0-1.061l3.72-3.72-3.72-3.72c-.293-.293-.293-.768,0-1.061s.768-.293,1.061,0l4.25,4.25c.293,.293,.293,.768,0,1.061l-4.25,4.25c-.146,.146-.338,.22-.53,.22Z", "M11 14C10.808 14 10.616 13.927 10.47 13.78C10.177 13.487 10.177 13.012 10.47 12.719L14.19 8.99899L10.47 5.279C10.177 4.986 10.177 4.511 10.47 4.218C10.763 3.925 11.238 3.925 11.531 4.218L15.781 8.468C16.074 8.761 16.074 9.236 15.781 9.529L11.531 13.779C11.385 13.925 11.193 13.999 11.001 13.999L11 14Z"],
);
