import { spec, net, mang, mo, khoet, track, AN } from "./_dung.mjs";
import { tai } from "./file.mjs";
// Dùng chung cho link-2-slash, link-4-slash, link-5-slash: vạch rút dọc theo chính nó về góc trên phải cho xích liền lại, rồi chém xuống.
export const VACH = "M21.3333 2.6667L2.6667 21.3333";
/** Độ dài của đường vẽ (chỉ M, L, H, V, C viết hoa). */
export const dodai = (d) => {
  let x = 0, y = 0, L = 0;
  for (const [, c, n] of d.matchAll(/([MLHVC])([^MLHVC]*)/g)) {
    const v = (n.match(/-?[\d.]+/g) ?? []).map(Number), q = c === "H" ? [v[0], y] : c === "V" ? [x, v[0]] : v;
    for (let i = 0; i < q.length; i += c === "C" ? 6 : 2) {
      const [a, b, e, f, X, Y] = c === "C" ? q.slice(i) : [x, y, q[i], q[i + 1], q[i], q[i + 1]], N = c === "C" ? 60 : 1, B = (k, p0, p1, p2, p3) => (1 - k) ** 3 * p0 + 3 * (1 - k) ** 2 * k * p1 + 3 * (1 - k) * k * k * p2 + k ** 3 * p3;
      if (c !== "M") for (let j = 0; j < N; j++) L += Math.hypot(B((j + 1) / N, x, a, e, X) - B(j / N, x, a, e, X), B((j + 1) / N, y, b, f, Y) - B(j / N, y, b, f, Y));
      x = X; y = Y;
    }
  }
  return L;
};
/** Chia mỗi đoạn cong một phần tư vòng thành 10 đoạn nhỏ, hình không đổi: Chromium vẽ nét đứt (d) hụt trên cung dài. Nhận M, L, H, V, C viết hoa. */
export const chia = (d) => {
  let x = 0, y = 0, o = "";
  const g = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k), s = (p) => p.map((v) => +v.toFixed(5)).join(" ");
  for (const [, c, n] of d.matchAll(/([MLHVC])([^MLHVC]*)/g)) {
    const v = n.match(/-?[\d.]+/g).map(Number);
    if (c !== "C") { o += c + v.join(" "); [x, y] = c === "H" ? [v[0], y] : c === "V" ? [x, v[0]] : v.slice(-2); continue; }
    for (let i = 0; i < v.length; i += 6) {
      let p = [[x, y], v.slice(i, i + 2), v.slice(i + 2, i + 4), v.slice(i + 4, i + 6)];
      [x, y] = p[3];
      for (let m = 10; m > 0; m--) { const k = 1 / m, a = g(p[0], p[1], k), b = g(p[1], p[2], k), e = g(p[2], p[3], k), f = g(a, b, k), h = g(b, e, k), z = g(f, h, k); o += `C${s(a)} ${s(f)} ${s(z)}`; p = [z, h, e, p[3]]; }
    }
  }
  return o;
};
/** Phần giấu đi lúc nghỉ khi nét gốc dài thêm một đoạn. */
export const an = (goc, them) => +(1 - dodai(goc) / dodai(goc + them)).toFixed(4);
/** Nhịp của vạch. rut: phần rút đi; a, b: lúc bắt đầu chém và lúc chém tới góc dưới trái. */
export const chemXich = (dur, rut, a, b) => {
  const d = `20L 0, 185G ${rut}, ${a}L ${rut}, ${b}F 0`, doc = (k) => `20L 0, 185G ${0.75 * k}, ${a}O ${0.95 * k}, ${b}F ${-0.2 * k}, ${b + 55}O ${-0.55 * k}, ${b + 215}G 0`;
  const D = track("d", d, dur), X = track("tx", doc(1), dur), mui = (t) => 2 + 14 * tai(D, t) + tai(X, t), tim = (x, tu, den, len) => { let t = tu; while (t < den && (len ? mui(t) < x : mui(t) > x)) t++; return t; };
  // Lúc mũi vạch đi qua hoành độ x: khi rút lên và khi chém xuống.
  const len = (x) => tim(x, 20, a, true), xuong = (x) => tim(x, a, b, false);
  const op = { yen: `0L 1, 1L 0, ${dur - 3}L 0, ${dur - 2}L 1`, dong: `0L 0, 1L 1, ${dur - 3}L 1, ${dur - 2}L 0` };
  return {
    op, vach: { o: "12 12", d, tx: doc(1.3333), ty: doc(-1.3333) }, len, xuong,
    /** Khe hở đi theo nửa xích up, dài ngắn cùng vạch. */
    khe: (o, up) => ({ o, up, d, tx: doc(1.3333), ty: doc(-1.3333) }),
    /** Nét dài thay cho nét gốc lúc động: dai là đường vẽ tới hết đoạn đã đứt, an là phần giấu đi lúc nghỉ. Mọc ra khi vạch đã rút qua x, thu lại khi lưỡi chém tới x. */
    noi: (o, up, an, x, { moc = 90, thu = 34, tre = 0 } = {}) => { const u = len(x), v = xuong(x) + tre; return { o, up, d: `0L ${an}, ${u}L ${an}, ${u + moc}O 0, ${v}L 0, ${v + thu}L ${an}`, op: op.dong }; },
  };
};
/** Dải khoét song song với vạch, từ khoảng cách p tới q (đơn vị, dương là phía dưới phải). */
export const dai = (part, p, q) => { const m = ((p + q) / 2) * Math.SQRT1_2, f = (v) => +(v + m).toFixed(3); return `<path data-part="${part}" fill="none" stroke="#000" stroke-width="${q - p}" d="M${f(22.1333)} ${f(1.8667)}L${f(1.8667)} ${f(22.1333)}"/>`; };

const DUR = 880, V = chemXich(DUR, 0.7, 250, 370), OL = "1.6667 12", OP = "22.3333 14";
const TRAI = "M10.3346 9C10.3346 7.5267 9.1413 6.3333 7.668 6.3333H4.3346C2.8613 6.3333 1.668 7.5267 1.668 9V15C1.668 16.4733 2.8613 17.6667 4.3346 17.6667H6.3346", TRAI2 = "H7.668C9.1413 17.6667 10.3346 16.4733 10.3346 15";
const THANH = "M6.668 12H12.0013", THANH2 = "H16.5333", MANH = "M13.668 9C13.668 7.5267 14.8613 6.3333 16.3347 6.3333H17.668";
const PHAI = "M21.9771 7.6661C22.2044 8.0587 22.3347 8.5141 22.3347 9V15C22.3347 16.4733 21.1413 17.6667 19.668 17.6667H16.3347C15.1585 17.6667 14.1608 16.9061 13.8061 15.8499";
const nen = (x) => `M${x + 2.6667} 6.3333H${x + 6}a2.6667 2.6667 0 0 1 2.6667 2.6667V15a2.6667 2.6667 0 0 1-2.6667 2.6667H${x + 2.6667}a2.6667 2.6667 0 0 1-2.6667-2.6667V9a2.6667 2.6667 0 0 1 2.6667-2.6667z`;
// Lòng mảnh cong chỉ vừa chạm mép vạch nên hở sọc ở cỡ nhỏ: lúc mảnh nằm sát vạch thì có một chấm lót bên dưới, nằm gọn trong phần đặc của hình gốc.
const LOT = "M14.3333 7.5333a.6.6 0 1 0 1.2 0a.6.6 0 1 0-1.2 0z";
const C = V.xuong(9) + 8, xich = (c, b = c) => (c === 1 ? mang("lot", LOT) : "") + net("yen", TRAI, c) + net("mat", chia(TRAI + TRAI2), c, AN) + net("l", MANH, c) + net("yen", THANH, b) + net("thanh", THANH + THANH2, b, AN) + net("p", PHAI, c);
const l = { o: OL, r: `40G 0, 190G 2.5, ${C}L 2.5, ${C + 135}O -11, ${C + 160}L -11, 690G 2, 815G 0`, tx: `${C}L 0, ${C + 135}O .7333, ${C + 160}L .7333, 690G 0`, ty: `${C}L 0, ${C + 135}O -.5333, ${C + 160}L -.5333, 690G 0` };
export default {
  y: "Vạch rút về góc cho dây xích nằm ngang liền lại, rồi chém đứt ngang giữa dây, mắt trái hất ngược lên, mắt phải rơi trĩu xuống, đung đưa rồi về chỗ",
  spec: spec(DUR, {
    vach: V.vach, l, lot: { ...l, op: "0L 1, 70L 1, 71L 0, 600L 0, 601L 1" }, yen: { ...l, op: V.op.yen },
    // Mắt phải rơi trễ hơn mắt trái một chút.
    p: { o: OP, r: `40G 0, 190G 1.5, ${C + 15}L 1.5, ${C + 155}O -11, ${C + 180}L -11, 710G 2, 825G 0`, tx: `${C + 15}L 0, ${C + 155}O -.4667, ${C + 180}L -.4667, 710G 0`, ty: `${C + 15}L 0, ${C + 155}O 2, ${C + 180}L 2, 710G -.2, 825G 0` },
    mat: V.noi(OL, "l", an(TRAI, TRAI2), 6.2, { tre: -20, thu: 28 }), thanh: V.noi(OL, "l", an(THANH, THANH2), 10.6),
    khel: V.khe(OL, "l"), khep: V.khe(OP, "p"),
  }, { tron: true }),
  ve: {
    outline: xich(1) + net("vach", VACH, 2),
    "outline-duo": mo(0.3, khoet(dai("khel", -0.24, 5.3333), mang("l", nen(1.6667), 2)), khoet(dai("khep", -5.3333, 3), mang("p", nen(13.6667), 2), "p")) + xich(1) + net("vach", VACH),
    fill: xich(1, 2) + net("vach", VACH, 2),
    "fill-duo": mo(0.4, xich(2)) + net("vach", VACH),
  },
};
