import { spec, net, mang, mo } from "./_dung.mjs";
import { NGHI, ten } from "./arrows-opposite-direction-x.mjs";
// Gốc của arrows-through-line-*. Mũi phải mang cả thân, đuôi thân bám đúng đỉnh mũi trái: hai mũi cách nhau bao nhiêu thân cũng liền, nét luôn dày 2.
// Dùng: giang(dur, { phai: { mui, xoe }, trai: { mui, xoe }, tren: "độ", duoi: "độ" }); mui dương là mũi đi theo hướng nó chỉ (ra ngoài).
// tren, duoi: hai nửa vạch ngả quanh đầu ngoài, dương là ngả sang phải. Đầu trong của nửa trên nằm dưới thân, ngả tới 16 độ vẫn còn dính.
const A = ten("a", [21.6667, 12], [2.3333, 12], [[17.6667, 8], [17.6667, 16]], { xoe: true });
const B = ten("b", [2.3333, 12], [21.6667, 12], [[6.3333, 16], [6.3333, 8]], { xoe: true });
const doi = (m) => m.replace(/(\s)(-?)([\d.]+)(?=\s*(,|$))/g, (_, s, d, n) => s + (d || +n === 0 ? "" : "-") + n);
export const giang = (dur, { phai, trai, tren, duoi }) => {
  const { bt: _, ...mui } = B.di(dur, trai);
  return spec(dur, { ...NGHI(dur), ...A.di(dur, { ...phai, duoi: doi(trai.mui) }), ...mui, vt: { o: "12 3", r: doi(tren) }, vd: { o: "12 21", r: duoi } }, { tron: true });
};
const TEN = "M17.6667 8 21.6667 12 17.6667 16M6.3333 8 2.3333 12 6.3333 16M21.6667 12H2.3333", VT = "M12 3V12", VD = "M12 16V21";
const TO = "M18.3733 7.2933c-.3907-.3907-1.024-.3907-1.4147 0s-.3907 1.024 0 1.4147l2.2933 2.2933H4.748l2.2933-2.2933c.3907-.3907.3907-1.024 0-1.4147s-1.024-.3907-1.4147 0l-4 4c-.3907.3907-.3907 1.024 0 1.4147l4 4c.1947.1947.4507.2933.7067.2933s.512-.0973.7067-.2933c.3907-.3907.3907-1.024 0-1.4147l-2.2933-2.2933H19.252l-2.2933 2.2933c-.3907.3907-.3907 1.024 0 1.4147.1947.1947.4507.2933.7067.2933s.512-.0973.7067-.2933l4-4c.3907-.3907.3907-1.024 0-1.4147l-4-4Z";
const TT = "M12 13c-.552 0-1-.448-1-1V3c0-.552.448-1 1-1s1 .448 1 1v9c0 .552-.448 1-1 1Z", TD = "M12 22c-.552 0-1-.448-1-1v-5c0-.552.448-1 1-1s1 .448 1 1v5c0 .552-.448 1-1 1Z", dong = A.net(1) + B.net(1).replace(/^<path[^>]*>/, "");
const vach = (c) => net("vt", VT, c) + net("vd", VD, c), vachTo = mang("vt", TT, 2) + mang("vd", TD, 2);
export default {
  y: "Mũi tên hai đầu bị giằng co qua khe vạch: mũi phải kéo sang làm hai nửa vạch ngả theo, mũi trái giật phắt trở lại, thân tuột qua khe lôi hai nửa vạch lật sang trái, rồi cả hai buông cho về giữa",
  spec: giang(880, {
    phai: { mui: "170S 1.15, 215L 1.15, 400G -3.6, 455L -3.6, 630G .6, 770G -.1, 850G 0", xoe: "170S 5, 215L 5, 310G -10, 400G 7, 455L 7, 630G -3, 770G 0" },
    trai: { mui: "170S -2.8, 205L -2.8, 375G 1.15, 455L 1.15, 620G -.9, 770G .15, 850G 0", xoe: "170S -5, 205L -5, 290G 8, 375G -7, 455L -7, 620G 3, 770G 0" },
    tren: "60L 0, 190S 9, 215L 9, 385G -16, 470L -16, 660G 4, 790G 0",
    duoi: "60L 0, 200S 12, 225L 12, 395G -23, 480L -23, 670G 6, 800G 0",
  }),
  ve: { outline: vach(2) + net("yen", TEN) + dong, "outline-duo": vach(1) + net("yen", TEN) + dong, fill: vachTo + mang("yen", TO) + dong, "fill-duo": mo(0.4, vachTo) + mang("yen", TO) + dong },
};
