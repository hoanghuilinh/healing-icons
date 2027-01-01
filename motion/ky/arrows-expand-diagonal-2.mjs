import { spec, net, mang, mo, AN } from "./_dung.mjs";
import { gon, gonMoc, nutCua, yenNghi } from "./arrow-trend-down.mjs";
import { chumTen } from "./arrows-all-directions.mjs";
import { hinhCheo } from "./arrow-down-left.mjs";
import { doc } from "../ky-td/_td.mjs";
// ===== Dùng chung cho arrows-expand-diagonal-2 đến -6 =====
/** Ô vuông mờ của Outline Duo: hai góc đi theo hai mũi, k phần quãng đi. huong: hướng chỉ của mũi a; a, b: dãy mốc hai mũi (dương là ra ngoài). them: { r } nếu cả hình xoay. */
export const oMo = (dur, [dx, dy], a, b, k, them = {}) => {
  const A = doc("tx", a, dur), B = doc("tx", b, dur), nut = nutCua(a, b), lech = (t) => ((A(t) - B(t)) / 2) * k;
  return { o: gon({ o: "12 12", tx: gonMoc((t) => lech(t) * dx, dur, 0.03, nut), ty: gonMoc((t) => lech(t) * dy, dur, 0.03, nut), s: gonMoc((t) => 1 + ((A(t) + B(t)) / 2 / (8 * Math.SQRT2)) * k, dur, 0.004, nut, 1), ...them }) };
};
/** Ô mờ lúc nghỉ, vẽ dưới cùng ở Outline Duo. */
export const VE_O = mang("o", "M6.6667 4H17.3333A2.6667 2.6667 0 0 1 20 6.6667V17.3333A2.6667 2.6667 0 0 1 17.3333 20H6.6667A2.6667 2.6667 0 0 1 4 17.3333V6.6667A2.6667 2.6667 0 0 1 6.6667 4Z", 2, 'opacity=".3"');
const q = (...x) => x.map((n) => +n.toFixed(4)).join(" ");
/** Nét động của một mũi: thân (tên p + "tl", dài tới H.toi) và hai cánh. */
export const thanDong = ({ p, H: { mui: [x, y], huong: [dx, dy], toi } }, c = 1) => net(p + "tl", `M${q(x, y)}L${q(x - dx * toi, y - dy * toi)}`, c, AN);
/** Đường hai cánh: cánh trái là "ct" như veManh (bên trái người đi theo mũi). */
const dauCanh = ({ mui: [x, y], huong: [dx, dy], canh }) => { const w = canh * Math.SQRT1_2; return [q(x - w * dx + w * dy, y - w * dy - w * dx), q(x - w * dx - w * dy, y - w * dy + w * dx)]; };
export const canhDong = ({ p, H }, c = 1) => dauCanh(H).map((e, i) => net(p + (i ? "cp" : "ct"), `M${q(...H.mui)}L${e}`, c, AN)).join("");
/** Đầu mũi lúc nghỉ (một nét gập góc). */
export const dauYen = (H, c = 1) => { const [a, b] = dauCanh(H); return net("yen", `M${a}L${q(...H.mui)}L${b}`, c); };

// ===== arrows-expand-diagonal-2 =====
const COC = { dai: 8.4853, canh: 6, toi: 17, khuc: 0 };
export const HAI = [{ p: "a", H: hinhCheo(-1, -1, [3.6667, 3.6667], COC) }, { p: "b", H: hinhCheo(1, 1, [20.3333, 20.3333], COC) }];
const TO = [["M10.6667 3.6667c0-.552-.448-1-1-1H3.6667c-.552 0-1 .448-1 1V9.6667c0 .552.448 1 1 1s1-.448 1-1v-3.5853l4.2933 4.2933c.1947.1947.4507.2933.7067.2933s.512-.0973.7067-.2933c.3907-.3907.3907-1.024 0-1.4147l-4.2933-4.2933h3.5853c.552 0 1-.448 1-1Z", "M20.3333 13.3333c-.552 0-1 .448-1 1v3.5853l-4.2933-4.2933c-.3907-.3907-1.024-.3907-1.4147 0s-.3907 1.024 0 1.4147l4.2933 4.2933h-3.5853c-.552 0-1 .448-1 1s.448 1 1 1h6c.552 0 1-.448 1-1v-6c0-.552-.448-1-1-1Z"], ["M10.6667 3.6667c0-.552-.448-1-1-1H3.6667c-.552 0-1 .448-1 1V9.6667c0 .552.448 1 1 1s1-.448 1-1v-3.5853l4.2933 4.2933c.1947.1947.4507.2933.7067.2933s.512-.0973.7067-.2933c.3907-.3907.3907-1.024 0-1.4147l-4.2933-4.2933h3.5853c.552 0 1-.448 1-1Z", "M20.3333 13.3333c-.552 0-1 .448-1 1v3.5853l-4.2933-4.2933c-.3907-.3907-1.024-.3907-1.4147 0s-.3907 1.024 0 1.4147l4.2933 4.2933h-3.5853c-.552 0-1 .448-1 1s.448 1 1 1h6c.552 0 1-.448 1-1v-6c0-.552-.448-1-1-1Z"]];
const yen = ({ H }, c) => net("yen", `M${q(...H.mui)}L${q(H.mui[0] - 6 * Math.sign(H.huong[0]), H.mui[1] - 6 * Math.sign(H.huong[1]))}`, c) + dauYen(H, c), dong = (m, c) => thanDong(m, c) + canhDong(m, c), [A, B] = HAI;
/** Hai mũi, mỗi mũi một bộ mốc; k: ô mờ đi theo bao nhiêu phần. */
export const haiCoc = (dur, a, b, k) => ({ yen: yenNghi(dur), ...oMo(dur, A.H.huong, a.mui, b.mui, k), ...chumTen(dur, [{ ...A, moc: a, tam: 8.4853 }, { ...B, moc: b, tam: 8.4853 }]) });
const DUR = 900;
const bat = (tre) => { const m = (s) => s.replace(/@([\d.]+)/g, (_, t) => (+t + tre).toFixed(2)); return {
  mui: m("133.33S -1.7, @150L -1.7, @216.67F 2, @250O 2.2, @366.67S -1.5, @383.33L -1.5, @466.67F 2.6, @516.67O 3.15, @566.67L 3.15, @720S -.35, @850S 0"),
  duoi: m("133.33S -1.55, @166.67L -1.55, @233.33F .6, @266.67O 1, @366.67S -1.75, @400L -1.75, @483.33F .9, @533.33O 1.6, @583.33L 1.6, @735S -.3, @850S 0"),
  cup: m("133.33S 5, @150L 5, @216.67F -5, @366.67S 6, @383.33L 6, @466.67F -2, @550S 0, @650S 2, @760S 0"),
}; };
export default {
  y: "Hai mũi tên như hai lò xo quay lưng vào nhau: nén lại, bật ra một nhịp ngắn, rơi về nén lần nữa rồi bật phóng ra xa hẳn ở nhịp thứ hai, cánh xoè, đuôi theo sau, mũi dưới trễ hơn mũi trên, xong lùi về chỗ",
  spec: spec(DUR, haiCoc(DUR, bat(0), bat(33.33), 0.8), { tron: true }),
  ve: {
    outline: yen(A, 1) + yen(B, 2) + dong(A, 1) + dong(B, 2), "outline-duo": VE_O + yen(A, 1) + yen(B, 1) + dong(A, 1) + dong(B, 1),
    fill: mang("yen", TO[0][0]) + mang("yen", TO[0][1], 2) + dong(A, 1) + dong(B, 2), "fill-duo": mo(0.4, mang("yen", TO[1][1], 2), dong(B, 2)) + mang("yen", TO[1][0]) + dong(A, 1),
  },
};
