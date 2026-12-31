import { spec, track, net, mang } from "./_dung.mjs";
// Máy bay giấy cứng và nhẹ: cả thân giữ nguyên dáng, chỉ có mảnh gấp dưới bụng bị gió kéo. Mảnh gấp trượt song song mép bụng nên luôn dính vào thân.
const DUR = 740, so = (n) => +n.toFixed(3), DO = 180 / Math.PI;
const THAN = "M3.844 9.2467L20.2427 3.3893C20.7267 3.216 21.216 3.6333 21.1227 4.1387L18.1947 19.952C18.1053 20.436 17.5387 20.66 17.1427 20.3667L3.672 10.4093C3.2427 10.092 3.3413 9.4267 3.844 9.2467Z";
const GAP = "M20.7733 3.4253L7.6667 13.3627", DUOI = "M7.6667 13.3627V19.024C7.6667 19.5693 8.2853 19.884 8.7253 19.5627L9.712 18.844";
const KHOI = "M21.548 2.7493a1.68 1.68 0 0 0-1.6413-.3027l-16.3987 5.8573a1.6653 1.6653 0 0 0-.428 2.9107l1.9187 1.4187 4.5507-3.4507a1 1 0 1 1 1.208 1.5947L6.6667 13.8787l2 1.4747 7.884 5.8253a1.6667 1.6667 0 0 0 1.6027.2093c.536-.212.92-.6787 1.0267-1.2467l2.928-15.812a1.6533 1.6533 0 0 0-.5573-1.572Z";
const DUOIF = "M6.6667 13.8787v5.1467a1.6667 1.6667 0 0 0 2.6467 1.348l.9867-.7187a1 1 0 1 0-1.1773-1.6173l-.4573.3333v-3.024L11.2 16.8 10.1333 14.6667 7.4667 13.6Z";
const KHOI2 = "M19.9067 2.448C21.1187 2.0147 22.3387 3.06 22.1067 4.32L19.1787 20.1333C18.9547 21.3427 17.54 21.904 16.548 21.1707L3.0773 11.2133C2.004 10.42 2.2533 8.7547 3.5067 8.3053Z";
const MEP = "M8.6227 15.312L6.664 13.8653L21.5347 2.9333Z", DUOI2 = "M6.6667 13.8667V19.024C6.6667 20.3853 8.2133 21.1733 9.3147 20.3707L12.4067 18.1093Z";
const cong = (e, x) => { const [x1, y1, x2, y2] = e.split(",").map(Number); let a = 0, b = 1; for (let i = 0; i < 30; i++) { const m = (a + b) / 2; if (3 * (1 - m) ** 2 * m * x1 + 3 * (1 - m) * m * m * x2 + m ** 3 < x) a = m; else b = m; } return 3 * (1 - a) ** 2 * a * y1 + 3 * (1 - a) * a * a * y2 + a ** 3; };
// Trượt theo mép bụng: dương là bị kéo về phía đuôi.
const TRUOT = track("keo", "150G -.1, 300F .26, 450O -.22, 600G .07, 710G 0", DUR);
const keo = (t) => { if (t <= 0) return 0; const i = TRUOT.findIndex((m) => t <= m[0]), [a, u, e] = TRUOT[i - 1], [b, v] = TRUOT[i]; return u + (v - u) * (e ? cong(e, (t - a) / (b - a)) : 1); };
const LUC = Array.from({ length: 47 }, (_, i) => (DUR * i) / 46), BUNG = Math.atan2(7.468, 10.103);
const tach = (g) => { const c = Math.cos(BUNG), s = Math.sin(BUNG), m = [1 + g * c * s, g * s * s, -g * c * c, 1 - g * s * c], sx = Math.hypot(m[0], m[1]), sy = 1 / sx; return { r: Math.atan2(m[1], m[0]) * DO, k: Math.atan2(m[0] * m[2] + m[1] * m[3], sx * sy) * DO, sx, sy }; };
const ghi = (k) => LUC.map((t) => `${so(t)}L ${so(tach(keo(t))[k])}`).join(", ");
export default {
  y: "Máy bay giấy lùi lại ngóc mũi, phóng vụt theo đường bay rồi phanh gấp, mũi chúi đuôi hất lên và lướt về thăng bằng",
  spec: spec(DUR, {
    root: { o: "18 6.4", tx: "150G -2.4, 310F 1.4667, 500G -.4, 680G 0", ty: "150G 1.4933, 310F -1.9333, 500G .3333, 680G 0", r: "150G -9.5, 310F -3, 430O 12, 600G -2.5, 710G 0" },
    duoi: { o: "7.6667 14.6133", r: ghi("r"), k: ghi("k"), sx: ghi("sx"), sy: ghi("sy") },
  }),
  ve: {
    outline: net("duoi", DUOI, 2) + net("than", GAP, 2) + net("than", THAN),
    "outline-duo": mang("than", THAN, 2, 'opacity=".3"') + net("duoi", DUOI) + net("than", GAP) + net("than", THAN),
    fill: mang("duoi", DUOIF) + mang("than", KHOI),
    "fill-duo": mang("than", KHOI2, 2, 'opacity=".4"') + mang("than", MEP) + mang("duoi", DUOI2),
  },
};
