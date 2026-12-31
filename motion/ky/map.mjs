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
const X = [2.3333, 8.3333, 15.6667, 21.6667], Y = [5, 3.7227, 6.2773, 5], HEP = [0.38, 0.4, 0.38], DOC = [0.12, 0.4, 0.12];
const dang = (t) => {
  const f = GAP.map((T) => tai(T, t)), w = f.map((g, i) => (X[i + 1] - X[i]) * (1 - HEP[i] * g)), h = f.map((g, i) => (Y[i + 1] - Y[i]) * (1 + DOC[i] * g));
  const x = [12 - (w[0] + w[1] + w[2]) / 2]; w.forEach((k) => x.push(x.at(-1) + k));
  const y1 = (Y[1] + Y[2]) / 2 - h[1] / 2, y = [y1 - h[0], y1, y1 + h[1], y1 + h[1] + h[2]];
  return { x, y, dx: x.map((v, i) => v - X[i]), dy: y.map((v, i) => v - Y[i]) };
};
const LUC = Array.from({ length: 55 }, (_, i) => (DUR * i) / 54), HINH = LUC.map(dang);
const HIEN = `0L 1, ${DUR - 1.2}L 1, ${DUR - 0.6}L 0`;
const ghi = (o, f) => { const v = HINH.map(f); return { o: o.join(" "), op: HIEN, ...Object.fromEntries(Object.keys(v[0]).map((k) => [k, LUC.map((t, i) => `${so(t)}L ${so(v[i][k])}`).join(", ")])) }; };
const doc = (i) => ghi([12, 12], (g) => ({ tx: g.dx[i], ty: g.dy[i] }));
/** Đoạn thẳng a (đi theo cạnh i) tới b (đi theo cạnh i + 1), vẽ nằm ngang từ a (ngang) rồi mới xoay: co đúng dọc theo nét nên bề dày giữ nguyên. */
const ngang = (a, b) => `M${a}h${so(Math.hypot(b[0] - a[0], b[1] - a[1]))}`;
const doan = (a, b, i) => ghi(a, (g) => {
  const u = [b[0] - a[0], b[1] - a[1]], v = [u[0] + g.dx[i + 1] - g.dx[i], u[1] + g.dy[i + 1] - g.dy[i]];
  return { tx: g.dx[i], ty: g.dy[i], r: Math.atan2(v[1], v[0]) * DO, sx: Math.hypot(...v) / Math.hypot(...u) };
});
/** Tấm i, mép trái ở xa, mép phải ở xb (lúc nghỉ), cách hai cạnh dọc một khoảng giữ nguyên nên khe luôn đều. Cạnh đứng vẫn đứng. */
const tam = (i, xa, xb) => ghi([xa, 12], (g) => {
  const na = xa + g.dx[i], nb = xb + g.dx[i + 1], s0 = (Y[i + 1] - Y[i]) / (X[i + 1] - X[i]), s1 = (g.y[i + 1] - g.y[i]) / (g.x[i + 1] - g.x[i]);
  const lech = (x, n) => g.y[i] + (n - g.x[i]) * s1 - (Y[i] + (x - X[i]) * s0), da = lech(xa, na), db = lech(xb, nb);
  const c = (nb - na) / (xb - xa), e = (db - da) / (xb - xa), r = Math.atan2(e, c) * DO, sx = Math.hypot(c, e);
  return { tx: na - xa, ty: da, r, k: r, sx, sy: c / sx };
});
const P = [[3.3773, 4.768], [8.3333, 3.7227], [15.6667, 6.2773], [20.044, 5.36]], Q = [[3.956, 18.64], [8.3333, 17.7227], [15.6667, 20.2773], [20.6227, 19.232]];
const NEP = ["M8.3333 3.7227V17.7227", "M15.6667 6.2773V20.2773"], VIEN = "M3.3773 4.768L7.9533 3.7507C8.2013 3.696 8.46 3.712 8.6987 3.7987L15.3013 6.2C15.54 6.2867 15.7987 6.304 16.0467 6.248L20.044 5.36C20.8773 5.1747 21.6667 5.808 21.6667 6.6613V17.9307C21.6667 18.556 21.232 19.0973 20.6227 19.232L16.0467 20.2493C15.7987 20.304 15.54 20.288 15.3013 20.2013L8.6987 17.8C8.46 17.7133 8.2013 17.696 7.9533 17.752L3.956 18.64C3.1227 18.8253 2.3333 18.192 2.3333 17.3387V6.0693C2.3333 5.444 2.768 4.9027 3.3773 4.768Z";
const BEN = ["M3.3773 4.768C2.768 4.9027 2.3333 5.444 2.3333 6.0693V17.3387C2.3333 18.192 3.1227 18.8253 3.956 18.64", "M20.044 5.36C20.8773 5.1747 21.6667 5.808 21.6667 6.6613V17.9307C21.6667 18.556 21.232 19.0973 20.6227 19.232"];
const NEN = ["M8.3333 3.6667L3.3773 4.768C2.768 4.9027 2.3333 5.444 2.3333 6.0693V17.3387C2.3333 18.192 3.1227 18.8253 3.956 18.64L8.3333 17.6667Z", "M15.6667 6.3333L20.044 5.36C20.8773 5.1747 21.6667 5.808 21.6667 6.6613V17.9307C21.6667 18.556 21.232 19.0973 20.6227 19.232L15.6667 20.3333Z"];
const NENY = "M8.3333 3.7219C8.2066 3.7135 8.0786 3.7231 7.9533 3.7507L3.3773 4.768C2.768 4.9027 2.3333 5.444 2.3333 6.0693V17.3387C2.3333 18.192 3.1227 18.8253 3.956 18.64L7.9533 17.752C8.0786 17.7237 8.2066 17.7141 8.3333 17.7228V3.7219ZM15.6667 20.2781C15.7935 20.2865 15.9215 20.2769 16.0467 20.2493L20.6227 19.232C21.232 19.0973 21.6667 18.556 21.6667 17.9307V6.6613C21.6667 5.808 20.8773 5.1747 20.044 5.36L16.0467 6.248C15.9215 6.2763 15.7935 6.2859 15.6667 6.2773V20.2781Z";
const TF = ["M7.3333,2.8653l-4.172,.9267c-1.076,.2387-1.828,1.176-1.828,2.2773V17.3373c0,.712,.3187,1.3747,.8733,1.82s1.2707,.6133,1.9667,.4573l3.1613-.7013V2.8653Z", "M14.6667 4.9053 9.3333 2.9653 9.3333 19.0947 14.6667 21.0347Z", "M21.7933,4.8427c-.5547-.4453-1.2707-.6133-1.9667-.4573l-3.1613,.7013V21.1347l4.172-.9267c1.076-.2387,1.828-1.176,1.828-2.2773V6.6627c0-.712-.3187-1.3747-.8733-1.82Z"];
const TD = ["M8.2513 2.719C8.0791 2.7184 7.9069 2.7369 7.7381 2.7741L3.1608 3.7917C2.0931 4.028 1.3333 4.9758 1.3333 6.0693V17.3387C1.3333 18.8316 2.7152 19.9403 4.1731 19.6161L8.1736 18.7275C8.1987 18.7217 8.2248 18.7192 8.2513 18.7199V2.719Z", "M15.7573 5.2803V21.2811C15.4877 21.2812 15.2177 21.2349 14.96 21.1413L8.3573 18.74C8.3225 18.7273 8.2866 18.7208 8.2513 18.7199V2.719C8.5181 2.7198 8.785 2.7661 9.04 2.8587L15.6427 5.26C15.6804 5.2737 15.7193 5.2803 15.7573 5.2803Z", "M15.7573 5.2803V21.2811C15.9267 21.2809 16.0959 21.2625 16.2619 21.2259L20.8392 20.2083C21.9068 19.972 22.6667 19.0241 22.6667 17.9307V6.6613C22.6667 5.1683 21.2848 4.0598 19.8269 4.3839L15.8264 5.2726C15.804 5.2776 15.7808 5.2802 15.7573 5.2803Z"];
const canh = () => P.slice(0, 3).map((p, i) => net("tr" + i, ngang(p, P[i + 1]), 1, AN) + net("du" + i, ngang(Q[i], Q[i + 1]), 1, AN)).join("") + net("c0", BEN[0], 1, AN) + net("c3", BEN[1], 1, AN);
const nep = (c) => net("yen", NEP[0], c) + net("yen", NEP[1], c) + net("c1", NEP[0], c, AN) + net("c2", NEP[1], c, AN);
export default {
  y: "Bản đồ gập ba tấm lại như quạt rồi giật mở ra lần lượt từ trái sang phải, căng phẳng quá một chút và chùng về",
  spec: spec(DUR, {
    yen: { o: "12 12", op: `0L 0, ${DUR - 1.2}L 0, ${DUR - 0.6}L 1` },
    ...Object.fromEntries([0, 1, 2, 3].map((i) => ["c" + i, doc(i)])),
    ...Object.fromEntries([0, 1, 2].flatMap((i) => [["tr" + i, doan(P[i], P[i + 1], i)], ["du" + i, doan(Q[i], Q[i + 1], i)]])),
    n0: tam(0, 2.3333, 8.3333), n2: tam(2, 15.6667, 21.6667), f0: tam(0, 1.3333, 7.3333), f1: tam(1, 9.3333, 14.6667), f2: tam(2, 16.6667, 22.6667),
    d0: tam(0, 1.3333, 8.2507), d1: tam(1, 8.2507, 15.7573), d2: tam(2, 15.7573, 22.6667),
  }, { tron: true }),
  ve: {
    outline: nep(2) + net("yen", VIEN) + canh(),
    "outline-duo": mo(0.3, mang("yen", NENY, 2), mang("n0", NEN[0], 2, AN), mang("n2", NEN[1], 2, AN)) + nep(1) + net("yen", VIEN) + canh(),
    fill: [1, 2, 1].map((c, i) => mang("yen", TF[i], c) + mang("f" + i, TF[i], c, AN)).join(""),
    // 0,4 = 0,2 phủ thêm 0,25: ba tấm chung một lớp nền nên chỗ nối không hở sọc.
    "fill-duo": mo(0.2, mang("yen", TD.join(""), 2), ...[0, 1, 2].map((i) => mang("d" + i, TD[i], 2, AN))) + mo(0.25, mang("yen", TD[0] + TD[2], 2), mang("d0", TD[0], 2, AN), mang("d2", TD[2], 2, AN)),
  },
};
