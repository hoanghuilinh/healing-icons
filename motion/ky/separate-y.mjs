import { spec, net, mang, mo, AN } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { gon } from "./arrow-trend-down.mjs";
import { gomNac } from "./reuse.mjs";
const so = (n) => +n.toFixed(1), RAD = Math.PI / 180, BL = 3.6667;
/** Hai góc của lòng hộp ở phía một vạch: vạch cao y0, dời ty, xoay r độ quanh x = ox. */
const mep = (y0, ty, r, ox) => [4, 20].map((x) => [ox + (x - ox) * Math.cos(r * RAD), y0 + ty + (x - ox) * Math.sin(r * RAD)]);
const long = ([a, b, c, d]) => { const P = [...mep(9.6667, a, b, BL), ...mep(14.3333, c, d, BL).reverse()]; return `M${P.map((p) => p.map(so).join(" ")).join("L")}Z`; };
/**
 * nap: { ty, r } vạch trên, xoay quanh đầu trái như bản lề (r âm là hé lên ở đầu phải), mang theo mũi trên; day: { ty, r } vạch dưới, cũng xoay quanh đầu trái, mang theo mũi dưới; tren, duoi: kênh riêng của hai mũi.
 * Hai vạch là nét liền cứng nên chạy liên tục; chỉ nền mờ của Outline Duo vẽ theo nấc (mép nền nằm khuất dưới nét).
 */
export const moNap = (dur, { nap, day, tren, duoi }) => {
  const f = [nap.ty, nap.r, day.ty, day.r].map((m) => (m ? doc("tx", m, dur) : () => 0));
  const Z = gomNac(dur, (t) => f.map((g) => g(t)), [0, 0, 0, 0], (p, q) => { const [a, b, c, d] = p.map((x, i) => x - q[i]); return Math.max(Math.abs(a), Math.abs(a + 0.285 * b), Math.abs(c), Math.abs(c + 0.285 * d)); }, "l", 0.45, 0.25);
  return { nac: Z.nac, spec: spec(dur, {
    ...Z.parts, na: { o: `${BL} 9.6667`, ...nap }, da: gon({ o: `${BL} 14.3333`, ...day }), mt: gon({ o: "12 5.6667", up: "na", ...tren }), md: gon({ o: "12 18.3333", up: "da", ...duoi }),
  }, { tron: true }) };
};
const MT = "M15.3333 5.6667 12 2.3333 8.6667 5.6667", MD = "M15.3333 18.3333 12 21.6667 8.6667 18.3333";
// Đoạn gập ở cuối vạch nằm khuất, chỉ nới khung bao để vạch nghiêng không răng cưa.
const NA = "M20.3333 9.6667H3.6667", DA = "M20.3333 14.3333H3.6667", NOI = 'stroke-dasharray="16.66 99"', NN = NA + "v4h3v-8h-3", DD = DA + "v4h3v-8h-3";
const FN = "M20.3333 8.6667H3.6667c-.552 0-1 .448-1 1s.448 1 1 1H20.3333c.552 0 1-.448 1-1s-.448-1-1-1Z", FD = "M20.3333 13.3333H3.6667c-.552 0-1 .448-1 1s.448 1 1 1H20.3333c.552 0 1-.448 1-1s-.448-1-1-1Z";
const FT = "m9.3733 6.3733 2.6267-2.6267 2.6267 2.6267c.1947.1947.4507.2933.7067.2933s.512-.0973.7067-.2933c.3907-.3907.3907-1.024 0-1.4147l-3.3333-3.3333c-.3907-.3907-1.024-.3907-1.4147 0l-3.3333 3.3333c-.3907.3907-.3907 1.024 0 1.4147s1.024.3907 1.4147 0Z", FM = "m14.6267 17.6267-2.6267 2.6267-2.6267-2.6267c-.3907-.3907-1.024-.3907-1.4147 0s-.3907 1.024 0 1.4147l3.3333 3.3333c.1947.1947.4507.2933.7067.2933s.512-.0973.7067-.2933l3.3333-3.3333c.3907-.3907.3907-1.024 0-1.4147s-1.024-.3907-1.4147 0Z";
export const veNap = (nac) => {
  const vach = net("na", NN, 1, NOI) + net("da", DD, 1, NOI), mui = (c) => net("mt", MT, c) + net("md", MD, c);
  return {
    outline: vach + mui(2), "outline-duo": mo(0.3, mang("ly", "M4 9.6667H20V14.3333H4V9.6667Z", 2), ...nac.map((k, i) => mang("l" + i, long(k), 2, AN))) + vach + mui(1),
    fill: mang("na", FN) + mang("da", FD) + mang("mt", FT, 2) + mang("md", FM, 2), "fill-duo": mo(0.4, mang("na", FN, 2), mang("da", FD, 2)) + mang("mt", FT) + mang("md", FM),
  };
};
// ===== separate-y =====
const DUR = 900, B = moNap(DUR, {
  nap: { ty: "133.333S 2.4, 366.667L 2.4, 516.667S -1.7, 550L -1.7, 700S .4, 816.667S 0", r: "166.667L 0, 333.333S -22, 366.667L -22, 516.667S 6, 550L 6, 700S -1, 816.667S 0" },
  day: { ty: "83.333L 0, 133.333S .8, 250S .6, 383.333L .6, 466.667S .85, 550L .85, 700S -.5, 816.667S 0", r: "166.667L 0, 333.333S 2.5, 366.667L 2.5, 483.333S 0" }, tren: { ty: "166.667L 0, 333.333S .7, 416.667L .7, 533.333S 0" }, duoi: {},
});
export default {
  y: "Mở nắp hộp: vạch trên sập xuống đậy kín, rồi hé lên quanh bản lề ở đầu trái mang theo mũi như tay nắm, há to, rồi cả nắp bật rời lên cao nằm ngang lại, vạch dưới bị đạp lún một cái",
  spec: B.spec, ve: veNap(B.nac),
};
