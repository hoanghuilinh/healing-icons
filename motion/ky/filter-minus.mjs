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
    const [x, y] = khop[a], [u, v] = khop[b], goc = Math.atan2(v - y, u - x), dai = Math.max(...T.map((t) => { const [p, q] = P(a, t), [r, s] = P(b, t); return Math.hypot(r - p, s - q); })) + 0.05, n = `${id}c${i}`;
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
export const nghi = (dur) => ({ o: "9 9", op: `0L 1, 1L 0, ${dur - 2}L 0, ${dur - 1}L 1` });
/** Dấu trừ như file-minus: lúc nghỉ là nét gốc; lúc động là một nét dài đi từ phải sang trái, vẽ bao nhiêu dài bấy nhiêu. moc: [lúc, đường cong, đầu trái, đầu phải]. */
export const dauTru = (dur, y, moc) => {
  const DAI = 8, YEN = `M16.25 ${y}H11.25`, DONG = `M17.25 ${y}H${17.25 - DAI}`, theo = (f) => moc.map(([t, e, a, b]) => `${t}${e} ${f(a, b).toFixed(4)}`).join(", ");
  const di = { o: `13.75 ${y}`, tx: `0L ${(moc[0][3] - 17.25).toFixed(4)}, ` + theo((a, b) => b - 17.25), d: `0L ${(1 - (moc[0][3] - moc[0][2]) / DAI).toFixed(4)}, ` + theo((a, b) => 1 - (b - a) / DAI) };
  return {
    // lo (hoLuon): khoảng hở luôn mở sẵn, chỉ dùng cho mặt nạ của phần đang động, nên lúc đổi hình không bị lấp trong 1 ms.
    bp: { lo: di, tru: { ...di, op: `0L 0, 1L 1, ${dur - 2}L 1, ${dur - 1}L 0` }, yen: { o: `13.75 ${y}`, op: `0L 1, 1L 0, ${dur - 2}L 0, ${dur - 1}L 1` } },
    ve: (c) => net("yen", YEN, c) + net("tru", DONG, c, AN), ho: netDen("tru", DONG, 4.5, AN), hoLuon: netDen("lo", DONG, 4.5),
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
  vien: "M10.905 8.7847L15.25 2.75H2.75L7.25 9V16.25L10.75 14.75",
  nen: "M15.25 2.75L10.9756 8.90618C10.9756 8.90618 10.9756 9.30535 10.9756 9.51656C9.8624 9.6519 9 10.6002 9 11.75C9 12.8661 9.81215 13.8329 10.878 14.0137C11.0936 14.0503 10.7853 14.678 10.75 14.75L7.25 16.25V9L2.75 2.75H15.25Z",
  khoi: "M2.75 2C2.46853 2 2.21075 2.15761 2.08245 2.40814C1.95414 2.65868 1.97693 2.95996 2.14144 3.18835L7 9.9334V16.0325C7 16.2894 7.13144 16.5284 7.34835 16.6659C7.56526 16.8035 7.83747 16.8205 8.0698 16.7109L10.5737 15.6387C10.8363 15.5149 11.0039 15.2507 11.0039 14.9603V13.9867C9.87702 13.8641 9 12.9095 9 11.75C9 10.5074 10.0074 9.5 11.25 9.5H11.3157L15.8587 3.18813C16.0231 2.95972 16.0458 2.65849 15.9175 2.40802C15.7892 2.15755 15.5314 2 15.25 2H2.75Z",
  khoiD: "M10.9975 13.986C9.87371 13.8605 9 12.9073 9 11.75C9 10.5663 9.91404 9.59612 11.0748 9.50672L15.848 3.203C16.02 2.976 16.049 2.671 15.922 2.416C15.796 2.161 15.535 2 15.251 2H2.74999C2.46499 2 2.20499 2.161 2.07899 2.416C1.95199 2.671 1.98099 2.976 2.15299 3.203L7.00099 9.602V16.25C7.00099 16.515 7.14099 16.761 7.36899 16.896C7.48699 16.966 7.61899 17 7.75099 17C7.87599 17 7.99999 16.969 8.11199 16.907L10.612 15.532C10.852 15.4 11.001 15.148 11.001 14.875L10.9975 13.986Z",
};
const canh = [["M", "A"], ["A", "B"], ["B", "C"], ["C", "D"]];
const ruot = (b, c, d) => [[["A", "M", "B"], `M2.75 2.75H15.25L${18 - b[0]} ${b[1]}V${b[1] + 1.2}H${b[0]}V${b[1]}Z`], [["B", "C", "D"], `M${b[0]} ${b[1] - 1.5}H${18 - b[0]}V${d[1]}L${c[0]} ${c[1]}Z`]];
/** Khớp của fill-duo. */
export const KHOPD = { B: [7.75, 9.348], C: [7.75, 16.25], D: [10.25, 14.875], E: [10.25, 9.348] };
/** Phễu filter-*: chuyển động là track chữ: r lắc cả phễu quanh giữa miệng, ngang và doc dời cả phễu, mieng nở miệng ra mỗi bên, voi đẩy đáy vòi sang trái (vòi cong theo sau). dau: { ve(màu), ho }. */
export const pheu = (dur, { r = "0L 0", ngang = "0L 0", doc: dc = "0L 0", mieng = "0L 0", voi = "0L 0" }, dau) => {
  const [R, X, Y, M, V] = [r, ngang, dc, mieng, voi].map((s) => doc(s, dur)), TAM = [9, 4.5];
  const dat = (n, [x, y], t) => {
    const nx = n === "M" ? M(t) : n === "A" ? -M(t) : n === "C" || n === "D" ? -V(t) : 0, a = R(t) / DO, dx = x + nx - TAM[0], dy = y - TAM[1];
    return [TAM[0] + dx * Math.cos(a) - dy * Math.sin(a) + X(t), TAM[1] + dx * Math.sin(a) + dy * Math.cos(a) + Y(t)];
  };
  const bN = [7.25, 9], cN = [7.25, 16.25], dN = [10.75, 14.75], bF = [7.75, 9.68], cF = [7.75, 16.03], dF = [10.25, 14.96];
  const n = khungKhop(dur, "n", { khop: { M: [15.25, 2.75], A: [2.75, 2.75], B: bN, C: cN, D: dN, E: [10.905, 8.7847] }, canh: [...canh, ["M", "E"]], ruot: ruot(bN, cN, dN) }, dat);
  const f = khungKhop(dur, "f", { khop: { M: [15.25, 2.75], A: [2.75, 2.75], B: bF, C: cF, D: dF, E: [10.25, 9.68] }, canh: [...canh, ["M", "E"], ["E", "D"]], ruot: ruot(bF, cF, dF) }, dat);
  // Hình gốc fill-duo có cổ cao hơn và đáy dốc hơn fill một chút.
  const fd = khungKhop(dur, "d", { khop: { M: [15.25, 2.75], A: [2.75, 2.75], ...KHOPD }, canh: [...canh, ["M", "E"], ["E", "D"]], ruot: ruot(KHOPD.B, KHOPD.C, KHOPD.D) }, dat);
  return { bp: { nghi: nghi(dur), ...n.bp, ...f.bp, ...fd.bp }, ve: vePheu(GOC, n, f, dau.hoLuon ?? dau.ho, dau.ve, fd) };
};

const DUR = 880;
const tru = dauTru(DUR, 11.75, [[0, "L", 11.25, 16.25], [170, "O", 13.35, 14.65], [215, "L", 13.35, 14.65], [335, "F", 10.6, 16.9], [430, "O", 9.6, 17.05], [480, "L", 9.6, 17.05], [640, "G", 11.5, 16.1], [780, "G", 11.25, 16.25]]);
const than = pheu(DUR, { r: "325L 0, 460O 6.5, 490L 6.5, 660G -1.2, 800G 0", voi: "335L 0, 500S .5, 640G -.15, 800G 0" }, tru);
export default {
  y: "Dấu trừ co ngắn về giữa rồi kéo dài phóng ra gạt vào chân phễu, phễu lắc nghiêng quanh miệng, vòi văng sang bên rồi đung về đứng yên",
  spec: spec(DUR, { ...than.bp, ...tru.bp }, { tron: true }),
  ve: than.ve,
};
