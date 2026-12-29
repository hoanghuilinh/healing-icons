import { spec, track, net, mang } from "./_dung.mjs";
// Máy bay giấy cứng và nhẹ: cả thân giữ nguyên dáng, chỉ có mảnh gấp dưới bụng bị gió kéo. Mảnh gấp trượt song song mép bụng nên luôn dính vào thân.
const DUR = 740, so = (n) => +n.toFixed(3), DO = 180 / Math.PI;
const THAN = "M2.883 6.935L15.182 2.542C15.545 2.412 15.912 2.725 15.842 3.104L13.646 14.964C13.579 15.327 13.154 15.495 12.857 15.275L2.754 7.807C2.432 7.569 2.506 7.07 2.883 6.935Z";
const GAP = "M15.58 2.569L5.75 10.022", DUOI = "M5.75 10.022V14.268C5.75 14.677 6.214 14.913 6.544 14.672L7.284 14.133";
const KHOI = "M16.161 2.062a1.26 1.26 0 0 0-1.231-.227l-12.299 4.393a1.249 1.249 0 0 0-.321 2.183l1.439 1.064 3.413-2.588a.75.75 0 1 1 .906 1.196L5 10.409l1.5 1.106 5.913 4.369a1.25 1.25 0 0 0 1.202.157c.402-.159.69-.509.77-.935l2.196-11.859a1.24 1.24 0 0 0-.418-1.179Z";
const DUOIF = "M5 10.409v3.86a1.25 1.25 0 0 0 1.985 1.011l.74-.539a.75.75 0 1 0-.883-1.213l-.343.25v-2.268L8.4 12.6 7.6 11 5.6 10.2Z";
const KHOI2 = "M14.93 1.836C15.839 1.511 16.754 2.295 16.58 3.24L14.384 15.1C14.216 16.007 13.155 16.428 12.411 15.878L2.308 8.41C1.503 7.815 1.69 6.566 2.63 6.229Z";
const MEP = "M6.467 11.484L4.998 10.399L16.151 2.2Z", DUOI2 = "M5 10.4V14.268C5 15.289 6.16 15.88 6.986 15.278L9.305 13.582Z";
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
    root: { o: "13.5 4.8", tx: "150G -1.8, 310F 1.1, 500G -.3, 680G 0", ty: "150G 1.12, 310F -1.45, 500G .25, 680G 0", r: "150G -9.5, 310F -3, 430O 12, 600G -2.5, 710G 0" },
    duoi: { o: "5.75 10.96", r: ghi("r"), k: ghi("k"), sx: ghi("sx"), sy: ghi("sy") },
  }),
  ve: {
    outline: net("duoi", DUOI, 2) + net("than", GAP, 2) + net("than", THAN),
    "outline-duo": mang("than", THAN, 2, 'opacity=".3"') + net("duoi", DUOI) + net("than", GAP) + net("than", THAN),
    fill: mang("duoi", DUOIF) + mang("than", KHOI),
    "fill-duo": mang("than", KHOI2, 2, 'opacity=".4"') + mang("than", MEP) + mang("duoi", DUOI2),
  },
};
