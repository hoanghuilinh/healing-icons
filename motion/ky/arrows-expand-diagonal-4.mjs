import { spec, net, mang, mo } from "./_dung.mjs";
import { chumTen } from "./arrows-all-directions.mjs";
import { yenNghi } from "./arrow-trend-down.mjs";
import { hinhCheo } from "./arrow-down-left.mjs";
import { oMo, VE_O, thanDong, canhDong, dauYen } from "./arrows-expand-diagonal-2.mjs";
// ===== Dùng chung cho arrows-expand-diagonal-3 đến -6: hai đầu mũi ở hai đầu một thân liền =====
/** h, v: góc khung của mũi a (1 là phải, xuống), mũi b ở góc đối. g: nửa khoảng cách hai mũi theo mỗi trục; canh: cánh; them: thân dài thêm tối đa. */
export const haiDau = (h, v, g, canh, them = 20) => [["a", h, v], ["b", -h, -v]].map(([p, i, j]) => ({ p, H: hinhCheo(i, j, [12 + g * i, 12 + g * j], { dai: 2 * g * Math.SQRT2, canh, toi: 2 * g * Math.SQRT2 + them, khuc: 0 }) }));
/** Dãy mốc nhân với k. */
export const nhanMoc = (m, k) => m.replace(/(-?[\d.]+)(?=\s*(,|$))/g, (x) => +(x * k).toFixed(4));
/**
 * a, b: hai mũi đi ra ngoài bao nhiêu (đơn vị, âm là vào tâm), thân tự dài ngắn theo nên luôn dính cả hai mũi. chung: mốc cho cả hai (nghieng: xoay cả hình quanh tâm; x, y);
 * rieng: [mốc thêm của a, của b] (cup, lech); k: ô mờ của Outline Duo đi theo bao nhiêu phần.
 */
export const moHai = (dur, [A, B], a, b, { chung = {}, rieng = [{}, {}], k = 0.8 } = {}) => {
  const tam = A.H.dai / 2, { btl, ...o } = chumTen(dur, [{ ...A, moc: { mui: a, duoi: nhanMoc(b, -1), ...chung, ...rieng[0] }, tam }, { ...B, moc: { mui: b, ...chung, ...rieng[1] }, tam }]);
  return btl && { yen: yenNghi(dur), ...oMo(dur, A.H.huong, a, b, k, chung.nghieng ? { r: chung.nghieng } : {}), ...o };
};
/** Bốn style. than: thân đặc lúc nghỉ [fill, fill-duo]; dau: đầu mũi [fill, fill-duo]; cong(c): nét thêm cho thân (nấc cong). */
export const veHai = ([A, B], than, dau, cong = () => "") => {
  const t = (c) => thanDong(A, c) + cong(c), d = canhDong(A) + canhDong(B), q = (H) => H.mui.map((n) => +n.toFixed(4)).join(" "), ty = (c) => net("yen", `M${q(A.H)}L${q(B.H)}`, c), dy = dauYen(A.H) + dauYen(B.H), to = (i) => dau[i].map((x) => mang("yen", x)).join("");
  return { outline: ty(2) + t(2) + dy + d, "outline-duo": VE_O + ty(1) + t(1) + dy + d, fill: mang("yen", than[0], 2) + t(2) + to(0) + d, "fill-duo": mo(0.4, mang("yen", than[1], 2), t(2)) + to(1) + d };
};

// ===== arrows-expand-diagonal-4 =====
export const HAI = haiDau(-1, -1, 8.3333, 6);
const DUR = 900;
export default {
  y: "Mũi tên hai đầu co lại và vặn mình quanh tâm như vặn dây cót, rồi bung: vừa xoay trả vừa phóng hai mũi ra hai góc, quá tay một chút, lắc về đúng hướng rồi lùi về chỗ",
  spec: spec(DUR, moHai(DUR, HAI, "166.67S -3.2, 200L -3.2, 283.33F 1.5, 333.33O 1.9, 433.33S 2.75, 470L 2.75, 660S -.35, 830S 0", "166.67S -3.2, 233.33L -3.2, 316.67F 1.5, 366.67O 1.9, 450S 2.75, 490L 2.75, 680S -.35, 830S 0",
    { chung: { nghieng: "166.67S -22, 200L -22, 300F 5, 350O 6.5, 480S -3, 620S 1.2, 760S 0" } }), { tron: true }),
  ve: veHai(HAI, ["M2.9594 4.3736 19.6264 21.0406 21.0406 19.6264 4.3736 2.9594Z", "M2.9593 4.3736 4.3736 2.9593 21.0405 19.6263 19.6263 21.0405 2.9593 4.3736Z"], [["M3.6667 10.6667c-.552 0-1-.448-1-1V3.6667c0-.552.448-1 1-1H9.6667c.552 0 1 .448 1 1s-.448 1-1 1H4.6667v5c0 .552-.448 1-1 1Z", "M20.3333 21.3333h-6c-.552 0-1-.448-1-1s.448-1 1-1h5v-5c0-.552.448-1 1-1s1 .448 1 1v6c0 .552-.448 1-1 1Z"], ["M3.6667 10.6667C3.1147 10.6667 2.6667 10.2187 2.6667 9.6667V3.6667C2.6667 3.1147 3.1147 2.6667 3.6667 2.6667H9.6667C10.2187 2.6667 10.6667 3.1147 10.6667 3.6667 10.6667 4.2187 10.2187 4.6667 9.6667 4.6667H4.6667V9.6667C4.6667 10.2187 4.2187 10.6667 3.6667 10.6667Z", "M20.3333 21.3333H14.3333C13.7813 21.3333 13.3333 20.8853 13.3333 20.3333 13.3333 19.7813 13.7813 19.3333 14.3333 19.3333H19.3333V14.3333C19.3333 13.7813 19.7813 13.3333 20.3333 13.3333 20.8853 13.3333 21.3333 13.7813 21.3333 14.3333V20.3333C21.3333 20.8853 20.8853 21.3333 20.3333 21.3333Z"]]),
};
