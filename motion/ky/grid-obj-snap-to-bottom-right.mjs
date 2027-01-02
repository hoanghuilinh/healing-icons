import { nhan } from "./grid-empty-obj-bottom-left.mjs";
import { oHut, CHO } from "./grid-obj-snap-to-bottom-left.mjs";
// Ô thu nhỏ lại thành khách đi chơi, khung nào tới lượt thì bốn góc đứt nở ra đủ rộng cho khách lọt qua và ngồi gọn trong lòng, hở đều quanh ô; khách đi thì khép lại. Ô và khung không bao giờ đè lên nhau.
// NO: bốn góc khung nở ra mỗi chiều; NGOI: cạnh ô lùi vào lúc ngồi trong khung; LACH: lùi vào theo chiều ngang đường chạy lúc lách qua miệng khung.
const NO = 1.95, NGOI = 1, LACH = 2.1, n4 = (v) => +v.toFixed(4);
/**
 * Một vòng qua ba khung rồi về nhà. loi: thứ tự các chỗ, chỗ đầu là nhà; qua: mỗi lần tới nơi ô lấn quá bao nhiêu; keo: khung có bị lôi theo phần lấn không;
 * lan: cú lấn lúc về nhà; cuoi: ô bẹp bao nhiêu lúc về nhà. T: khung hình bắt đầu, B: mỗi chặng bao nhiêu khung hình. Mốc đếm bằng khung 60 Hz.
 */
export const motVong = (loi, { dur, qua, keo, lan, cuoi, T = 5, B = 11 }) => {
  const nha = CHO[loi[0]], cho = [...loi, loi[0]], di = { x: [], y: [] }, lui = { x: ["0"], y: ["0"] }, K = {}, dat = (o, k, ...m) => (o[k] ??= []).push(...m);
  for (let h = 0; h < 4; h++) {
    const t = T + h * B, [p, q] = [cho[h], cho[h + 1]], i = CHO[p][0] === CHO[q][0] ? 1 : 0, doc = "xy"[i], ngang = "xy"[1 - i], a = CHO[p][i] - nha[i], b = CHO[q][i] - nha[i], s = Math.sign(b - a), ve = h === 3, l = ve ? lan : qua;
    dat(di, doc, ...(h ? [] : [`3S ${-s * 0.4}`]), `${t}L ${h ? n4(a) : -s * 0.4}`, `${t + 7}S ${n4(b + s * l)}`, `${t + 11}S ${n4(b)}`);
    dat(lui, ngang, `${t - 2.5}L ${h ? NGOI : 0}`, `${t + 1}S ${LACH}`, `${t + 5.5}L ${LACH}`, `${t + 8.5}S ${ve ? 0 : NGOI}`);
    if (!h) dat(lui, doc, `${t}L 0`, `${t + 4}S ${NGOI}`);
    if (ve) dat(lui, doc, `${t + 4}L ${NGOI}`, `${t + 7}S 0`);
    for (const g of [-1, 1]) {
      // Khung sắp đón: mở ngang trước, mép xa nở khi ô sắp tới, mép gần nở sau khi khung cũ đã rút mép của nó (hai khung không chạm nhau).
      if (!ve) { dat(K, q + ngang + g, `${t - 2}L 0`, `${t + 2.5}S ${n4(g * NO)}`); dat(K, q + doc + g, ...(g === s ? [`${t + 1}L 0`, `${t + 5}S ${n4(g * NO)}`] : [`${t + 4}L 0`, `${t + 7.5}S ${n4(g * NO)}`])); }
      if (h) { const khep = (u, v) => [`${u}L ${n4(g * NO)}`, `${v}S ${-g * 0.35}`, `${v + 5}S 0`]; dat(K, p + ngang + g, ...khep(t + 5, t + 9)); dat(K, p + doc + g, ...(g === s ? khep(t + 4, t + 7.5) : khep(t + 2, t + 6))); }
    }
    if (keo && !ve) dat(K, q + "k" + doc, `${t + 4.5}L 0`, `${t + 7}O ${n4(s * l)}`, `${t + 11}S 0`);
    if (ve) { // về nhà: cạnh sau dồn lên cạnh trước, hai cạnh bên phình.
      const be = (k) => `, ${t + 7}L 0, ${t + 10}O ${n4(k)}, ${t + 15}S ${n4(-k * 0.2)}, ${t + 21}S 0`, L = (k) => lui[k].slice(1).join(", ");
      const cuoiX = (m) => m.replace(/, [\d.]+S 0$/, `, ${t + 7}S 0`), canh = (k, dau) => cuoiX(nhan(dau, L(k))) + be(k === doc ? (dau === s ? 0 : dau * cuoi) : -dau * cuoi * 0.35);
      const khung = Object.fromEntries(loi.slice(1).map((n) => [n, { ...Object.fromEntries(["x", "y"].filter((k) => K[n + "k" + k]).map((k) => ["t" + k, K[n + "k" + k].join(", ")])),
        goc: Object.fromEntries([["a", -1, -1], ["b", 1, -1], ["c", 1, 1], ["d", -1, 1]].map(([c, x, y]) => [c, { tx: K[n + "x" + x].join(", "), ty: K[n + "y" + y].join(", ") }])) }]));
      return oHut(dur, loi[0], { tx: di.x.join(", "), ty: di.y.join(", "), x0: canh("x", 1), x1: canh("x", -1), y0: canh("y", 1), y1: canh("y", -1) }, khung);
    }
  }
};
export default {
  y: "Đi một vòng chào hàng xóm: ô co mình lại rời góc, khung bên trái nở bung bốn góc đón nó vào ngồi gọn trong lòng, nó lại lách ra chạy lên khung trên, sang khung phải, khung nào khách đi thì khép lại, đủ vòng thì ô tụt về nhà nở ra ngồi phịch",
  ...motVong(["c", "d", "a", "b"], { dur: 1100, qua: 0.3, lan: 0.3, cuoi: 1.5 }),
};
