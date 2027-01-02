import { spec, net, mang, mo, AN } from "./_dung.mjs";
import { gon, hienDong, yenNghi } from "./arrow-trend-down.mjs";
const am = (m) => m?.replace(/(-?[\d.]+)(?=\s*(,|$))/g, (x) => -x || 0);
/** tran, san: kênh của hai xà (xoay quanh giữa xà); len, xuong: { ty, gap } của mũi trên, mũi dưới; gap: cánh khép vào thân bao nhiêu độ (âm là bẹt ra). */
export const kich = (dur, { tran, san, len, xuong, root }) => {
  const op = hienDong(dur), mui = (k, o, { gap, ...m }, h) => ({ [k + 1]: gon({ o, ...m, r: h > 0 ? gap : am(gap), op }), [k + 2]: gon({ o, ...m, r: h > 0 ? am(gap) : gap, op }) });
  return spec(dur, { ...(root ? { root } : {}), yen: yenNghi(dur), tran: { o: "12 3", ...tran }, san: { o: "12 21", ...san }, ...mui("l", "12 6.6667", len, -1), ...mui("x", "12 17.3333", xuong, 1) }, { tron: true });
};
// Xà là mảng, kèm điểm phụ diện tích 0 nới khung bao để lúc xà nghiêng Chromium không vẽ mép thành bậc thang.
const xa = (y) => `M20.3333 ${y - 1}H3.6667c-.552 0-1 .448-1 1s.448 1 1 1H20.3333c.552 0 1-.448 1-1s-.448-1-1-1ZM0 ${y - 4}h0ZM24 ${y + 4}h0Z`;
const FM = ["m8.2933 15.04 3 3c.1947.1947.4507.2933.7067.2933s.512-.0973.7067-.2933l3-3c.3907-.3907.3907-1.024 0-1.4147s-1.024-.3907-1.4147 0l-2.2933 2.2933-2.2933-2.2933c-.3907-.3907-1.024-.3907-1.4147 0s-.3907 1.024 0 1.4147Z", "m9.7067 10.3733 2.2933-2.2933 2.2933 2.2933c.1947.1947.4507.2933.7067.2933s.512-.0973.7067-.2933c.3907-.3907.3907-1.024 0-1.4147l-3-3c-.3907-.3907-1.024-.3907-1.4147 0l-3 3c-.3907.3907-.3907 1.024 0 1.4147s1.024.3907 1.4147 0Z"];
const haiXa = (c) => mang("tran", xa(3), c) + mang("san", xa(21), c);
const mui = (c, to) => (to ? FM.map((d) => mang("yen", d, c)) : ["M9 14.3333 12 17.3333 15 14.3333", "M9 9.6667 12 6.6667 15 9.6667"].map((d) => net("yen", d, c))).join("") + net("l1", "M12 6.6667 9 9.6667", c, AN) + net("l2", "M12 6.6667 15 9.6667", c, AN) + net("x1", "M12 17.3333 9 14.3333", c, AN) + net("x2", "M12 17.3333 15 14.3333", c, AN);
export const VE = { outline: haiXa(1) + mui(2), "outline-duo": haiXa(1) + mui(1), fill: haiXa(1) + mui(2, 1), "fill-duo": mo(0.4, haiXa(2)) + mui(1, 1) };
const DUR = 950;
export default {
  y: "Cặp mũi là con kích: trần sụt xuống đè, mũi trên thúc trần lên một nấc cạch, mũi dưới đạp sàn xuống một nấc cạch, mỗi nấc chân kia bẹt ra làm trụ, rồi cả hai cùng bung nhọn đội trần đạp sàn ra hết cỡ",
  spec: kich(DUR, {
    tran: { ty: "133.333S 2.5, 183.333L 2.5, 266.667O .6, 383.333L .6, 466.667S 1.1, 483.333L 1.1, 583.333O -1.85, 650L -1.85, 766.667S .4, 883.333S 0" },
    san: { ty: "133.333S -.5, 183.333L -.5, 266.667S -1.7, 300L -1.7, 400O 0, 466.667S -.9, 483.333L -.9, 583.333O 1.85, 650L 1.85, 766.667S -.4, 883.333S 0" },
    len: { ty: "133.333S 2.4, 183.333L 2.4, 266.667O -.1, 300L -.1, 400S 1.1, 466.667S 1.6, 483.333L 1.6, 583.333O -2.5, 650L -2.5, 783.333S .5, 883.333S 0", gap: "133.333S -20, 183.333L -20, 283.333S 13, 300L 13, 400S -10, 466.667S -14, 483.333L -14, 583.333S 14, 650L 14, 783.333S -4, 883.333S 0" },
    xuong: { ty: "133.333S -.4, 183.333L -.4, 266.667S -1.9, 300L -1.9, 400O .7, 466.667S -1.2, 483.333L -1.2, 583.333O 2.5, 650L 2.5, 783.333S -.5, 883.333S 0", gap: "133.333S -6, 183.333L -6, 283.333S -19, 300L -19, 416.667S 13, 483.333S -12, 583.333S 14, 650L 14, 783.333S -4, 883.333S 0" },
  }),
  ve: VE,
};
