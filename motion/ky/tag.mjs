import { spec, track, net, mang, khoet, den } from "./_dung.mjs";
const NHAN = "M4.3333 3H10.896C11.6027 3 12.2813 3.2813 12.7813 3.7813L20.448 11.448C21.4893 12.4893 21.4893 14.1773 20.448 15.2187L15.2187 20.448C14.1773 21.4893 12.4893 21.4893 11.448 20.448L3.7813 12.7813C3.2813 12.2813 3 11.6027 3 10.896V4.3333C3 3.5973 3.5973 3 4.3333 3Z", LO = "M8.3333 10C9.2538 10 10 9.2538 10 8.3333C10 7.4129 9.2538 6.6667 8.3333 6.6667C7.4129 6.6667 6.6667 7.4129 6.6667 8.3333C6.6667 9.2538 7.4129 10 8.3333 10Z";
const KHOI = "M13.3333 22.2272C12.3945 22.2272 11.4557 21.8697 10.7409 21.1549L3.0743 13.4883C2.3816 12.7956 2 11.8749 2 10.8959V4.3333C2 3.0469 3.0469 2 4.3333 2H10.8959C11.8751 2 12.7956 2.3815 13.4883 3.0743L21.1549 10.7409C22.5847 12.1707 22.5847 14.4961 21.1549 15.9259L15.9257 21.1551C15.2109 21.8699 14.2721 22.2272 13.3333 22.2272Z";
const DUR = 880, cong = (e, x) => { const [x1, y1, x2, y2] = e.split(",").map(Number); let a = 0, b = 1; for (let i = 0; i < 30; i++) { const m = (a + b) / 2; if (3 * (1 - m) ** 2 * m * x1 + 3 * (1 - m) * m * m * x2 + m ** 3 < x) a = m; else b = m; } return 3 * (1 - a) ** 2 * a * y1 + 3 * (1 - a) * a * a * y2 + a ** 3; };
const doc = (moc) => { const T = track("s", moc, DUR); return (t) => { if (t <= 0) return T[0][1]; const i = T.findIndex((m) => t <= m[0]), [a, u, e] = T[i - 1], [b, v] = T[i]; return u + (v - u) * (e ? cong(e, (t - a) / (b - a)) : 1); }; };
// Nhãn lật quanh trục chéo đi qua lỗ xỏ (từ góc trên trái xuống dưới phải): bề ngang nhìn thấy còn f. Phép co theo trục chéo được đổi ra xoay, nghiêng, co hai trục.
const F = doc("130S 1, 290S .8, 450S 1.03, 620S .93, 800S 1"), LUC = Array.from({ length: 54 }, (_, i) => (DUR * i) / 53), D = 180 / Math.PI;
const ghi = (g) => LUC.map((t) => `${+t.toFixed(2)}L ${g(F(t)).toFixed(4)}`).join(", "), sx = (f) => Math.sqrt((1 + f * f) / 2);
const lat = { r: ghi((f) => Math.atan((1 - f) / (1 + f)) * D), k: ghi((f) => Math.atan((1 - f * f) / (2 * f)) * D), sx: ghi(sx), sy: ghi((f) => f / sx(f)) };
export default {
  y: "Nhãn bị hất ngược lên một chút, văng một cú lớn quanh lỗ xỏ dây vừa văng vừa lật nghiêng mặt, lố qua một lần rồi treo yên",
  spec: spec(DUR, {
    root: { o: "8.3333 8.3333", r: "140O -9, 390G 31, 620G -8, 800G 0" },
    nhan: { o: "8.3333 8.3333", ...lat },
  }),
  ve: {
    outline: net("nhan", NHAN) + mang("nhan", LO, 2),
    "outline-duo": mang("nhan", NHAN, 2, 'opacity=".3"') + net("nhan", NHAN) + mang("nhan", LO),
    fill: khoet(den("nhan", LO), mang("nhan", KHOI)),
    "fill-duo": mang("nhan", KHOI, 2, 'opacity=".4"') + mang("nhan", LO),
  },
};
