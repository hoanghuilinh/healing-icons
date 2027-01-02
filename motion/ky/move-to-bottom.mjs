import { spec, net, mo } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { lopDang } from "./import.mjs";
import { dangNe } from "./merge.mjs";
// ===== Dùng chung cho move-to-bottom, -left, -right, -top: ô đặc 16,67 x 7,33 và khung đứt cùng cỡ =====
// Toạ độ riêng của mỗi khối: u chạy dọc cạnh dài, s chạy qua cạnh ngắn, gốc ở tâm khối.
//   HÌNH  H = { dung: ô đứng (true) hay nằm, o: tâm ô, khung: tâm khung đứt, nhom: { mảnh: tên bộ phận } }.
//   MẢNH  g0 (u thấp, s thấp), g1 (u cao, s thấp), g2 (u cao, s cao), g3 (u thấp, s cao), m0 (giữa, s thấp), m1 (giữa, s cao).
const DAI = 8.3333, NGAN = 3.6667, BO = 2.6667, K = 0.4477;
const diem = (H, tam, n = 4) => (u, s) => (H.dung ? [tam[0] + s, tam[1] + u] : [tam[0] + u, tam[1] + s]).map((v) => `${+v.toFixed(n)}`.replace(/^(-?)0\./, "$1.")).join(" ");
const manh = (H) => { const P = diem(H, H.khung), a = NGAN, k = 2 * K, goc = (i, j) => `M${P(i * (DAI - 3), j * a)}L${P(i * (DAI - 2), j * a)}C${P(i * (DAI - k), j * a)} ${P(i * DAI, j * (a - k))} ${P(i * DAI, j * (a - 2))}`, giua = (j) => `M${P(-1.6667, j * a)}L${P(1.6667, j * a)}`; return { g0: goc(-1, -1), g1: goc(1, -1), g2: goc(1, 1), g3: goc(-1, 1), m0: giua(-1), m1: giua(1) }; };
/** Ô: a, b là hai cạnh dài dịch đi bao nhiêu theo s, w là mỗi đầu dài thêm, k là hai đầu cong về phía s cao (uốn theo cung tròn nên dày mỏng không đổi). no: lùi ra bằng nửa nét cho bản tô. */
const oDang = (H, no = 0) => ([a, b, w, k]) => {
  const P0 = diem(H, H.o, a || b || w || k ? 1 : 4), L = DAI + w + no, s1 = a - NGAN - no, s2 = b + NGAN + no, r = Math.min(BO, (s2 - s1) / 2 - no) + no, c = r * K, e = L - r, q = k ? DAI ** 2 / (2 * k) : 0;
  const P = (u, s) => (k ? P0((q - s) * Math.sin(u / q), q - (q - s) * Math.cos(u / q)) : P0(u, s)), h = k ? (4 / 3) * Math.tan(e / q / 2) * q : 0; // điểm điều khiển nằm trên tiếp tuyến ở hai đầu cung
  const tt = (d, s) => { const x = (q - s) * Math.sin((d * e) / q), y = q - (q - s) * Math.cos((d * e) / q), l = (h * (q - s)) / q; return P0(x - d * l * Math.cos(e / q), y - l * Math.sin(e / q)); };
  const canh = (s, d) => (k ? `C${tt(-d, s)} ${tt(d, s)} ${P(d * e, s)}` : `L${P(d * e, s)}`);
  return `M${P(-e, s1)}${canh(s1, 1)}C${P(L - c, s1)} ${P(L, s1 + c)} ${P(L, s1 + r)}L${P(L, s2 - r)}C${P(L, s2 - c)} ${P(L - c, s2)} ${P(e, s2)}${canh(s2, -1)}C${P(c - L, s2)} ${P(-L, s2 - c)} ${P(-L, s2 - r)}L${P(-L, s1 + r)}C${P(-L, s1 + c)} ${P(c - L, s1)} ${P(-e, s1)}Z`;
};
/** o: mốc của cả ô (o: gốc xoay, tx, ty, r); dang: mốc a, b, w, k của ô; khung: mốc từng bộ phận của khung đứt. */
export const choNgoi = (dur, H, { o, dang, khung, nac = 0.25 }) => {
  const f = ["a", "b", "w", "k"].map((n) => (dang[n] ? doc("tx", dang[n], dur) : () => 0)), { o: goc, ...oMoc } = o, M = manh(H);
  const P = dangNe(dur, "o", (t) => f.map((g) => g(t)), [nac, nac, 0.2, nac], { o: H.o.join(" "), up: "ca", tranh: Object.values(oMoc) });
  const g = (c) => Object.entries(M).map(([n, d]) => net(H.nhom?.[n] ?? n, d, c)).join(""), v = oDang(H), t = oDang(H, 1);
  return {
    spec: spec(dur, { ca: { o: goc ?? H.o.join(" "), ...oMoc }, ...P.bp, ...khung }, { tron: true }),
    ve: { outline: g(2) + lopDang(P, v, "net"), "outline-duo": mo(0.3, lopDang(P, v, "mang", 2)) + g(1) + lopDang(P, v, "net"), fill: g(2) + lopDang(P, t, "mang"), "fill-duo": mo(0.4, g(2)) + lopDang(P, t, "mang") },
  };
};
// ===== move-to-bottom: hai góc đáy khung đứt là hai cánh cửa sập =====
export const H = { dung: false, o: [12, 18], khung: [12, 6], nhom: { g0: "noc", g1: "noc", m0: "noc" } };
/** o: mốc ty của ô; bep: mép trên lún xuống; cua: góc hai cánh cửa (dương là sập xuống); noc: phần trên khung; then: nét giữa đáy. */
export const cuaSap = (dur, { o, bep, cua, noc, then }) => {
  const doi = (m, x) => m.split(",").map((i) => { const [t, v] = i.trim().split(" "); return `${t} ${+(v * x).toFixed(3)}`; }).join(", ");
  return choNgoi(dur, H, { o: { ty: o }, dang: { a: bep, w: doi(bep, 0.38) }, khung: {
    noc: { o: "12 6", ty: noc }, m1: { o: "12 9.6667", ty: then },
    g2: { o: "20.3333 7.6667", ty: noc, r: doi(cua, -1) }, g3: { o: "3.6667 7.6667", ty: noc, r: cua },
  } });
};
export default {
  y: "Cửa sập: ô nhổm lên áp sát đáy khung đứt, hai góc đáy khung khép lại đỡ, rồi sập mở xuống hai bên như cánh cửa, ô rơi sầm xuống chỗ dưới cùng, bẹp dí một nhịp, nét giữa đáy rớt theo, rồi ô phồng lại và hai cánh cửa bật khép",
  ...cuaSap(880, {
    o: "150S -.7, 200L -.7, 310F 1, 420L 1, 560S -.5, 700S .15, 820S 0", bep: "306L 0, 365O 2.1, 425L 2.1, 560S -.5, 700S 0",
    cua: "150S -9, 205L -9, 330S 46, 430L 44, 590S -7, 740S 0", noc: "150S 1.1, 215L 1.1, 330O -.85, 430L -.75, 600S .3, 760S 0",
    then: "150S -.3, 222L -.3, 355S 2.6, 420L 2.4, 590S -.5, 750S 0",
  }),
};
