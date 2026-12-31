import { spec, track, net, mang, mo, AN } from "./_dung.mjs";
// Gốc của cả họ mũi tên thẳng: arrow-left, arrow-up, arrow-down nhập `muiTen` từ đây và chỉ đưa hướng cùng hình của mình.
// Đầu tên và đuôi thân có quãng đường riêng (đơn vị, dương là đi tới). Thân đổi chiều dài thật nên nét luôn dày 1,5 và đầu nét luôn tròn:
//   lúc động chỉ dùng `noi`: một nét liền dài hơn thân 4,5 đơn vị ở phía đuôi, bớt đuôi bằng d nên không có chỗ chồng, mép không bị đậm;
//   `than` là thân lúc nghỉ, chỉ hiện khi đứng yên.
const DUR = 800, DAI = 16.6667, THEM = 6, so = (n) => +n.toFixed(3);
const cong = (e, x) => { const [x1, y1, x2, y2] = e.split(",").map(Number); let a = 0, b = 1; for (let i = 0; i < 30; i++) { const m = (a + b) / 2; if (3 * (1 - m) ** 2 * m * x1 + 3 * (1 - m) * m * m * x2 + m ** 3 < x) a = m; else b = m; } return 3 * (1 - a) ** 2 * a * y1 + 3 * (1 - a) * a * a * y2 + a ** 3; };
const doc = (moc) => { const T = track("t", moc, DUR); return (t) => { if (t <= 0) return T[0][1]; const i = T.findIndex((m) => t <= m[0]), [a, u, e] = T[i - 1], [b, v] = T[i]; return u + (v - u) * (e ? cong(e, (t - a) / (b - a)) : 1); }; };
const DAU = doc("180S -5.2, 205L -5.2, 320S 2.4667, 455L 2.4667, 720G 0"), DUOI = doc("180S -1.7333, 270L -1.7333, 445G 4.1333, 465L 4.1333, 740G 0");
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
      dau: { o: "12 12", ...di(DAU) },
      than: { o: "12 12", op: "0L 0" },
      noi: { o: "12 12", ...di(DAU), d: ghi((t) => (1 - (DAI + dan(t)) / (DAI + THEM)) / 1.01), op: "0L 1" },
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
  [["M20.3333 12H3.6667"], ["M20 12H3.6667"]],
  ["M14.6667 6.3333L20.3333 12L14.6667 17.6667", "M14.6667,18.6667c-.256,0-.512-.0973-.7067-.2933-.3907-.3907-.3907-1.024,0-1.4147l4.96-4.96-4.96-4.96c-.3907-.3907-.3907-1.024,0-1.4147s1.024-.3907,1.4147,0l5.6667,5.6667c.3907,.3907,.3907,1.024,0,1.4147l-5.6667,5.6667c-.1947,.1947-.4507,.2933-.7067,.2933Z", "M14.6667 18.6667C14.4107 18.6667 14.1547 18.5693 13.96 18.3733C13.5693 17.9827 13.5693 17.3493 13.96 16.9587L18.92 11.9987L13.96 7.0387C13.5693 6.648 13.5693 6.0147 13.96 5.624C14.3507 5.2333 14.984 5.2333 15.3747 5.624L21.0413 11.2907C21.432 11.6813 21.432 12.3147 21.0413 12.7053L15.3747 18.372C15.18 18.5667 14.924 18.6653 14.668 18.6653L14.6667 18.6667Z"],
);
