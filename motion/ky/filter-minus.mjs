import { spec, net, mang, mo, khoet, den, track, AN } from "./_dung.mjs";
import { khung, tai, netDen } from "./file.mjs";
// Dùng chung cho họ filter-* và filter-2-*: phễu là một chuỗi khớp. Mỗi cạnh là một nét cứng gắn ở khớp đầu, hướng về khớp cuối,
// dài ngắn bằng d chứ không co giãn, nên phễu há, chụm hay lắc thế nào nét vẫn dày đều và liền nhau. Ruột phễu là ba miếng gắn vào thành.
const DO = 180 / Math.PI, so = (n) => +n.toFixed(4), chuoi = (p) => p.map(so).join(" ");
/** Đọc một track viết bằng chữ thành hàm theo thời gian. */
export const doc = (s, dur) => { const k = track("tx", s, dur); return (t) => tai(k, t); };
/** khop: { tên: [x, y] }; canh: [[khớp đầu, khớp cuối]]; cung: [[khớp, "đoạn cong vẽ quanh khớp", [hai khớp của cạnh dốc nối tiếp, không bắt buộc: cung xoay theo nửa độ đổi hướng của cạnh]]]; ruot: [[ba khớp hay điểm neo, "mảng"]]; dat(tên, [x, y], t): chỗ mới của khớp.
 * Trả về { bp, net(màu), day(màu) }. Tất cả chỉ hiện lúc động, lúc nghỉ là hình gốc (bộ phận "nghi"). */
export const khungKhop = (dur, id, { khop, canh, cung = [], ruot }, dat) => {
  const op = `0L 0, 1L 1, ${dur - 2}L 1, ${dur - 1}L 0`, bp = {}, P = (n, t) => dat(n, khop[n], t), T = Array.from({ length: Math.round(dur * 0.12) + 1 }, (_, i) => (dur * i) / Math.round(dur * 0.12));
  const nets = canh.map(([a, b], i) => {
    const [x, y] = khop[a], [u, v] = khop[b], goc = Math.atan2(v - y, u - x), dai = Math.max(...T.map((t) => { const [p, q] = P(a, t), [r, s] = P(b, t); return Math.hypot(r - p, s - q); })) + 0.0667, n = `${id}c${i}`;
    bp[n] = { ...khung(dur, chuoi(khop[a]), undefined, (t) => { const [p, q] = P(a, t), [r, s] = P(b, t); return { tx: p - x, ty: q - y, r: ((((Math.atan2(s - q, r - p) - goc) * DO + 540) % 360) - 180), d: 1 - Math.hypot(r - p, s - q) / dai }; }), op };
    return (c) => net(n, `M${chuoi([x, y])}L${chuoi([x + Math.cos(goc) * dai, y + Math.sin(goc) * dai])}`, c, AN);
  });
  const cungs = cung.map(([a, d, e], i) => { const n = `${id}g${i}`, [x, y] = khop[a]; bp[n] = { ...khung(dur, chuoi(khop[a]), undefined, (t) => { const [p, q] = P(a, t), huong = (s) => { const [u, v] = e.map((k) => P(k, s)); return Math.atan2(v[1] - u[1], v[0] - u[0]); }; return { tx: p - x, ty: q - y, r: e ? ((huong(t) - huong(0)) * DO) / 2 : 0 }; }), op }; return (c) => net(n, d, c, AN); });
  const ruots = ruot.map(([neo, d], i) => {
    const n = `${id}r${i}`, g = neo.map((a) => khop[a]), [A, B, C] = g, D = (B[0] - A[0]) * (C[1] - A[1]) - (C[0] - A[0]) * (B[1] - A[1]);
    bp[n] = { ...khung(dur, chuoi(A), undefined, (t) => {
      const [a, b, c] = neo.map((k) => P(k, t)), ux = b[0] - a[0], uy = b[1] - a[1], vx = c[0] - a[0], vy = c[1] - a[1], x1 = B[0] - A[0], y1 = B[1] - A[1], x2 = C[0] - A[0], y2 = C[1] - A[1];
      const m = [(ux * y2 - vx * y1) / D, (uy * y2 - vy * y1) / D, (vx * x1 - ux * x2) / D, (vy * x1 - uy * x2) / D], sx = Math.hypot(m[0], m[1]), sy = (m[0] * m[3] - m[1] * m[2]) / sx;
      return { tx: a[0] - A[0], ty: a[1] - A[1], r: Math.atan2(m[1], m[0]) * DO, k: Math.atan2(m[0] * m[2] + m[1] * m[3], sx * sy) * DO, sx, sy };
    }), op };
    return (c) => mang(n, d, c, AN);
  });
  return { bp, net: (c) => [...nets, ...cungs].map((f) => f(c)).join(""), day: (c) => ruots.map((f) => f(c)).join("") };
};
export const nghi = (dur) => ({ o: "12 12", op: `0L 1, 1L 0, ${dur - 2}L 0, ${dur - 1}L 1` });
/** Dấu trừ như file-minus: lúc nghỉ là nét gốc; lúc động là một nét dài đi từ phải sang trái, vẽ bao nhiêu dài bấy nhiêu. moc: [lúc, đường cong, đầu trái, đầu phải]. */
export const dauTru = (dur, y, moc) => {
  const DAI = 10.6667, YEN = `M21.6667 ${y}H15`, DONG = `M23 ${y}H${23 - DAI}`, theo = (f) => moc.map(([t, e, a, b]) => `${t}${e} ${f(a, b).toFixed(4)}`).join(", ");
  const di = { o: `18.3333 ${y}`, tx: `0L ${(moc[0][3] - 23).toFixed(4)}, ` + theo((a, b) => b - 23), d: `0L ${(1 - (moc[0][3] - moc[0][2]) / DAI).toFixed(4)}, ` + theo((a, b) => 1 - (b - a) / DAI) };
  return {
    // lo (hoLuon): khoảng hở luôn mở sẵn, chỉ dùng cho mặt nạ của phần đang động, nên lúc đổi hình không bị lấp trong 1 ms.
    bp: { lo: di, tru: { ...di, op: `0L 0, 1L 1, ${dur - 2}L 1, ${dur - 1}L 0` }, yen: { o: `18.3333 ${y}`, op: `0L 1, 1L 0, ${dur - 2}L 0, ${dur - 1}L 1` } },
    ve: (c) => net("yen", YEN, c) + net("tru", DONG, c, AN), ho: netDen("tru", DONG, 6, AN), hoLuon: netDen("lo", DONG, 6),
  };
};
/** Bốn style. goc: hình gốc { vien, nen, khoi, khoiD }; n, f: khung khớp của bản nét và bản tô; fd: khung khớp riêng của fill-duo; ho: khoảng hở quanh dấu (mặt nạ), chỉ cắt phần đang động vì hình gốc đã khuyết sẵn. */
export const vePheu = ({ vien, nen, khoi, khoiD }, n, f, ho, dau, fd = f) => ({
  outline: net("nghi", vien) + n.net(1) + dau(2),
  "outline-duo": mo(0.3, mang("nghi", nen, 2), khoet(ho, n.day(2))) + net("nghi", vien) + n.net(1) + dau(1),
  fill: mang("nghi", khoi) + khoet(ho, f.day(1) + f.net(1)) + dau(2),
  "fill-duo": mo(0.4, mang("nghi", khoiD, 2), khoet(ho, fd.day(2) + fd.net(2))) + dau(1),
});

// ---- Phễu miệng nhọn của filter-* ----
const GOC = {
  vien: "M14.54 11.7129L20.3333 3.6667H3.6667L9.6667 12V21.6667L14.3333 19.6667",
  nen: "M20.3333 3.6667L14.6341 11.8749C14.6341 11.8749 14.6341 12.4071 14.6341 12.6887C13.1499 12.8692 12 14.1336 12 15.6667C12 17.1548 13.0829 18.4439 14.504 18.6849C14.7915 18.7337 14.3804 19.5707 14.3333 19.6667L9.6667 21.6667V12L3.6667 3.6667H20.3333Z",
  khoi: "M3.6667 2.6667C3.2914 2.6667 2.9477 2.8768 2.7766 3.2109C2.6055 3.5449 2.6359 3.9466 2.8553 4.2511L9.3333 13.2445V21.3767C9.3333 21.7192 9.5086 22.0379 9.7978 22.2212C10.087 22.4047 10.45 22.4273 10.7597 22.2812L14.0983 20.8516C14.4484 20.6865 14.6719 20.3343 14.6719 19.9471V18.6489C13.1694 18.4855 12 17.2127 12 15.6667C12 14.0099 13.3432 12.6667 15 12.6667H15.0876L21.1449 4.2508C21.3641 3.9463 21.3944 3.5447 21.2233 3.2107C21.0523 2.8767 20.7085 2.6667 20.3333 2.6667H3.6667Z",
  khoiD: "M14.6633 18.648C13.1649 18.4807 12 17.2097 12 15.6667C12 14.0884 13.2187 12.7948 14.7664 12.6756L21.1307 4.2707C21.36 3.968 21.3987 3.5613 21.2293 3.2213C21.0613 2.8813 20.7133 2.6667 20.3347 2.6667H3.6667C3.2867 2.6667 2.94 2.8813 2.772 3.2213C2.6027 3.5613 2.6413 3.968 2.8707 4.2707L9.3347 12.8027V21.6667C9.3347 22.02 9.5213 22.348 9.8253 22.528C9.9827 22.6213 10.1587 22.6667 10.3347 22.6667C10.5013 22.6667 10.6667 22.6253 10.816 22.5427L14.1493 20.7093C14.4693 20.5333 14.668 20.1973 14.668 19.8333L14.6633 18.648Z",
};
const canh = [["M", "A"], ["A", "B"], ["B", "C"], ["C", "D"]];
const ruot = (b, c, d) => [[["A", "M", "B"], `M3.6667 3.6667H20.3333L${24 - b[0]} ${b[1]}V${b[1] + 1.6}H${b[0]}V${b[1]}Z`], [["B", "C", "D"], `M${b[0]} ${b[1] - 2}H${24 - b[0]}V${d[1]}L${c[0]} ${c[1]}Z`]];
/** Khớp của fill-duo. */
export const KHOPD = { B: [10.3333, 12.464], C: [10.3333, 21.6667], D: [13.6667, 19.8333], E: [13.6667, 12.464] };
/** Phễu filter-*: chuyển động là track chữ: r lắc cả phễu quanh giữa miệng, ngang và doc dời cả phễu, mieng nở miệng ra mỗi bên, voi đẩy đáy vòi sang trái (vòi cong theo sau). dau: { ve(màu), ho }. */
export const pheu = (dur, { r = "0L 0", ngang = "0L 0", doc: dc = "0L 0", mieng = "0L 0", voi = "0L 0" }, dau) => {
  const [R, X, Y, M, V] = [r, ngang, dc, mieng, voi].map((s) => doc(s, dur)), TAM = [12, 6];
  const dat = (n, [x, y], t) => {
    const nx = n === "M" ? M(t) : n === "A" ? -M(t) : n === "C" || n === "D" ? -V(t) : 0, a = R(t) / DO, dx = x + nx - TAM[0], dy = y - TAM[1];
    return [TAM[0] + dx * Math.cos(a) - dy * Math.sin(a) + X(t), TAM[1] + dx * Math.sin(a) + dy * Math.cos(a) + Y(t)];
  };
  const bN = [9.6667, 12], cN = [9.6667, 21.6667], dN = [14.3333, 19.6667], bF = [10.3333, 12.9067], cF = [10.3333, 21.3733], dF = [13.6667, 19.9467];
  const n = khungKhop(dur, "n", { khop: { M: [20.3333, 3.6667], A: [3.6667, 3.6667], B: bN, C: cN, D: dN, E: [14.54, 11.7129] }, canh: [...canh, ["M", "E"]], ruot: ruot(bN, cN, dN) }, dat);
  const f = khungKhop(dur, "f", { khop: { M: [20.3333, 3.6667], A: [3.6667, 3.6667], B: bF, C: cF, D: dF, E: [13.6667, 12.9067] }, canh: [...canh, ["M", "E"], ["E", "D"]], ruot: ruot(bF, cF, dF) }, dat);
  // Hình gốc fill-duo có cổ cao hơn và đáy dốc hơn fill một chút.
  const fd = khungKhop(dur, "d", { khop: { M: [20.3333, 3.6667], A: [3.6667, 3.6667], ...KHOPD }, canh: [...canh, ["M", "E"], ["E", "D"]], ruot: ruot(KHOPD.B, KHOPD.C, KHOPD.D) }, dat);
  return { bp: { nghi: nghi(dur), ...n.bp, ...f.bp, ...fd.bp }, ve: vePheu(GOC, n, f, dau.hoLuon ?? dau.ho, dau.ve, fd) };
};

const DUR = 880;
const tru = dauTru(DUR, 15.6667, [[0, "L", 15, 21.6667], [170, "O", 17.8, 19.5333], [215, "L", 17.8, 19.5333], [335, "F", 14.1333, 22.5333], [430, "O", 12.8, 22.7333], [480, "L", 12.8, 22.7333], [640, "G", 15.3333, 21.4667], [780, "G", 15, 21.6667]]);
const than = pheu(DUR, { r: "325L 0, 460O 6.5, 490L 6.5, 660G -1.2, 800G 0", voi: "335L 0, 500S .6667, 640G -.2, 800G 0" }, tru);
export default {
  y: "Dấu trừ co ngắn về giữa rồi kéo dài phóng ra gạt vào chân phễu, phễu lắc nghiêng quanh miệng, vòi văng sang bên rồi đung về đứng yên",
  spec: spec(DUR, { ...than.bp, ...tru.bp }, { tron: true }),
  ve: than.ve,
};
