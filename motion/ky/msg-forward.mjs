import { spec, track, net, mang, khoet, den } from "./_dung.mjs";
import { tai, netDen } from "./file.mjs";
import { theoXien } from "./envelope-arrow-right.mjs";
import { khungDu } from "./message-forward.mjs";
// Bong bóng lăn quanh tâm còn mũi tên luôn nằm ngang: cán là chuỗi khúc ngắn trên một đường cong trơn, đầu này gắn vào viền (quay theo viền), đầu kia vào mũi (nằm ngang).
const N = 16, KHUC = 0.68, DO = Math.PI / 180, Y = 12.3333, so = (v) => +v.toFixed(4);
const DAU = "M10.3333 8.6667L14 12.3333L10.3333 16", X0 = 3.8373, XD = 4.3072;
const VIEN = "M3.8373 12.3333c-.8213 0-1.4787.7413-1.3187 1.5467.2107 1.052.592 2.0427 1.112 2.9427.5733 1.0747-.0707 3.616-1.2973 4.844 1.6667.0907 3.8627-.6627 4.844-1.2973.652.376 1.6853.8747 3.0387 1.1307 1.1093.2093 2.2853.228 3.4973.0173 3.8693-.672 7.0267-3.7413 7.7693-7.5987 1.188-6.1813-3.516-11.5853-9.4813-11.5853C7.708 2.3333 4.0707 5.1293 2.808 9";
const NEN = "M12 2.3333C6.6613 2.3333 2.3333 6.6613 2.3333 12C2.3333 13.7587 2.8107 15.4027 3.6307 16.8227C4.204 17.8973 3.56 20.4387 2.3333 21.6667C4 21.7573 6.196 21.004 7.1773 20.3693C7.8293 20.7453 8.8627 21.244 10.216 21.5C10.7933 21.6093 11.3907 21.6667 12 21.6667C17.3387 21.6667 21.6667 17.3387 21.6667 12C21.6667 6.6613 17.3387 2.3333 12 2.3333Z";
const KHOI = "M12 1.3333C6.1187 1.3333 1.3333 6.1187 1.3333 12c0 1.8613.4947 3.7013 1.416 5.2947.3173.5947-.1267 2.6693-1.1227 3.6653-.2787.2787-.368.696-.2267 1.064.1413.368.4867.62.88.6413.1053.0053.2133.008.3213.008 1.5267 0 3.38-.5427 4.5867-1.1613.9.4573 1.8533.7827 2.8413.9707.6453.1227 1.3093.184 1.9707.184 5.8813 0 10.6667-4.7853 10.6667-10.6667S17.8813 1.3333 12 1.3333Z";
const KHOID = "M12 1.3333C6.1091 1.3333 1.3334 6.1091 1.3334 12 1.3334 13.9341 1.8566 15.7424 2.7532 17.3027 2.7906 17.3791 2.8415 17.5563 2.8424 17.8629 2.8432 18.1691 2.7936 18.5385 2.6899 18.9329 2.4777 19.7403 2.0791 20.5063 1.6259 20.96 1.3471 21.2391 1.2584 21.656 1.3995 22.0244 1.5406 22.3928 1.8851 22.6437 2.279 22.6652 3.2655 22.7188 4.3509 22.5243 5.292 22.2501 5.9829 22.0488 6.648 21.7895 7.1891 21.5127 7.8931 21.8701 8.8513 22.2596 10.03 22.4825 10.6684 22.6035 11.328 22.6667 12 22.6667 17.8909 22.6667 22.6667 17.8909 22.6667 12 22.6667 6.1091 17.8909 1.3333 12 1.3333Z";
// Bản Fill: hai mép loe ở miệng khuyết bên trái, đi theo thân.
const LOE = "M-6 9.7293H1.5893c-.1787.824.472 1.604 1.316 1.604H4V13.3333H3.064c-.9107 0-1.532.8853-1.268 1.7573H-6Z";
/** than: bong bóng lăn quanh tâm; mui, muiy: đầu mũi tên dời ngang, dời dọc (toạ độ khung). */
export const lanTen = (dur, { than, mui, muiy = "0L 0" }) => {
  const T = { o: "12 12", ...than }, M = theoXien(dur, T), HX = track("tx", mui, dur), HY = track("ty", muiy, dur);
  const chuoi = (x0, ten) => {
    const cong = (t) => {
      const v = M(t), P = v([x0, Y]), Q = v([x0 + 1, Y]), H = [14 + tai(HX, t), Y + tai(HY, t)], l = Math.hypot(H[0] - P[0], H[1] - P[1]) * 0.4, B = [P, [P[0] + (Q[0] - P[0]) * l, P[1] + (Q[1] - P[1]) * l], [H[0] - l, H[1]], H];
      const D = [[...P, 0]]; for (let i = 1; i <= 80; i++) { const k = i / 80, q = [0, 1].map((j) => (1 - k) ** 3 * B[0][j] + 3 * (1 - k) ** 2 * k * B[1][j] + 3 * (1 - k) * k * k * B[2][j] + k ** 3 * B[3][j]), e = D.at(-1); D.push([...q, e[2] + Math.hypot(q[0] - e[0], q[1] - e[1])]); }
      const S = D.at(-1)[2];
      return { S, o: (s) => { const i = Math.max(1, D.findIndex((q) => q[2] >= Math.min(s, S - 1e-6))), k = (s - D[i - 1][2]) / (D[i][2] - D[i - 1][2]); return [0, 1].map((j) => D[i - 1][j] + (D[i][j] - D[i - 1][j]) * k); } };
    };
    return Object.fromEntries(Array.from({ length: N }, (_, i) => { const g = x0 + (i / (N - 1)) * (14 - x0 - KHUC); return [`${ten}${i}`, khungDu(dur, `${so(g)} ${Y}`, undefined, (t) => { const c = cong(t), s = (i / (N - 1)) * (c.S - KHUC), [x, y] = c.o(s), [X, W] = c.o(s + KHUC); return { tx: x - g, ty: y - Y, r: Math.atan2(W - y, X - x) / DO }; })]; }));
  };
  return { than: T, ...chuoi(X0, "c"), ...chuoi(XD, "d"), mui: khungDu(dur, `14 ${Y}`, undefined, (t) => ({ tx: tai(HX, t), ty: tai(HY, t) })) };
};
const khuc = (f, ten = "c", x0 = X0) => Array.from({ length: N }, (_, i) => { const x = x0 + (i / (N - 1)) * (14 - x0 - KHUC); return f(`${ten}${i}`, `M${so(x)} ${Y}H${so(x + KHUC)}`); }).join("");
const DUR = 900;
export default {
  y: "Bong bóng lăn lùi sang trái kéo mũi tên rụt lại, rồi lăn tới sang phải như bánh xe, đẩy mũi tên vẫn nằm ngang vươn dài ra trước, cán uốn theo vành lăn, rồi lăn về chỗ",
  spec: spec(DUR, lanTen(DUR, {
    than: { r: "170S -9, 195L -9, 410S 16.5, 470L 16.5, 650G -4, 810G 0", tx: "170S -1.1, 195L -1.1, 410S 1.22, 470L 1.22, 650G -.3, 810G 0", ty: "170S -.5, 195L -.5, 300S 0" },
    mui: "185S -3, 210L -3, 430S 3.8, 485L 3.8, 660G -.6, 820G 0",
  }), { tron: true }),
  ve: {
    outline: net("than", VIEN) + khuc((p, d) => net(p, d)) + net("mui", DAU, 2),
    "outline-duo": mang("than", NEN, 2, 'opacity=".3"') + net("than", VIEN) + khuc((p, d) => net(p, d)) + net("mui", DAU),
    fill: khoet(den("than", LOE) + khuc((p, d) => netDen(p, d)) + netDen("mui", DAU), mang("than", KHOI)),
    "fill-duo": mang("than", KHOID, 2, 'opacity=".4"') + khuc((p, d) => net(p, d), "d", XD) + net("mui", DAU),
  },
};
