import { spec, net, mang, mo, AN } from "./_dung.mjs";
const PHAI = "M15.25 4.75v8.5c0 1.1-.895 2-2 2H5", TRAI = "M2.75 13.25v-8.5c0-1.1.895-2 2-2H13", CANHP = "M5 15.25l2 2", CANHT = "M13 2.75l-2-2", NGANG = "M6.25 9h5.5", DOC = "M9 6.25v5.5";
const PHAIT = "M7 18a.75.75 0 0 1-.53-.22l-2-2A.75.75 0 0 1 5 14.5h8.25c.69 0 1.25-.56 1.25-1.25v-8.5a.75.75 0 0 1 1.5 0v8.5A2.753 2.753 0 0 1 13.25 16H6.81l.72.72A.75.75 0 0 1 7 18", TRAIT = "M2.75 14a.75.75 0 0 1-.75-.75v-8.5A2.753 2.753 0 0 1 4.75 2h6.44l-.72-.72A.75.75 0 1 1 11.53.22l2 2A.75.75 0 0 1 13 3.5H4.75c-.69 0-1.25.56-1.25 1.25v8.5a.75.75 0 0 1-.75.75";
const NEN = "M15 13.08V4.92C15 3.86 14.14 3 13.08 3H4.92C3.86 3 3 3.86 3 4.92v8.16C3 14.14 3.86 15 4.92 15h8.16c1.06 0 1.92-.86 1.92-1.92";
// Đường chạy của mũi tên bên phải: từ đuôi của nó, xuống cạnh phải, qua cạnh dưới, lên cạnh trái, tới chỗ mũi của mũi tên kia (nửa vòng khung).
// Mũi tên kia chạy y hệt ở phía đối diện nên tới nơi là đổi chỗ cho nhau, trùng hình cũ.
const G = Math.PI, CHANG = [[8.5, 15.25, 4.75, 90], [G, 13.25, 13.25, 0], [8.5, 13.25, 15.25, 180], [G, 4.75, 13.25, 90], [8.5, 2.75, 13.25, 270], [G, 4.75, 4.75, 180], [9.75, 4.75, 2.75, 360]];
const RAD = Math.PI / 180, DAI = 19.892, BUOC = 23.283, HET = 45;
/** Điểm ở quãng s: [x, y, hướng chạy (độ)]. */
const diem = (s) => { for (const [i, [l, x, y, g]] of CHANG.entries()) { if (s <= l || i === 6) return i % 2 ? [x + 2 * Math.cos((g + (s / l) * 90) * RAD), y + 2 * Math.sin((g + (s / l) * 90) * RAD), g + 90 + (s / l) * 90] : [x + s * Math.cos(g * RAD), y + s * Math.sin(g * RAD), g]; s -= l; } };
const n = (v) => +v.toFixed(3);
/** Đường từ quãng a tới quãng b, đi xuôi hoặc ngược; doi: mũi tên đối diện. */
const duong = (a, b, doiDien) => {
  const moc = []; let q = 0;
  for (const [l] of CHANG) { q += l; moc.push(q); }
  const giua = moc.filter((m) => m > Math.min(a, b) + 0.01 && m < Math.max(a, b) - 0.01), ds = [a, ...(b > a ? giua : giua.reverse()), b];
  const xy = (s) => { const [x, y] = diem(s); return doiDien ? `${n(18 - x)} ${n(18 - y)}` : `${n(x)} ${n(y)}`; };
  return ds.map((s, i) => { if (!i) return `M${xy(s)}`; const t = (s + ds[i - 1]) / 2, k = moc.findIndex((m) => t < m); return k % 2 ? `A2 2 0 0 ${b > a ? 1 : 0} ${xy(s)}` : `L${xy(s)}`; }).join("");
};
// Quãng của mũi và của đuôi theo thời gian [ms, quãng, tốc độ]: đuôi rút lại lấy đà, mũi phóng trước, chậm lại ở góc bo, đuôi đuổi theo sau.
const TOI = DAI + BUOC, MUI = [[0, DAI, 0], [150, 18, 0], [228, 20, 0.04], [306, 23.2, 0.042], [404, 31.85, 0.043], [479, 34.95, 0.043], [612, TOI + 0.6, 0], [790, TOI, 0]], DUOI = [[0, 0, 0], [150, 6.5, 0], [660, BUOC + 0.6, 0], [800, BUOC, 0]];
/** Quãng lúc t, nối trơn qua các mốc. */
const luc = (moc, t) => { const k = moc.findIndex((m) => m[0] >= t); if (k === 0) return moc[0][1]; if (k < 0) return moc.at(-1)[1]; const [t0, a, u] = moc[k - 1], [t1, b, v] = moc[k], l = t1 - t0, x = (t - t0) / l; return a + (b - a) * x * x * (3 - 2 * x) + l * (u * x * (1 - x) ** 2 - v * x * x * (1 - x)); };
// Lúc DOI thì đuôi chưa tới M1 còn mũi đã qua M2: đổi chỗ nối của hai nửa thân từ M1 sang M2 mà mắt không thấy.
const M1 = 17.4, M2 = 24.6, DOI = 379, XONG = 812, BUOC_T = 25 / 3;
const LAY = Array.from({ length: 97 }, (_, i) => n((i + 1) * BUOC_T)).filter((t) => t < XONG - 1), theo = (moc, f) => `0L ${f(luc(moc, 0)).toFixed(4)}, ` + LAY.map((t) => `${t}L ${f(luc(moc, t)).toFixed(4)}`).join(", ");
const o = "9 9", DUR = 960, an1 = `0L 0, 1L 1, ${DOI}L 1, ${DOI + 1}L 0`, an2 = `0L 0, ${DOI - 1}L 0, ${DOI}L 1, ${XONG}L 1, ${XONG + 1}L 0`;
// Cánh của đầu tên đi dọc đường góc bo. Cánh ngắn lại một phần năm để qua góc không ra khỏi khung.
const di = (f) => theo(MUI, (s) => f(diem(s))), [X0, Y0] = [5, 15.25];
const canh = (h) => ({ o: h > 0 ? "5 15.25" : "13 2.75", tx: di(([x]) => h * (x - X0)), ty: di(([, y]) => h * (y - Y0)), r: di(([, , g]) => g - 180), op: `0L 0, 1L 1, ${XONG}L 1, ${XONG + 1}L 0`, d: "140O .22, 600L .22, 770G 0" });
const chay = (c) => [false, true].map((q) => net("d1", duong(M1, 0, q), c, AN) + net("m1", duong(M1, HET, q), c, AN) + net("d2", duong(M2, 0, q), c, AN) + net("m2", duong(M2, HET, q), c, AN)).join("") + net("canh1", CANHP, c, AN) + net("canh2", CANHT, c, AN);
const than = (c, nghi = [PHAI + "l2 2", TRAI + "l-2-2"].map((d) => net("yen", d, c)).join("")) => nghi + chay(c), to = (c) => mang("yen", PHAIT, c) + mang("yen", TRAIT, c), cong = (c) => net("cong", NGANG, c) + net("cong", DOC, c);
export default {
  y: "Hai mũi tên co lại lấy đà rồi đuổi nhau chạy dọc theo cạnh khung vuông, đổi chỗ cho nhau, vừa tới nơi thì dấu cộng ở giữa xoay bật một phần tư vòng",
  spec: spec(DUR, {
    yen: { o, op: `0L 1, 1L 0, ${XONG}L 0, ${XONG + 1}L 1` },
    d1: { o, op: an1, d: theo(DUOI, (v) => v / M1) }, m1: { o, op: an1, d: theo(MUI, (v) => 1 - (v - M1) / (HET - M1)) },
    d2: { o, op: an2, d: theo(DUOI, (v) => v / M2) }, m2: { o, op: an2, d: theo(MUI, (v) => 1 - (v - M2) / (HET - M2)) },
    canh1: canh(1), canh2: canh(-1),
    cong: { o, deu: 90, r: "140O -22, 480L -22, 665S 98, 830G 90", s: "140O .88, 590L .88, 700O 1.15, 860G 1" },
  }, { tron: true }),
  ve: {
    outline: than(1) + cong(2),
    "outline-duo": mang("nen", NEN, 2, 'opacity=".3"') + than(1) + cong(1),
    fill: than(1, to(1)) + cong(2),
    "fill-duo": mo(0.4, than(2, to(2))) + cong(1),
  },
};
