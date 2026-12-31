import { spec, net, mang, mo, AN } from "./_dung.mjs";
// Cung vẽ từ đuôi tới đầu nên d âm là rút đuôi. Đầu tên là hai cánh vẽ từ mũi ra: lúc quay hai cánh ngắn lại (nét vẫn dày 1,5)
// để cánh ngoài không ra khỏi khung và cánh trong không quệt vào dấu ở giữa. Lúc nghỉ là nét liền (yen), không có nét đứt, cho mép trùng hình gốc.
export const CUNG = "M2.4707 13.636a9.6667 9.6667 0 1 0 .6027-5.352", DAU = "M2.5067 4.4067L3.0507 8.3333L6.976 7.7907",
  TO = "M12 1.3333a10.6267 10.6267 0 0 0-8.3493 4.044l-.1533-1.1067a1 1 0 0 0-1.9813.2747l.544 3.9253a1 1 0 0 0 1.128.8533l3.9253-.5427c.5467-.076.9293-.58.8533-1.128s-.5893-.92-1.1267-.8533l-1.9427.2667A8.6267 8.6267 0 0 1 12 3.3347c4.7787 0 8.6667 3.8867 8.6667 8.6667s-3.888 8.6667-8.6667 8.6667a8.64 8.64 0 0 1-8.5427-7.2 1 1 0 0 0-1.9707.336A10.6333 10.6333 0 0 0 12 22.6667c5.8813 0 10.6667-4.7853 10.6667-10.6667s-4.7853-10.6667-10.6667-10.6667";
/** Hai cánh của đầu tên, mỗi cánh vẽ từ mũi ra. */
export const canh = (dau, c) => { const [a, m, b] = dau.slice(1).split("L"); return net("canh", `M${m}L${a}`, c, AN) + net("canh", `M${m}L${b}`, c, AN); };
/** Đổi nét liền sang cung và hai cánh rời trong lúc động, đổi lại lúc t. */
export const doi = (t) => ({ yen: `0L 1, 1L 0, ${t}L 0, ${t + 1}L 1`, dong: `0L 0, 1L 1, ${t}L 1, ${t + 1}L 0` });
export const DIA = "M12 21.6667a9.6666 9.6666 0 1 0 0-19.3333 9.6666 9.6666 0 0 0 0 19.3333";
const o = "12 12";
/** Vòng lùi rồi quay trọn một vòng theo chiều h (-1 ngược, 1 xuôi kim đồng hồ), về đích lúc t; them: kênh thêm cho cả vòng (giật theo dấu). */
export const quayVong = (h, t, them = {}) => {
  const r = `130G ${-22 * h}, ${t}S ${367 * h}, ${t + 180}G ${360 * h}`, s = `130O .95, ${t - 70}L .95, ${t + 80}G 1`, op = doi(t + 200);
  return { cung: { o, r, s, op: op.dong, d: `130O -.3, ${t - 220}L -.3, ${t + 20}S 0`, ...them }, yen: { o, r, s, op: op.yen, ...them }, canh: { o, r, s, op: op.dong, d: `130O .24, ${t - 60}L .24, ${t + 90}O 0`, ...them }, nen: { o, s, ...them } };
};
/** Bốn style của vòng, dấu nằm trên. to: cả vòng lúc nghỉ ở bản tô (hình gốc). */
export const veVong = (cung, ten, to, dau) => {
  const v = (c, nghi = net("yen", cung, c) + net("yen", ten, c)) => nghi + net("cung", cung, c, AN) + canh(ten, c);
  return { outline: v(1) + dau(2), "outline-duo": mang("nen", DIA, 2, 'opacity=".3"') + v(1) + dau(1), fill: v(1, mang("yen", to)) + dau(2), "fill-duo": mo(0.4, v(2, mang("yen", to, 2))) + dau(1) };
};
const TICH = "M8.1667 12.3027L10.6027 15L15.8333 8.3333";
export default {
  y: "Mũi tên vòng lùi lại rút đuôi lấy đà rồi quay trọn một vòng, vừa về đích thì nét tích ở giữa quất ra dài hết nét",
  spec: spec(960, {
    ...quayVong(-1, 626),
    tich: { o: "12 12", d: "130O .25, 525L .25, 645S 0", s: "130O .9, 535L .9, 690O 1.14, 860G 1", r: "130O -12, 525L -12, 665S 4, 850G 0" },
  }, { tron: true }),
  ve: veVong(CUNG, DAU, TO, (c) => net("tich", TICH, c)),
};
