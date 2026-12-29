import { spec, net, mang, mo, khoet, den, AN } from "./_dung.mjs";
// Mỗi mí là một dải dày đều 1,5: khoảng giữa mép ngoài và mép trong, hai mép co riêng quanh khoé mắt (y = 9). Co cả nét thì nét thành sợi lúc mí nằm ngang.
const cung = (h) => [[1.75, 9], [1.75, 9 + h * 0.3835], [1.8481, 9 + h * 0.767], [2.0443, 9 + h * 1.1133], [2.9913, 9 + h * 2.785], [5.2056, 9 + h * 5.5], [9, 9 + h * 5.5]];
// Mép của mí (h = -1 mí trên, 1 mí dưới) cách đường giữa nét một đoạn d: 8 điểm, nối bằng đường cong đúng hướng tại mỗi điểm.
const so = (...p) => p.map(([x, y]) => `${+x.toFixed(3)} ${+y.toFixed(3)}`).join(" ");
const mep = (h, d) => {
  const c = cung(h), P = [];
  for (const k of [0, 3]) for (let i = k ? 1 : 0; i <= 4; i++) {
    const t = i / 4, u = 1 - t, [a, b, e, f] = c.slice(k, k + 4);
    const p = [0, 1].map((n) => u ** 3 * a[n] + 3 * u * u * t * b[n] + 3 * u * t * t * e[n] + t ** 3 * f[n]), v = [0, 1].map((n) => u * u * (b[n] - a[n]) + 2 * u * t * (e[n] - b[n]) + t * t * (f[n] - e[n])), l = Math.hypot(...v);
    P.push([p[0] - (d * h * v[1]) / l, p[1] + (d * h * v[0]) / l, v[0] / l, v[1] / l]);
  }
  for (const [x, y, a, b] of P.slice(0, -1).reverse()) P.push([18 - x, y, a, -b]);
  return "M" + so(P[0]) + P.slice(1).map((q, i) => { const p = P[i], g = Math.hypot(q[0] - p[0], q[1] - p[1]) / 3 / Math.max(0.5, (1 + p[2] * q[2] + p[3] * q[3]) / 2) ** 0.33; return "C" + so([p[0] + p[2] * g, p[1] + p[3] * g], [q[0] - q[2] * g, q[1] - q[3] * g], q); }).join("");
};
// Bản tô có mép ngoài riêng của hình gốc.
const KT = "M.9973 9C.9974 8.4907 1.129 7.9814 1.3922 7.5171C2.4532 5.6436 4.8526 3 9 3C13.1476 3 15.547 5.6436 16.6085 7.5171C16.8715 7.9814 17.0026 8.4909 17.0027 9", KD = "M.9973 9C.9974 9.5093 1.1287 10.0186 1.3917 10.4829C2.4532 12.3564 4.8526 15 9 15C13.1476 15 15.547 12.3564 16.608 10.4829C16.8712 10.0188 17.0026 9.5093 17.0027 9";
const MAT = "M9 11.75C10.5188 11.75 11.75 10.5188 11.75 9C11.75 7.48122 10.5188 6.25 9 6.25C7.48122 6.25 6.25 7.48122 6.25 9C6.25 10.5188 7.48122 11.75 9 11.75Z", MATF = "M9 12C10.6568 12 12 10.657 12 9C12 7.343 10.6568 6 9 6C7.3432 6 6 7.343 6 9C6 10.657 7.3432 12 9 12Z";
const trang = (part, d) => `<path data-part="${part}" fill="#fff" d="${d}"/>`;
const mn = (id, trong) => `<mask id="ID${id}" maskUnits="userSpaceOnUse" x="-9" y="-9" width="36" height="36">${trong}</mask>`;
const trong = (id, hinh) => `<g data-lop="" mask="url(#ID${id})">${hinh}</g>`;
const day = (them) => `<path d="M0 0h18v18H0z" ${them}/>`;
// Mí trên khi gần nhắm: đường giữa nét là VONG, co quanh khoé mắt; mép trên, mép dưới là chính nó dời lên, dời xuống 0,75.
const VONG = "M1.75 9C4.2 5.9 6.3 3.5 9 3.5S13.8 5.9 16.25 9", DA = "V29H1.75Z";
const vach = (part, mau, y1, y2) => `<path data-part="${part}" ${AN} fill="${mau}" d="M1.75 ${y1}H16.25V${y2}H1.75z"/>`;
// Mép chồng .4 giữa hai mí nằm ở mí trên nên biến mất khi mí nằm ngang.
const vung = (t, tren, duoi, x) => trang(t, tren + `L${17.85 - x} 9.4H${x + 0.15}Z`) + trang(t + "d", duoi + "Z");
// Lòng mắt giữa hai mí. RONG nới ra tới giữa nét viền để con ngươi và nền chui hẳn dưới mí, không hở sợi.
const TRONG = vung("i", mep(-1, -0.75), mep(1, -0.75), 2.5) + den("is", mep(-1, -0.75) + "V29H2.5Z", AN) + vach("vd", "#000", 8, 9.75) + den("iv", VONG + DA, AN);
const RONG = vung("i", mep(-1, -0.4), mep(1, -0.4), 2.15) + den("rs", VONG + DA, AN);
const ngoai = (tren, duoi, vong = VONG) => vung("o", tren, duoi, 1) + `<path data-part="ov" ${AN} fill="#fff" d="${VONG}V9.6H1.75Z"/>` + vach("vt", "#fff", 8.25, 9.4) + den("os", vong + DA, AN);
// Hai khoé mắt luôn tròn.
const KHOE = '<path fill="#fff" d="M1 9a.75.75 0 1 0 1.5 0 .75.75 0 1 0-1.5 0M15.5 9a.75.75 0 1 0 1.5 0 .75.75 0 1 0-1.5 0"/>';
const VIEN = mn("a", TRONG) + mn("v", ngoai(mep(-1, 0.77), mep(1, 0.77)) + trong("a", day('fill="#000"')) + KHOE);
// Lúc nghỉ dùng đúng nét gốc; dải ghép chỉ thay vào trong lúc chạy, trùng nét gốc nên không thấy chỗ đổi.
const VIENG = "M15.9557 7.88669C16.3481 8.57939 16.3481 9.42049 15.9557 10.1132C15.0087 11.7849 12.7944 14.4999 9 14.4999C5.2056 14.4999 2.9912 11.7849 2.0443 10.1132C1.6519 9.42049 1.6519 8.57939 2.0443 7.88669C2.9913 6.21499 5.2056 3.5 9 3.5C12.7944 3.5 15.0088 6.21499 15.9557 7.88669Z";
const vien = () => net("nghi", VIENG) + trong("v", day(`data-part="chay" ${AN} fill="currentColor"`));

// Độ mở của hai mí theo thời gian (1 là hình nghỉ, âm là mí trên đã sụp xuống dưới khoé mắt). Nhắm: hai mí trùng nhau, vệt dày đúng 1,5.
const MO = [[0, 1], [110, 1.13, "o"], [150, 1.13], [270, -0.5, "v"], [345, -0.5], [525, 1.2, "r"], [560, 1.2], [780, 1, "g"], [840, 1]];
const MOD = [[0, 1], [110, 1.06, "o"], [150, 1.06], [270, 0.5, "v"], [345, 0.5], [525, 1.14, "r"], [560, 1.14], [780, 1, "g"], [840, 1]];
const E = { o: (p) => 1 - (1 - p) ** 3, v: (p) => p ** 1.8, r: (p) => 1 - (1 - p ** 1.5) ** 2.4, g: (p) => (1 - Math.cos(Math.PI * p)) / 2 };
const luc = (m, t) => { const i = Math.max(1, m.findIndex((x) => x[0] >= t)), [a, x] = m[i - 1], [b, y, e] = m[i]; return x + (y - x) * (E[e]?.((t - a) / (b - a)) ?? 0); };
// Mép ngoài và mép trong cách đường giữa mí 0,75: đổi độ mở thành mức co của từng mép.
const co = (m, a, chan = (x) => x) => Array.from({ length: 141 }, (_, i) => `${i * 6}L ${chan(luc(m, i * 6) * (1 - a) + a).toFixed(4)}`).join();
const doi = (a, b, k) => { for (let i = 0; i < 30; i++) { const m = (a + b) / 2; if (luc(MO, m) < k === luc(MO, a) < k) a = m; else b = m; } return +a.toFixed(1); };
/** Hiện trong lúc độ mở của mí trên dưới k. */
const khi = (k) => { const a = doi(150, 270, k), b = doi(345, 525, k); return `0L 0, ${a}L 0, ${a + 0.6}L 1, ${b - 0.6}L 1, ${b}L 0, 840L 0`; };
const NG = 0.12, TR = -0.158, duong = (x) => Math.max(x, 0), am = (x) => Math.min(x, 0), CO = "0L 1, 840L 1", G = "9 9";
export default {
  y: "Mắt mở to rồi mí trên sụp xuống gặp mí dưới thành một vệt cong, bật mở to, con ngươi nhìn theo mí rồi về giữa",
  spec: spec(840, {
    o: { o: G, sy: co(MO, NG, duong) }, od: { o: G, sy: co(MOD, NG) }, i: { o: G, sy: co(MO, TR, duong) }, id: { o: G, sy: co(MOD, TR) },
    // Gần nhắm: "ov", "vt" lấp vai hai khoé; "os", "iv", "rs" là phần bị mí trên che khi đã sụp quá khoé mắt.
    ov: { o: G, sy: co(MO, 0, duong), ty: "0L -.75, 840L -.75", op: khi(0.4) }, vt: { o: G, op: khi(0.4) },
    os: { o: G, sy: co(MO, 0, am), ty: "0L -.75, 840L -.75", op: CO }, rs: { o: G, sy: co(MO, 0, am), op: CO },
    is: { o: G, sy: co(MO, TR, am), op: CO }, iv: { o: G, sy: co(MO, 0, am), ty: "0L .75, 840L .75", op: CO }, vd: { o: G, op: khi(0) },
    nghi: { o: G, op: "0L 1, 5L 1, 6L 0, 831L 0, 832L 1, 840L 1" }, chay: { o: G, op: "5L 0, 6L 1, 831L 1, 832L 0" },
    mat: { o: "9 9", ty: "110O -.6, 150G -.6, 270G 1.8, 345G 1.8, 540O -1, 780G 0", s: "110O .92, 345G .92, 530O 1.14, 760G 1" },
  }, { tron: true }),
  ve: {
    outline: VIEN + mn("r", RONG) + trong("r", net("mat", MAT, 2)) + vien(),
    "outline-duo": VIEN + mn("r", RONG) + mn("b", trong("r", day('fill="#fff"') + den("mat", MAT))) + mo(0.3, trong("b", mang("nen", "M0 0h18v18H0z", 2))) + trong("r", net("mat", MAT)) + vien(),
    fill: mn("a", TRONG) + mn("v", ngoai(KT, KD) + trong("a", den("mat", MATF)) + KHOE) + trong("v", day('fill="currentColor"')),
    // Fill Duo chỉ mờ 0,4 nên mí trên sụp nông hơn, vệt mắt nhắm dày hơn mới thấy ở 16 px.
    "fill-duo": mn("a", TRONG) + mn("v", ngoai(KT, KD, "M1.75 9C4.2 6.4 6.3 4.4 9 4.4S13.8 6.4 16.25 9") + KHOE) + mo(0.4, trong("v", mang("nen", "M0 0h18v18H0z", 2))) + trong("a", mang("mat", MATF)),
  },
};
