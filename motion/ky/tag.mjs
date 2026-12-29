import { spec, track, net, mang, khoet, den } from "./_dung.mjs";
const NHAN = "M3.25 2.25H8.172C8.702 2.25 9.211 2.461 9.586 2.836L15.336 8.586C16.117 9.367 16.117 10.633 15.336 11.414L11.414 15.336C10.633 16.117 9.367 16.117 8.586 15.336L2.836 9.586C2.461 9.211 2.25 8.702 2.25 8.172V3.25C2.25 2.698 2.698 2.25 3.25 2.25Z", LO = "M6.25 7.5C6.94036 7.5 7.5 6.94036 7.5 6.25C7.5 5.55964 6.94036 5 6.25 5C5.55964 5 5 5.55964 5 6.25C5 6.94036 5.55964 7.5 6.25 7.5Z";
const KHOI = "M10 16.6704C9.2959 16.6704 8.5918 16.4023 8.0557 15.8662L2.3057 10.1162C1.7862 9.5967 1.5 8.90621 1.5 8.17191V3.25C1.5 2.2852 2.2852 1.5 3.25 1.5H8.1719C8.9063 1.5 9.5967 1.78609 10.1162 2.30569L15.8662 8.05569C16.9385 9.12799 16.9385 10.8721 15.8662 11.9444L11.9443 15.8663C11.4082 16.4024 10.7041 16.6704 10 16.6704Z";
const DUR = 880, cong = (e, x) => { const [x1, y1, x2, y2] = e.split(",").map(Number); let a = 0, b = 1; for (let i = 0; i < 30; i++) { const m = (a + b) / 2; if (3 * (1 - m) ** 2 * m * x1 + 3 * (1 - m) * m * m * x2 + m ** 3 < x) a = m; else b = m; } return 3 * (1 - a) ** 2 * a * y1 + 3 * (1 - a) * a * a * y2 + a ** 3; };
const doc = (moc) => { const T = track("s", moc, DUR); return (t) => { if (t <= 0) return T[0][1]; const i = T.findIndex((m) => t <= m[0]), [a, u, e] = T[i - 1], [b, v] = T[i]; return u + (v - u) * (e ? cong(e, (t - a) / (b - a)) : 1); }; };
// Nhãn lật quanh trục chéo đi qua lỗ xỏ (từ góc trên trái xuống dưới phải): bề ngang nhìn thấy còn f. Phép co theo trục chéo được đổi ra xoay, nghiêng, co hai trục.
const F = doc("130S 1, 290S .8, 450S 1.03, 620S .93, 800S 1"), LUC = Array.from({ length: 54 }, (_, i) => (DUR * i) / 53), D = 180 / Math.PI;
const ghi = (g) => LUC.map((t) => `${+t.toFixed(2)}L ${g(F(t)).toFixed(4)}`).join(", "), sx = (f) => Math.sqrt((1 + f * f) / 2);
const lat = { r: ghi((f) => Math.atan((1 - f) / (1 + f)) * D), k: ghi((f) => Math.atan((1 - f * f) / (2 * f)) * D), sx: ghi(sx), sy: ghi((f) => f / sx(f)) };
export default {
  y: "Nhãn bị hất ngược lên một chút, văng một cú lớn quanh lỗ xỏ dây vừa văng vừa lật nghiêng mặt, lố qua một lần rồi treo yên",
  spec: spec(DUR, {
    root: { o: "6.25 6.25", r: "140O -9, 390G 31, 620G -8, 800G 0" },
    nhan: { o: "6.25 6.25", ...lat },
  }),
  ve: {
    outline: net("nhan", NHAN) + mang("nhan", LO, 2),
    "outline-duo": mang("nhan", NHAN, 2, 'opacity=".3"') + net("nhan", NHAN) + mang("nhan", LO),
    fill: khoet(den("nhan", LO), mang("nhan", KHOI)),
    "fill-duo": mang("nhan", KHOI, 2, 'opacity=".4"') + mang("nhan", LO),
  },
};
