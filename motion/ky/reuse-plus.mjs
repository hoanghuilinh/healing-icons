import { spec, net, mang, mo, AN } from "./_dung.mjs";
const PHAI = "M20.3333 6.3333v11.3333c0 1.4667-1.1933 2.6667-2.6667 2.6667H6.6667", TRAI = "M3.6667 17.6667v-11.3333c0-1.4667 1.1933-2.6667 2.6667-2.6667H17.3333", CANHP = "M6.6667 20.3333l2.6667 2.6667", CANHT = "M17.3333 3.6667l-2.6667-2.6667", NGANG = "M8.3333 12h7.3333", DOC = "M12 8.3333v7.3333";
const PHAIT = "M9.3333 24a1 1 0 0 1-.7067-.2933l-2.6667-2.6667A1 1 0 0 1 6.6667 19.3333h11c.92 0 1.6667-.7467 1.6667-1.6667v-11.3333a1 1 0 0 1 2 0v11.3333A3.6707 3.6707 0 0 1 17.6667 21.3333H9.08l.96.96A1 1 0 0 1 9.3333 24", TRAIT = "M3.6667 18.6667a1 1 0 0 1-1-1v-11.3333A3.6707 3.6707 0 0 1 6.3333 2.6667h8.5867l-.96-.96A1 1 0 1 1 15.3733.2933l2.6667 2.6667A1 1 0 0 1 17.3333 4.6667H6.3333c-.92 0-1.6667.7467-1.6667 1.6667v11.3333a1 1 0 0 1-1 1";
const NEN = "M20 17.44V6.56C20 5.1467 18.8533 4 17.44 4H6.56C5.1467 4 4 5.1467 4 6.56v10.88C4 18.8533 5.1467 20 6.56 20h10.88c1.4133 0 2.56-1.1467 2.56-2.56";
// Đường chạy của mũi tên bên phải: từ đuôi của nó, xuống cạnh phải, qua cạnh dưới, lên cạnh trái, tới chỗ mũi của mũi tên kia (nửa vòng khung).
// Mũi tên kia chạy y hệt ở phía đối diện nên tới nơi là đổi chỗ cho nhau, trùng hình cũ.
const G = (Math.PI * 4) / 3, CHANG = [[11.3333, 20.3333, 6.3333, 90], [G, 17.6667, 17.6667, 0], [11.3333, 17.6667, 20.3333, 180], [G, 6.3333, 17.6667, 90], [11.3333, 3.6667, 17.6667, 270], [G, 6.3333, 6.3333, 180], [13, 6.3333, 3.6667, 360]];
const RAD = Math.PI / 180, DAI = 26.5227, BUOC = 31.044, HET = 60;
/** Điểm ở quãng s: [x, y, hướng chạy (độ)]. */
const diem = (s) => { for (const [i, [l, x, y, g]] of CHANG.entries()) { if (s <= l || i === 6) return i % 2 ? [x + 2.6667 * Math.cos((g + (s / l) * 90) * RAD), y + 2.6667 * Math.sin((g + (s / l) * 90) * RAD), g + 90 + (s / l) * 90] : [x + s * Math.cos(g * RAD), y + s * Math.sin(g * RAD), g]; s -= l; } };
const n = (v) => +v.toFixed(3);
/** Đường từ quãng a tới quãng b, đi xuôi hoặc ngược; doi: mũi tên đối diện. */
const duong = (a, b, doiDien) => {
  const moc = []; let q = 0;
  for (const [l] of CHANG) { q += l; moc.push(q); }
  const giua = moc.filter((m) => m > Math.min(a, b) + 0.0133 && m < Math.max(a, b) - 0.0133), ds = [a, ...(b > a ? giua : giua.reverse()), b];
  const xy = (s) => { const [x, y] = diem(s); return doiDien ? `${n(24 - x)} ${n(24 - y)}` : `${n(x)} ${n(y)}`; };
  return ds.map((s, i) => { if (!i) return `M${xy(s)}`; const t = (s + ds[i - 1]) / 2, k = moc.findIndex((m) => t < m); return k % 2 ? `A2.6667 2.6667 0 0 ${b > a ? 1 : 0} ${xy(s)}` : `L${xy(s)}`; }).join("");
};
// Quãng của mũi và của đuôi theo thời gian [ms, quãng, tốc độ]: đuôi rút lại lấy đà, mũi phóng trước, chậm lại ở góc bo, đuôi đuổi theo sau.
const TOI = DAI + BUOC, MUI = [[0, DAI, 0], [150, 24, 0], [228, 26.6667, 0.0533], [306, 30.9333, 0.056], [404, 42.4667, 0.0573], [479, 46.6, 0.0573], [612, TOI + 0.8, 0], [790, TOI, 0]], DUOI = [[0, 0, 0], [150, 8.6667, 0], [660, BUOC + 0.8, 0], [800, BUOC, 0]];
/** Quãng lúc t, nối trơn qua các mốc. */
const luc = (moc, t) => { const k = moc.findIndex((m) => m[0] >= t); if (k === 0) return moc[0][1]; if (k < 0) return moc.at(-1)[1]; const [t0, a, u] = moc[k - 1], [t1, b, v] = moc[k], l = t1 - t0, x = (t - t0) / l; return a + (b - a) * x * x * (3 - 2 * x) + l * (u * x * (1 - x) ** 2 - v * x * x * (1 - x)); };
// Lúc DOI thì đuôi chưa tới M1 còn mũi đã qua M2: đổi chỗ nối của hai nửa thân từ M1 sang M2 mà mắt không thấy.
const M1 = 23.2, M2 = 32.8, DOI = 379, XONG = 812, BUOC_T = 25 / 3;
const LAY = Array.from({ length: 97 }, (_, i) => n((i + 1) * BUOC_T)).filter((t) => t < XONG - 1), theo = (moc, f) => `0L ${f(luc(moc, 0)).toFixed(4)}, ` + LAY.map((t) => `${t}L ${f(luc(moc, t)).toFixed(4)}`).join(", ");
const o = "12 12", DUR = 960, an1 = `0L 0, 1L 1, ${DOI}L 1, ${DOI + 1}L 0`, an2 = `0L 0, ${DOI - 1}L 0, ${DOI}L 1, ${XONG}L 1, ${XONG + 1}L 0`;
// Cánh của đầu tên đi dọc đường góc bo. Cánh ngắn lại một phần năm để qua góc không ra khỏi khung.
const di = (f) => theo(MUI, (s) => f(diem(s))), [X0, Y0] = [6.6667, 20.3333];
const canh = (h) => ({ o: h > 0 ? "6.6667 20.3333" : "17.3333 3.6667", tx: di(([x]) => h * (x - X0)), ty: di(([, y]) => h * (y - Y0)), r: di(([, , g]) => g - 180), op: `0L 0, 1L 1, ${XONG}L 1, ${XONG + 1}L 0`, d: "140O .22, 600L .22, 770G 0" });
const chay = (c) => [false, true].map((q) => net("d1", duong(M1, 0, q), c, AN) + net("m1", duong(M1, HET, q), c, AN) + net("d2", duong(M2, 0, q), c, AN) + net("m2", duong(M2, HET, q), c, AN)).join("") + net("canh1", CANHP, c, AN) + net("canh2", CANHT, c, AN);
const than = (c, nghi = [PHAI + "l2.6667 2.6667", TRAI + "l-2.6667-2.6667"].map((d) => net("yen", d, c)).join("")) => nghi + chay(c), to = (c) => mang("yen", PHAIT, c) + mang("yen", TRAIT, c), cong = (c) => net("cong", NGANG, c) + net("cong", DOC, c);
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
