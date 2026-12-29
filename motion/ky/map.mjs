import { spec, track, net, mang, mo, AN } from "./_dung.mjs";
// Bản đồ gập ba: bốn cạnh dọc (mép trái, hai nếp gấp, mép phải) chỉ dịch chỗ, các đoạn trên dưới xoay và co theo chiều dài
// của chính nó. Không nét nào bị co bề dày. Mọi thứ tính từ độ gập của từng tấm (0 mở, 1 gập, âm là căng quá).
const DUR = 900, DO = 180 / Math.PI, so = (n) => +n.toFixed(3);
const GAP = [
  track("a", "200G 1, 240L 1, 430O -.2, 640G .05, 780G 0", DUR),
  track("b", "215G 1, 265L 1, 460O -.2, 660G .05, 800G 0", DUR),
  track("c", "230G 1, 290L 1, 490O -.2, 680G .05, 820G 0", DUR),
];
const cong = (e, x) => { const [x1, y1, x2, y2] = e.split(",").map(Number); let a = 0, b = 1; for (let i = 0; i < 30; i++) { const m = (a + b) / 2; if (3 * (1 - m) ** 2 * m * x1 + 3 * (1 - m) * m * m * x2 + m ** 3 < x) a = m; else b = m; } return 3 * (1 - a) ** 2 * a * y1 + 3 * (1 - a) * a * a * y2 + a ** 3; };
const tai = (T, t) => { if (t <= 0) return 0; const i = T.findIndex((m) => t <= m[0]), [a, u, e] = T[i - 1], [b, v] = T[i]; return u + (v - u) * (e ? cong(e, (t - a) / (b - a)) : 1); };
// Bốn cạnh dọc lúc nghỉ: hoành độ, và độ cao của mép trên tại đó.
const X = [1.75, 6.25, 11.75, 16.25], Y = [3.75, 2.792, 4.708, 3.75], HEP = [0.38, 0.4, 0.38], DOC = [0.12, 0.4, 0.12];
const dang = (t) => {
  const f = GAP.map((T) => tai(T, t)), w = f.map((g, i) => (X[i + 1] - X[i]) * (1 - HEP[i] * g)), h = f.map((g, i) => (Y[i + 1] - Y[i]) * (1 + DOC[i] * g));
  const x = [9 - (w[0] + w[1] + w[2]) / 2]; w.forEach((k) => x.push(x.at(-1) + k));
  const y1 = (Y[1] + Y[2]) / 2 - h[1] / 2, y = [y1 - h[0], y1, y1 + h[1], y1 + h[1] + h[2]];
  return { x, y, dx: x.map((v, i) => v - X[i]), dy: y.map((v, i) => v - Y[i]) };
};
const LUC = Array.from({ length: 55 }, (_, i) => (DUR * i) / 54), HINH = LUC.map(dang);
const HIEN = `0L 1, ${DUR - 1.2}L 1, ${DUR - 0.6}L 0`;
const ghi = (o, f) => { const v = HINH.map(f); return { o: o.join(" "), op: HIEN, ...Object.fromEntries(Object.keys(v[0]).map((k) => [k, LUC.map((t, i) => `${so(t)}L ${so(v[i][k])}`).join(", ")])) }; };
const doc = (i) => ghi([9, 9], (g) => ({ tx: g.dx[i], ty: g.dy[i] }));
/** Đoạn thẳng a (đi theo cạnh i) tới b (đi theo cạnh i + 1), vẽ nằm ngang từ a (ngang) rồi mới xoay: co đúng dọc theo nét nên bề dày giữ nguyên. */
const ngang = (a, b) => `M${a}h${so(Math.hypot(b[0] - a[0], b[1] - a[1]))}`;
const doan = (a, b, i) => ghi(a, (g) => {
  const u = [b[0] - a[0], b[1] - a[1]], v = [u[0] + g.dx[i + 1] - g.dx[i], u[1] + g.dy[i + 1] - g.dy[i]];
  return { tx: g.dx[i], ty: g.dy[i], r: Math.atan2(v[1], v[0]) * DO, sx: Math.hypot(...v) / Math.hypot(...u) };
});
/** Tấm i, mép trái ở xa, mép phải ở xb (lúc nghỉ), cách hai cạnh dọc một khoảng giữ nguyên nên khe luôn đều. Cạnh đứng vẫn đứng. */
const tam = (i, xa, xb) => ghi([xa, 9], (g) => {
  const na = xa + g.dx[i], nb = xb + g.dx[i + 1], s0 = (Y[i + 1] - Y[i]) / (X[i + 1] - X[i]), s1 = (g.y[i + 1] - g.y[i]) / (g.x[i + 1] - g.x[i]);
  const lech = (x, n) => g.y[i] + (n - g.x[i]) * s1 - (Y[i] + (x - X[i]) * s0), da = lech(xa, na), db = lech(xb, nb);
  const c = (nb - na) / (xb - xa), e = (db - da) / (xb - xa), r = Math.atan2(e, c) * DO, sx = Math.hypot(c, e);
  return { tx: na - xa, ty: da, r, k: r, sx, sy: c / sx };
});
const P = [[2.533, 3.576], [6.25, 2.792], [11.75, 4.708], [15.033, 4.02]], Q = [[2.967, 13.98], [6.25, 13.292], [11.75, 15.208], [15.467, 14.424]];
const NEP = ["M6.25 2.792V13.292", "M11.75 4.708V15.208"], VIEN = "M2.533 3.576L5.965 2.813C6.151 2.772 6.345 2.784 6.524 2.849L11.476 4.65C11.655 4.715 11.849 4.728 12.035 4.686L15.033 4.02C15.658 3.881 16.25 4.356 16.25 4.996V13.448C16.25 13.917 15.924 14.323 15.467 14.424L12.035 15.187C11.849 15.228 11.655 15.216 11.476 15.151L6.524 13.35C6.345 13.285 6.151 13.272 5.965 13.314L2.967 13.98C2.342 14.119 1.75 13.644 1.75 13.004V4.552C1.75 4.083 2.076 3.677 2.533 3.576Z";
const BEN = ["M2.533 3.576C2.076 3.677 1.75 4.083 1.75 4.552V13.004C1.75 13.644 2.342 14.119 2.967 13.98", "M15.033 4.02C15.658 3.881 16.25 4.356 16.25 4.996V13.448C16.25 13.917 15.924 14.323 15.467 14.424"];
const NEN = ["M6.25 2.75L2.533 3.576C2.076 3.677 1.75 4.083 1.75 4.552V13.004C1.75 13.644 2.342 14.119 2.967 13.98L6.25 13.25Z", "M11.75 4.75L15.033 4.02C15.658 3.881 16.25 4.356 16.25 4.996V13.448C16.25 13.917 15.924 14.323 15.467 14.424L11.75 15.25Z"];
const NENY = "M6.25 2.79144C6.15493 2.78511 6.05895 2.79229 5.965 2.813L2.533 3.576C2.076 3.677 1.75 4.083 1.75 4.552V13.004C1.75 13.644 2.342 14.119 2.967 13.98L5.965 13.314C6.05895 13.2928 6.15493 13.2856 6.25 13.2921V2.79144ZM11.75 15.2086C11.8451 15.2149 11.9411 15.2077 12.035 15.187L15.467 14.424C15.924 14.323 16.25 13.917 16.25 13.448V4.996C16.25 4.356 15.658 3.881 15.033 4.02L12.035 4.686C11.9411 4.70722 11.8451 4.7144 11.75 4.70794V15.2086Z";
const TF = ["M5.5,2.149l-3.129,.695c-.807,.179-1.371,.882-1.371,1.708V13.003c0,.534,.239,1.031,.655,1.365s.953,.46,1.475,.343l2.371-.526V2.149Z", "M11 3.679 7 2.224 7 14.321 11 15.776Z", "M16.345,3.632c-.416-.334-.953-.46-1.475-.343l-2.371,.526V15.851l3.129-.695c.807-.179,1.371-.882,1.371-1.708V4.997c0-.534-.239-1.031-.655-1.365Z"];
const TD = ["M6.18848 2.03922C6.05932 2.03883 5.93021 2.05266 5.80355 2.08058L2.37062 2.84379C1.56982 3.02102 1 3.73186 1 4.552V13.004C1 14.1237 2.03642 14.9552 3.12983 14.7121L6.1302 14.0456C6.14903 14.0413 6.16863 14.0394 6.18848 14.0399V2.03922Z", "M11.818 3.9602V15.9608C11.6158 15.9609 11.4133 15.9262 11.22 15.856L6.268 14.055C6.24185 14.0455 6.21494 14.0406 6.18848 14.0399V2.03922C6.38856 2.03983 6.58873 2.07459 6.77998 2.14404L11.732 3.94503C11.7603 3.95529 11.7895 3.96025 11.818 3.9602Z", "M11.818 3.9602V15.9608C11.945 15.9607 12.0719 15.9469 12.1964 15.9194L15.6294 15.1562C16.4301 14.979 17 14.2681 17 13.448V4.996C17 3.87625 15.9636 3.04484 14.8702 3.2879L11.8698 3.95443C11.853 3.95822 11.8356 3.96017 11.818 3.9602Z"];
const canh = () => P.slice(0, 3).map((p, i) => net("tr" + i, ngang(p, P[i + 1]), 1, AN) + net("du" + i, ngang(Q[i], Q[i + 1]), 1, AN)).join("") + net("c0", BEN[0], 1, AN) + net("c3", BEN[1], 1, AN);
const nep = (c) => net("yen", NEP[0], c) + net("yen", NEP[1], c) + net("c1", NEP[0], c, AN) + net("c2", NEP[1], c, AN);
export default {
  y: "Bản đồ gập ba tấm lại như quạt rồi giật mở ra lần lượt từ trái sang phải, căng phẳng quá một chút và chùng về",
  spec: spec(DUR, {
    yen: { o: "9 9", op: `0L 0, ${DUR - 1.2}L 0, ${DUR - 0.6}L 1` },
    ...Object.fromEntries([0, 1, 2, 3].map((i) => ["c" + i, doc(i)])),
    ...Object.fromEntries([0, 1, 2].flatMap((i) => [["tr" + i, doan(P[i], P[i + 1], i)], ["du" + i, doan(Q[i], Q[i + 1], i)]])),
    n0: tam(0, 1.75, 6.25), n2: tam(2, 11.75, 16.25), f0: tam(0, 1, 5.5), f1: tam(1, 7, 11), f2: tam(2, 12.5, 17),
    d0: tam(0, 1, 6.188), d1: tam(1, 6.188, 11.818), d2: tam(2, 11.818, 17),
  }, { tron: true }),
  ve: {
    outline: nep(2) + net("yen", VIEN) + canh(),
    "outline-duo": mo(0.3, mang("yen", NENY, 2), mang("n0", NEN[0], 2, AN), mang("n2", NEN[1], 2, AN)) + nep(1) + net("yen", VIEN) + canh(),
    fill: [1, 2, 1].map((c, i) => mang("yen", TF[i], c) + mang("f" + i, TF[i], c, AN)).join(""),
    // 0,4 = 0,2 phủ thêm 0,25: ba tấm chung một lớp nền nên chỗ nối không hở sọc.
    "fill-duo": mang("yen", TD[1], 2, 'opacity=".2"') + mo(0.4, mang("yen", TD[0] + TD[2], 2)) + mo(0.2, ...[0, 1, 2].map((i) => mang("d" + i, TD[i], 2, AN))) + mo(0.25, mang("d0", TD[0], 2, AN), mang("d2", TD[2], 2, AN)),
  },
};
