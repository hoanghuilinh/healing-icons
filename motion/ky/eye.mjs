import { spec, net, mang, mo, khoet, den, AN } from "./_dung.mjs";
// Mỗi mí là một dải dày đều 1,5: khoảng giữa mép ngoài và mép trong, hai mép co riêng quanh khoé mắt (y = 9). Co cả nét thì nét thành sợi lúc mí nằm ngang.
const cung = (h) => [[2.3333, 12], [2.3333, 12 + h * 0.5113], [2.4641, 12 + h * 1.0227], [2.7257, 12 + h * 1.4844], [3.9884, 12 + h * 3.7133], [6.9408, 12 + h * 7.3333], [12, 12 + h * 7.3333]];
// Mép của mí (h = -1 mí trên, 1 mí dưới) cách đường giữa nét một đoạn d: 8 điểm, nối bằng đường cong đúng hướng tại mỗi điểm.
const so = (...p) => p.map(([x, y]) => `${+x.toFixed(3)} ${+y.toFixed(3)}`).join(" ");
const mep = (h, d) => {
  const c = cung(h), P = [];
  for (const k of [0, 3]) for (let i = k ? 1 : 0; i <= 4; i++) {
    const t = i / 4, u = 1 - t, [a, b, e, f] = c.slice(k, k + 4);
    const p = [0, 1].map((n) => u ** 3 * a[n] + 3 * u * u * t * b[n] + 3 * u * t * t * e[n] + t ** 3 * f[n]), v = [0, 1].map((n) => u * u * (b[n] - a[n]) + 2 * u * t * (e[n] - b[n]) + t * t * (f[n] - e[n])), l = Math.hypot(...v);
    P.push([p[0] - (d * h * v[1]) / l, p[1] + (d * h * v[0]) / l, v[0] / l, v[1] / l]);
  }
  for (const [x, y, a, b] of P.slice(0, -1).reverse()) P.push([24 - x, y, a, -b]);
  return "M" + so(P[0]) + P.slice(1).map((q, i) => { const p = P[i], g = Math.hypot(q[0] - p[0], q[1] - p[1]) / 3 / Math.max(0.5, (1 + p[2] * q[2] + p[3] * q[3]) / 2) ** 0.33; return "C" + so([p[0] + p[2] * g, p[1] + p[3] * g], [q[0] - q[2] * g, q[1] - q[3] * g], q); }).join("");
};
// Bản tô có mép ngoài riêng của hình gốc.
const KT = "M1.3297 12C1.3299 11.3209 1.5053 10.6419 1.8563 10.0228C3.2709 7.5248 6.4701 4 12 4C17.5301 4 20.7293 7.5248 22.1447 10.0228C22.4953 10.6419 22.6701 11.3212 22.6703 12", KD = "M1.3297 12C1.3299 12.6791 1.5049 13.3581 1.8556 13.9772C3.2709 16.4752 6.4701 20 12 20C17.5301 20 20.7293 16.4752 22.144 13.9772C22.4949 13.3584 22.6701 12.6791 22.6703 12";
const MAT = "M12 15.6667C14.0251 15.6667 15.6667 14.0251 15.6667 12C15.6667 9.975 14.0251 8.3333 12 8.3333C9.975 8.3333 8.3333 9.975 8.3333 12C8.3333 14.0251 9.975 15.6667 12 15.6667Z", MATF = "M12 16C14.2091 16 16 14.2093 16 12C16 9.7907 14.2091 8 12 8C9.7909 8 8 9.7907 8 12C8 14.2093 9.7909 16 12 16Z";
const trang = (part, d) => `<path data-part="${part}" fill="#fff" d="${d}"/>`;
const mn = (id, trong) => `<mask id="ID${id}" maskUnits="userSpaceOnUse" x="-12" y="-12" width="48" height="48">${trong}</mask>`;
const trong = (id, hinh) => `<g data-lop="" mask="url(#ID${id})">${hinh}</g>`;
const day = (them) => `<path d="M0 0h24v24H0z" ${them}/>`;
// Mí trên khi gần nhắm: đường giữa nét là VONG, co quanh khoé mắt; mép trên, mép dưới là chính nó dời lên, dời xuống 0,75.
const VONG = "M2.3333 12C5.6 7.8667 8.4 4.6667 12 4.6667S18.4 7.8667 21.6667 12", DA = "V38.6667H2.3333Z";
const vach = (part, mau, y1, y2) => `<path data-part="${part}" ${AN} fill="${mau}" d="M2.3333 ${y1}H21.6667V${y2}H2.3333z"/>`;
// Mép chồng .4 giữa hai mí nằm ở mí trên nên biến mất khi mí nằm ngang.
const vung = (t, tren, duoi, x) => trang(t, tren + `L${23.8 - x} 12.5333H${x + 0.2}Z`) + trang(t + "d", duoi + "Z");
// Lòng mắt giữa hai mí. RONG nới ra tới giữa nét viền để con ngươi và nền chui hẳn dưới mí, không hở sợi.
const TRONG = vung("i", mep(-1, -1), mep(1, -1), 3.3333) + den("is", mep(-1, -1) + "V38.6667H3.3333Z", AN) + vach("vd", "#000", 10.6667, 13) + den("iv", VONG + DA, AN);
const RONG = vung("i", mep(-1, -0.5333), mep(1, -0.5333), 2.8667) + den("rs", VONG + DA, AN);
const ngoai = (tren, duoi, vong = VONG) => vung("o", tren, duoi, 1.3333) + `<path data-part="ov" ${AN} fill="#fff" d="${VONG}V12.8H2.3333Z"/>` + vach("vt", "#fff", 11, 12.5333) + den("os", vong + DA, AN);
// Hai khoé mắt luôn tròn.
const KHOE = '<path fill="#fff" d="M1.3333 12a1 1 0 1 0 2 0 1 1 0 1 0-2 0M20.6667 12a1 1 0 1 0 2 0 1 1 0 1 0-2 0"/>';
const VIEN = mn("a", TRONG) + mn("v", ngoai(mep(-1, 1.0267), mep(1, 1.0267)) + trong("a", day('fill="#000"')) + KHOE);
// Lúc nghỉ dùng đúng nét gốc; dải ghép chỉ thay vào trong lúc chạy, trùng nét gốc nên không thấy chỗ đổi.
const VIENG = "M21.2743 10.5156C21.7975 11.4392 21.7975 12.5607 21.2743 13.4843C20.0116 15.7132 17.0592 19.3332 12 19.3332C6.9408 19.3332 3.9883 15.7132 2.7257 13.4843C2.2025 12.5607 2.2025 11.4392 2.7257 10.5156C3.9884 8.2867 6.9408 4.6667 12 4.6667C17.0592 4.6667 20.0117 8.2867 21.2743 10.5156Z";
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
const NG = 0.12, TR = -0.158, duong = (x) => Math.max(x, 0), am = (x) => Math.min(x, 0), CO = "0L 1, 840L 1", G = "12 12";
export default {
  y: "Mắt mở to rồi mí trên sụp xuống gặp mí dưới thành một vệt cong, bật mở to, con ngươi nhìn theo mí rồi về giữa",
  spec: spec(840, {
    o: { o: G, sy: co(MO, NG, duong) }, od: { o: G, sy: co(MOD, NG) }, i: { o: G, sy: co(MO, TR, duong) }, id: { o: G, sy: co(MOD, TR) },
    // Gần nhắm: "ov", "vt" lấp vai hai khoé; "os", "iv", "rs" là phần bị mí trên che khi đã sụp quá khoé mắt.
    ov: { o: G, sy: co(MO, 0, duong), ty: "0L -1, 840L -1", op: khi(0.4) }, vt: { o: G, op: khi(0.4) },
    os: { o: G, sy: co(MO, 0, am), ty: "0L -1, 840L -1", op: CO }, rs: { o: G, sy: co(MO, 0, am), op: CO },
    is: { o: G, sy: co(MO, TR, am), op: CO }, iv: { o: G, sy: co(MO, 0, am), ty: "0L 1, 840L 1", op: CO }, vd: { o: G, op: khi(0) },
    nghi: { o: G, op: "0L 1, 5L 1, 6L 0, 831L 0, 832L 1, 840L 1" }, chay: { o: G, op: "5L 0, 6L 1, 831L 1, 832L 0" },
    mat: { o: "12 12", ty: "110O -.8, 150G -.8, 270G 2.4, 345G 2.4, 540O -1.3333, 780G 0", s: "110O .92, 345G .92, 530O 1.14, 760G 1" },
  }, { tron: true }),
  ve: {
    outline: VIEN + mn("r", RONG) + trong("r", net("mat", MAT, 2)) + vien(),
    "outline-duo": VIEN + mn("r", RONG) + mn("b", trong("r", day('fill="#fff"') + den("mat", MAT))) + mo(0.3, trong("b", mang("nen", "M0 0h24v24H0z", 2))) + trong("r", net("mat", MAT)) + vien(),
    fill: mn("a", TRONG) + mn("v", ngoai(KT, KD) + trong("a", den("mat", MATF)) + KHOE) + trong("v", day('fill="currentColor"')),
    // Fill Duo chỉ mờ 0,4 nên mí trên sụp nông hơn, vệt mắt nhắm dày hơn mới thấy ở 16 px.
    "fill-duo": mn("a", TRONG) + mn("v", ngoai(KT, KD, "M2.3333 12C5.6 8.5333 8.4 5.8667 12 5.8667S18.4 8.5333 21.6667 12") + KHOE) + mo(0.4, trong("v", mang("nen", "M0 0h24v24H0z", 2))) + trong("a", mang("mat", MATF)),
  },
};
