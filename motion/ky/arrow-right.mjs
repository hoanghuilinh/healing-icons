import { spec, track, net, mang, mo, AN } from "./_dung.mjs";
// Gốc của cả họ mũi tên thẳng: arrow-left, arrow-up, arrow-down nhập `muiTen` từ đây và chỉ đưa hướng cùng hình của mình.
// Đầu tên và đuôi thân có quãng đường riêng (đơn vị, dương là đi tới). Thân đổi chiều dài thật nên nét luôn dày 1,5 và đầu nét luôn tròn:
//   ngắn hơn lúc nghỉ: `than` đi theo đầu tên, bớt nét ở phía đuôi bằng d;
//   dài hơn lúc nghỉ: `noi`, ở lại với đuôi và chỉ vẽ đúng phần dài thêm, để hai nét gần như không chồng nhau (chồng dài thì mép nét bị đậm).
const DUR = 800, DAI = 12.5, so = (n) => +n.toFixed(3);
const cong = (e, x) => { const [x1, y1, x2, y2] = e.split(",").map(Number); let a = 0, b = 1; for (let i = 0; i < 30; i++) { const m = (a + b) / 2; if (3 * (1 - m) ** 2 * m * x1 + 3 * (1 - m) * m * m * x2 + m ** 3 < x) a = m; else b = m; } return 3 * (1 - a) ** 2 * a * y1 + 3 * (1 - a) * a * a * y2 + a ** 3; };
const doc = (moc) => { const T = track("t", moc, DUR); return (t) => { if (t <= 0) return T[0][1]; const i = T.findIndex((m) => t <= m[0]), [a, u, e] = T[i - 1], [b, v] = T[i]; return u + (v - u) * (e ? cong(e, (t - a) / (b - a)) : 1); }; };
const DAU = doc("180S -4.5, 205L -4.5, 320S 1.85, 455L 1.85, 720G 0"), DUOI = doc("180S -1.3, 270L -1.3, 445G 3.1, 465L 3.1, 740G 0");
const LUC = Array.from({ length: 94 }, (_, i) => (DUR * i) / 93), ghi = (f) => LUC.map((t) => `${so(t)}L ${so(f(t))}`).join(", ");
const dan = (t) => DAU(t) - DUOI(t);
/** huong: [x, y] của hướng chỉ. goc: đuôi thân lúc nghỉ. than: bản nét rồi bản tô, mỗi bản là [thân vẽ từ đầu tên về đuôi, khúc nối 4,5 đơn vị ở đuôi]. dau: d của đầu tên [nét, tô, tô duo]. */
export const muiTen = (y, [x, z], than, dau) => {
  const di = (f) => ({ ...(x ? { tx: ghi((t) => x * f(t)) } : {}), ...(z ? { ty: ghi((t) => z * f(t)) } : {}) });
  const nua = ([d, n], c) => net("than", d, c) + net("noi", n, c, AN);
  return {
    y,
    // Hai nét của thân ghép lại lúc căng, nên rê chuột lại thì chạy nốt lượt.
    spec: spec(DUR, {
      dau: { o: "9 9", ...di(DAU) },
      than: { o: "9 9", ...di(DAU), d: ghi((t) => Math.max(0, -dan(t)) / DAI / 1.01) },
      noi: { o: "9 9", ...di(DUOI), d: ghi((t) => Math.min(1, 1 - dan(t) / 4.5)), op: "258L 0, 259L 1, 352L 1, 353L 0" },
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
  [["M15.25 9H2.75", "M2.75 9H7.25"], ["M15 9H2.75", "M2.75 9H7.25"]],
  ["M11 4.75L15.25 9L11 13.25", "M11,14c-.192,0-.384-.073-.53-.22-.293-.293-.293-.768,0-1.061l3.72-3.72-3.72-3.72c-.293-.293-.293-.768,0-1.061s.768-.293,1.061,0l4.25,4.25c.293,.293,.293,.768,0,1.061l-4.25,4.25c-.146,.146-.338,.22-.53,.22Z", "M11 14C10.808 14 10.616 13.927 10.47 13.78C10.177 13.487 10.177 13.012 10.47 12.719L14.19 8.99899L10.47 5.279C10.177 4.986 10.177 4.511 10.47 4.218C10.763 3.925 11.238 3.925 11.531 4.218L15.781 8.468C16.074 8.761 16.074 9.236 15.781 9.529L11.531 13.779C11.385 13.925 11.193 13.999 11.001 13.999L11 14Z"],
);
