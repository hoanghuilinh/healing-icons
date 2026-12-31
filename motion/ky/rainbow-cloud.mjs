import { spec, net, mang, mo, khoet, AN } from "./_dung.mjs";
// Ba dải cầu vồng là ba cung đồng tâm, mỗi dải vẽ từ mây (đầu phải) vòng qua đỉnh rồi đổ xuống chân trái. Nét lúc động dài hơn nét nghỉ một đoạn dưới chân để dải đổ quá đà rồi rút về.
const D = Math.PI / 180, X = 11.6667, Y = 13.6667, n4 = (v) => +v.toFixed(4);
const BAN = [2.6667, 6.3333, 10], DAI = [0.9, 1.6, 2.4];
const goc = (k) => [[-67.4, -48.06, -31.63], [-51.3, -43.2, -28.7]][k];
/** Một dải: bán kính r, từ góc a ở phía mây; them: đoạn nối dưới chân. Cung chia đoạn 2,5 độ để d đo đúng. */
const cung = (r, a, them = 0) => { const n = Math.ceil((180 + a) / 2.5); return "M" + Array.from({ length: n + 1 }, (_, i) => { const w = (a - ((180 + a) * i) / n) * D; return `${n4(X + r * Math.cos(w))} ${n4(Y + r * Math.sin(w))}`; }).join("L") + `V${n4(15 + them)}`; };
const dai = (r, a) => (180 + a) * D * r + 1.3333;
const MAY = "M19 12.3333C17.204 12.3333 15.7027 13.5253 15.1973 15.1547C14.9253 15.0613 14.6373 15 14.3333 15C12.86 15 11.6667 16.1947 11.6667 17.6667C11.6667 19.1387 12.86 20.3333 14.3333 20.3333H19C21.2093 20.3333 23 18.5427 23 16.3333C23 14.124 21.2093 12.3333 19 12.3333Z";
const MAYT = "M14.5931 14.0103C15.4243 12.4269 17.0729 11.3333 19 11.3333C21.7616 11.3333 24 13.5717 24 16.3333C24 19.0949 21.7616 21.3333 19 21.3333H14.3333C12.3074 21.3333 10.6667 19.6907 10.6667 17.6667C10.6667 15.6427 12.3074 14 14.3333 14C14.4216 14 14.5081 14.0036 14.5931 14.0103Z";
const NEN = "M5.3333 13.6667C5.3333 10.1689 8.1689 7.3333 11.6667 7.3333C15.1645 7.3333 17.4709 9.3761 16.2729 9.8873C15.2383 10.3289 14.2039 10.9197 13.5 11.7708C13.0125 11.2393 12.4447 11 11.6667 11C10.1939 11 9 12.1939 9 13.6667V15.3333H5.3333V13.6667Z";
/** Các dải thu lên rồi đổ xuống. thu: phần còn lại lúc ngắn nhất (từ trong ra ngoài); luc: [bắt đầu thu, thu xong, bắt đầu đổ, chạm đất]; qua: đổ quá chân bao xa; ve: lúc rút về đúng chỗ. */
export const caVong = (dur, { con, luc, qua, ve, may }) => {
  const HIEN = `0L 1, ${dur - 1.2}L 1, ${dur - 0.6}L 0`, bp = { yen: { o: "12 12", op: `0L 0, ${dur - 1.2}L 0, ${dur - 0.6}L 1` }, may: { o: "24 21.3333", ...may } };
  // "c" theo góc đầu nét của Outline, Outline Duo, Fill Duo; "f" theo Fill.
  [0, 1].forEach((k) => BAN.forEach((r, i) => {
    const L = dai(r, goc(k)[i]), E = L + DAI[i], d = (u) => n4((1 - u / E) / 1.01), [a, b, c, e] = luc(i);
    bp["cf"[k] + i] = { o: "12 12", op: HIEN, d: `0L ${d(L)}, ${a}L ${d(L)}, ${b}G ${d(L * con[i])}, ${c}L ${d(L * con[i])}, ${e}S ${d(L + qua[i])}, ${ve(i)}G ${d(L)}` };
  }));
  // Nền nhạt giữa hai dải trong: một nét đen đầu tròn quét từ dưới chân lên (đầu nét ở chân dải cách gốc 4 đơn vị), dừng ở dải nào đang co nhiều hơn.
  const [a, b, c, e] = luc(1), LQ = Math.PI * 4.5 + 5.3333, d = (u) => n4((1 - u / LQ) / 1.01), gocCo = Math.max(...[0, 1].map((i) => (dai(BAN[i], goc(0)[i]) * (1 - con[i]) - 1.3333) / BAN[i])), g = 5.2 + 4.5 * gocCo;
  bp.quet = { o: "12 12", op: HIEN, d: `0L ${d(1.5)}, ${a}L ${d(3)}, ${b}G ${d(g)}, ${c}L ${d(g)}, ${e}S ${d(3.6)}, ${e + 25}L ${d(1.5)}` };
  return bp;
};
const day = (k, c) => BAN.map((r, i) => net("yen", cung(r, goc(k)[i]), c) + net("cf"[k] + i, cung(r, goc(k)[i], DAI[i]), c, AN));
const QUET = `<path data-part="quet" ${AN} fill="none" stroke="#000" stroke-width="4.2" stroke-linecap="round" d="M7.1667 19V${Y}${Array.from({ length: 72 }, (_, i) => { const w = (180 + 2.5 * (i + 1)) * D; return `L${n4(X + 4.5 * Math.cos(w))} ${n4(Y + 4.5 * Math.sin(w))}`; }).join("")}"/>`;
const DUR = 920;
export default {
  y: "Mây hít vào kéo ba dải cầu vồng co lên khỏi mặt đất, rồi bật ngược xuống, phóng từng dải đổ xuống lần lượt từ trong ra ngoài, dải nào cũng đổ quá chân một chút rồi rút về",
  spec: spec(DUR, caVong(DUR, {
    con: [0.7, 0.75, 0.79], luc: (i) => [20 * i, 225 - 15 * i, 235 + 45 * i, 420 + 65 * i], qua: [0.8, 1.4, 2.1], ve: (i) => 640 + 60 * i,
    may: { sx: "190O 1.06, 235L 1.06, 440O .97, 660G 1.01, 800G 1", sy: "190O .87, 235L .87, 440O 1, 660G 1.02, 800G 1", ty: "190O -.4, 235L -.4, 440O 1.7, 660G -.2, 800G 0", tx: "40O -.2, 800L -.2, 920G 0" },
  }), { tron: true }),
  ve: {
    outline: day(0, 1).join("") + net("may", MAY, 2),
    "outline-duo": khoet(QUET, mang("nen", NEN, 2, 'opacity=".3"')) + mang("may", MAY, 2, 'opacity=".3"') + day(0, 1).join("") + net("may", MAY),
    fill: day(1, 1).join("") + mang("may", MAYT, 2),
    "fill-duo": day(0, 2).map((x, i) => mo([0.4, 0.2, 0.4][i], x)).join("") + mang("may", MAYT),
  },
};
