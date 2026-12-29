import { spec, net, mang, mo, AN } from "./_dung.mjs";
// Cung vẽ từ đuôi tới đầu nên d âm là rút đuôi. Đầu tên là hai cánh vẽ từ mũi ra: lúc quay hai cánh ngắn lại (nét vẫn dày 1,5)
// để cánh ngoài không ra khỏi khung và cánh trong không quệt vào dấu ở giữa. Lúc nghỉ là nét liền (yen), không có nét đứt, cho mép trùng hình gốc.
export const CUNG = "M1.853 10.227a7.25 7.25 0 1 0 .452-4.014", DAU = "M1.88 3.305L2.288 6.25L5.232 5.843",
  TO = "M9 1a7.97 7.97 0 0 0-6.262 3.033l-.115-.83a.75.75 0 0 0-1.486.206l.408 2.944a.75.75 0 0 0 .846.64l2.944-.407c.41-.057.697-.435.64-.846s-.442-.69-.845-.64l-1.457.2A6.47 6.47 0 0 1 9 2.501c3.584 0 6.5 2.915 6.5 6.5s-2.916 6.5-6.5 6.5a6.48 6.48 0 0 1-6.407-5.4.75.75 0 0 0-1.478.252A7.975 7.975 0 0 0 9 17c4.411 0 8-3.589 8-8s-3.589-8-8-8";
/** Hai cánh của đầu tên, mỗi cánh vẽ từ mũi ra. */
export const canh = (dau, c) => { const [a, m, b] = dau.slice(1).split("L"); return net("canh", `M${m}L${a}`, c, AN) + net("canh", `M${m}L${b}`, c, AN); };
/** Đổi nét liền sang cung và hai cánh rời trong lúc động, đổi lại lúc t. */
export const doi = (t) => ({ yen: `0L 1, 1L 0, ${t}L 0, ${t + 1}L 1`, dong: `0L 0, 1L 1, ${t}L 1, ${t + 1}L 0` });
export const DIA = "M9 16.25a7.25 7.25 0 1 0 0-14.5 7.25 7.25 0 0 0 0 14.5";
const o = "9 9";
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
const TICH = "M6.125 9.227L7.952 11.25L11.875 6.25";
export default {
  y: "Mũi tên vòng lùi lại rút đuôi lấy đà rồi quay trọn một vòng, vừa về đích thì nét tích ở giữa quất ra dài hết nét",
  spec: spec(960, {
    ...quayVong(-1, 626),
    tich: { o: "9 9", d: "130O .25, 525L .25, 645S 0", s: "130O .9, 535L .9, 690O 1.14, 860G 1", r: "130O -12, 525L -12, 665S 4, 850G 0" },
  }, { tron: true }),
  ve: veVong(CUNG, DAU, TO, (c) => net("tich", TICH, c)),
};
