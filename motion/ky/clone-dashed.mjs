import { spec, net, mo } from "./_dung.mjs";
import { sauLop, to } from "./clone.mjs";
// Tờ đặc nằm trên khung nét đứt ba góc; góc trên trái để ngỏ làm cửa vào.
const T = to("to", 3, 3), KHUNG = [["kd", "M11.6667 21H10.3333a2.6667 2.6667 0 0 1-2.6667-2.6667V16.3333"], ["kc", "M21 17V18.3333a2.6667 2.6667 0 0 1-2.6667 2.6667H17"], ["kb", "M16.3333 7.6667H18.3333a2.6667 2.6667 0 0 1 2.6667 2.6667V11.6667"]];
const khung = (c) => KHUNG.map(([p, d]) => net(p, d, c)).join("");
/** Dãy mốc đổi dấu. */
export const doi = (s) => s.replace(/ (-?)([\d.]+)(?=,|$)/g, (_, a, b) => (+b === 0 ? " 0" : a ? ` ${b}` : ` -${b}`));
/** mo(k): dãy mốc ba góc khung mở ra k; ra = k phía trái và trên, be = k phía phải và dưới; day(k): góc dưới phải, cái thúc tờ về; cho: động tác của tờ. */
export const ngoi = (dur, { mo: m, ra, be, day, cho }) => spec(dur, {
  to: { o: "9.6667 9.6667", ...cho },
  kb: { o: "21 7.6667", tx: m(be), ty: doi(m(ra)) }, kc: { o: "21 21", tx: day(be), ty: day(be) }, kd: { o: "7.6667 21", tx: doi(m(ra)), ty: m(be) },
});
const di = "110O -.8, 320G 4.3333, 500L 4.3333, 640O -1, 800G .15, 920G 0", f = (x) => +x.toFixed(4);
export default {
  y: "Thử chỗ: khung nét đứt há ra mời, tờ đặc thu mình trượt chéo xuống ngồi lọt vào giữa, khung siết ôm một cái, rồi góc dưới thúc tờ bật về chỗ cũ",
  spec: ngoi(950, {
    ra: 2.4167, be: 1.75,
    mo: (k) => `60L 0, 250O ${k}, 340L ${k}, 410O ${f(k - 0.5)}, 480G ${k}, 550L ${k}, 700G -.25, 850G 0`,
    day: (k) => `60L 0, 250O ${k}, 340L ${k}, 410O ${f(k - 0.5)}, 480G ${k}, 498L ${k}, 595O -1.1, 760G .2, 880G 0`,
    cho: { tx: di, ty: di, s: "110L 1, 300G .88, 340L .88, 410O .82, 480G .88, 510L .88, 640G 1" },
  }),
  ve: {
    outline: sauLop([T], 0, khung(2), "k") + T.net(1),
    "outline-duo": mo(0.3, T.to(0, 2)) + sauLop([T], 0, khung(1), "k") + T.net(1),
    fill: khung(2) + T.to(1, 1),
    "fill-duo": mo(0.4, T.to(1, 2)) + sauLop([T], 1, khung(1), "k"),
  },
};
