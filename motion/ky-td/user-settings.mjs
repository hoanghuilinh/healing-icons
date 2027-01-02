import { spec, doc, ghi } from "./_td.mjs";
import goc from "../ky/user-settings.mjs";
import { thieu, moc, dua, hinh } from "./_vien.mjs";
const DUR = 1060, HAI = thieu([11.9888, 13.0013], [11.3061, 21.6348]), C = [18.3333, 18.3333], BK = 5.3333;
// Trục bánh đi một cung bezier từ góc dưới, vòng ngoài bờ vai lên cạnh tai; góc quay tính từ quãng lăn nên răng không trượt.
const B = [C, [23.6, 14.4], [23.4, 7.4], [18, 5]], tai = (u) => [0, 1].map((k) => (1 - u) ** 3 * B[0][k] + 3 * (1 - u) ** 2 * u * B[1][k] + 3 * (1 - u) * u * u * B[2][k] + u ** 3 * B[3][k]);
const D = [0]; for (let i = 1; i <= 100; i++) { const a = tai((i - 1) / 100), b = tai(i / 100); D.push(D[i - 1] + Math.hypot(b[0] - a[0], b[1] - a[1])); }
const TONG = D[100], toi = (s) => { if (s <= 0) return [C[0] - s * 0.8, C[1] - s * 0.5]; const i = Math.max(1, D.findIndex((x) => x >= Math.min(s, TONG) - 1e-9)); return tai((i - 1 + (s - D[i - 1]) / (D[i] - D[i - 1])) / 100); };
const len = doc("t", `120S -1.1, 440S ${TONG - 0.3}, 490L ${TONG - 0.3}`, DUR), lang = doc("t", "750L 0, 805O -.5, 930S 0", DUR);
// Tuột xuống nhanh dần (luỹ thừa 1,5), mỗi khung quay dưới 21 độ.
const quang = (t) => (t <= 490 ? len(t) : t < 750 ? (TONG - 0.3) * (1 - ((t - 490) / 260) ** 1.5) : lang(t));
const rang = { o: C.join(" "), deu: 45, tx: ghi((t) => toi(quang(t))[0] - C[0], DUR), ty: ghi((t) => toi(quang(t))[1] - C[1], DUR), r: ghi((t) => (-quang(t) / BK) * (180 / Math.PI), DUR) };
const nguoi = { o: "5.6 22", r: "150L 0, 420S -15, 565L -15, 750S 3, 890S -1, 1010S 0", tx: "150L 0, 420S -1.6, 565L -1.6, 750S 0" };
const vai = { o: "12 22.6667", up: "nguoi", sy: "220L 1, 440S .9, 565L .9, 750S 1.04, 900S 1" };
const M = dua(DUR, rang);
// Mỗi đầu hở giữ đúng khoảng cách tới trục bánh như lúc nghỉ.
const vien = (ho) => moc(DUR, HAI, vai, nguoi, (t) => { const c = M(t, C); return [[c, c]]; }, { ho, v: 1.6 });
export default {
  y: "Bánh răng lùi lấy đà rồi lăn leo vòng quanh bờ vai lên tận bên tai, người bị đè oằn nghiêng hẳn sang trái né đầu ra, rồi bánh lăn tuột về khớp vào góc, người bật thẳng dậy",
  spec: spec(DUR, {
    rang, nguoi, vai, dau: { o: "12 6", up: "nguoi", tx: "170L 0, 430S -1.6, 580L -1.6, 770S .6, 910S 0", ty: "220L 0, 440S 1, 565L 1, 750S -.3, 900S 0" },
    noi0: vien(8.2).noi0, noi1: vien(7.7).noi1,
  }, { tron: true }),
  // Bản tô: khoảng hở quanh bánh là chính bánh răng nới ra 2 đơn vị, đúng đường khoét của hình gốc.
  ve: hinh(goc.ve, HAI, (s) => { const R = s.match(/<path[^>]*data-part="rang"[^>]* d="(M22\.6667[^"]*)"/)?.[1]; return R ? s.replace(/<path data-part="rang" fill="#000"[^>]*>/, `<path data-part="rang" fill="#000" stroke="#000" stroke-width="4" stroke-linejoin="round" d="${R}"/><path data-part="rang" fill="#000" d="M18.3333 13.3333a5 5 0 1 0 0 10 5 5 0 0 0 0-10"/>`) : s; }),
};
