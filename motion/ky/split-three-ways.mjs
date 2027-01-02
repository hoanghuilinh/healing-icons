import { net, mang, AN } from "./_dung.mjs";
import { tenManh, CHEO } from "./arrow-down-to-line.mjs";
import { k60 } from "./repeat-2.mjs";
import { nacHinh, veNac, viet, RAD } from "./split-3.mjs";
const TEN = ["ra", "len", "duoi", "nga"], W = 4.714;
/** Hai tên bên soi gương nhau. ra: mũi dạt ra ngoài, len: mũi lên (dương), duoi: đuôi và khúc cong lên, nga: mũi ngả ra ngoài (độ). Tên trái thấp hơn nên được bay xa hơn một chút. */
const ben = ([ra, len, duoi, nga], k) => {
  const X = k > 0 ? 18.3333 : 5.6667, d = k > 0 ? 0 : 2.6667, n = k > 0 ? 1 : 1.2, L = len > 0 ? len * n : len, D = duoi > 0 ? duoi * n : duoi;
  const P = [X + k * ra, 7.6667 + d - L], K = [X + k * ra * 0.25, 14 + d - D - (L - D) * 0.25], E = [K[0] - k * 3.3333, K[1] + 3.3333], u = [k * Math.sin(nga * RAD), -Math.cos(nga * RAD)], l = (K[1] - 1.1 - P[1]) / 2.6;
  const z = Math.hypot(P[0] - K[0], P[1] - K[1]), v = [(P[0] - K[0]) / z, (P[1] - K[1]) / z], B = [K[0] + v[0] * 1.105, K[1] + v[1] * 1.105], c = (h) => { const a = (nga + h * 135) * RAD; return [P[0] + k * W * Math.sin(a), P[1] - W * Math.cos(a)]; };
  return { P, E, A: c(1), B: c(-1), lenh: [["M", E], ["L", [K[0] - k * 0.781, K[1] + 0.781]], ["Q", K, B], ["C", [K[0] + v[0] * (1.105 + l), K[1] + v[1] * (1.105 + l)], [P[0] - u[0] * l, P[1] - u[1] * l], P], ["M", c(1)], ["L", P], ["L", c(-1)]] };
};
const diem = (v) => [1, -1].flatMap((k) => { const b = ben(v, k); return [b.P, b.E, b.A, b.B]; }), ve = (v) => [undefined, viet(ben(v, 1).lenh) + viet(ben(v, -1).lenh)];
const NGHI = {
  net: [, "M21.6667 11 18.3333 7.6667 15 11M18.3333 7.6667v5.2293c0 .7067-.2813 1.3853-.7813 1.8853l-2.552 2.552M2.3333 13.6667 5.6667 10.3333 9 13.6667M5.6667 10.3333v5.2293c0 .7067.2813 1.3853.7813 1.8853l2.552 2.552"],
  fill: [, "m22.3733 10.2933-3.3333-3.3333c-.3907-.3907-1.024-.3907-1.4147 0l-3.3333 3.3333c-.3907.3907-.3907 1.024 0 1.4147s1.024.3907 1.4147 0l1.6267-1.6267v2.8147c0 .4453-.1733.864-.488 1.1787l-2.552 2.552c-.3907.3907-.3907 1.024 0 1.4147.1947.1947.4507.2933.7067.2933s.512-.0973.7067-.2933l2.552-2.552c.6933-.6933 1.0747-1.6133 1.0747-2.5933v-2.8147l1.6267 1.6267c.1947.1947.4507.2933.7067.2933s.512-.0973.7067-.2933c.3907-.3907.3907-1.024 0-1.4147ZM8.2933 14.3733c.1947.1947.4507.2933.7067.2933s.512-.0973.7067-.2933c.3907-.3907.3907-1.024 0-1.4147l-3.3333-3.3333c-.3907-.3907-1.024-.3907-1.4147 0l-3.3333 3.3333c-.3907.3907-.3907 1.024 0 1.4147s1.024.3907 1.4147 0l1.6267-1.6267v2.8147c0 .98.3813 1.9 1.0747 2.5933l2.552 2.552c.1947.1947.4507.2933.7067.2933s.512-.0973.7067-.2933c.3907-.3907.3907-1.024 0-1.4147l-2.552-2.552c-.3147-.3147-.488-.7333-.488-1.1787v-2.8147l1.6267 1.6267Z"],
};
NGHI.duo = NGHI.fill;
const H = { mui: [12, 2.3333], huong: [0, -1], dai: 20.6667, toi: 24, canh: W };
const GF = "M14.6267 6.3733c.1947.1947.4507.2933.7067.2933s.512-.0973.7067-.2933c.3907-.3907.3907-1.024 0-1.4147l-3.3333-3.3333c-.3907-.3907-1.024-.3907-1.4147 0l-3.3333 3.3333c-.3907.3907-.3907 1.024 0 1.4147s1.024.3907 1.4147 0l1.6267-1.6267v18.252c0 .552.448 1 1 1s1-.448 1-1V4.748l1.6267 1.6267Z";
const song = (c) => net("tl", `M12 2.3333v${H.toi}`, c, AN) + net("ct", "M12 2.3333l-3.3333 3.3333", c, AN) + net("cp", "M12 2.3333l3.3333 3.3333", c, AN), giua = (c) => net("yen", "M15.3333 5.6667 12 2.3333 8.6667 5.6667M12 2.3333V23", c) + song(c), giuaTo = (c) => mang("yen", GF, c) + song(c);
/** Mốc viết bằng số khung 60 Hz. ben: dáng hai tên bên; giua: mốc của tenManh cho tên giữa. */
export const phaoHoa = (dur, { ben: b, giua: g, root }, gom = {}) => {
  const B = nacHinh(dur, TEN, b, diem, { root, ...gom, them: tenManh(dur, H, Object.fromEntries(Object.entries(g).map(([k, v]) => [k, k60(v)]))) });
  return { spec: B.spec, ve: veNac(B.nac, ve, NGHI, { daoFill: true, them: { outline: giua(1), "outline-duo": giua(1), fill: giuaTo(2), "fill-duo": giuaTo(1) } }) };
};
export default {
  y: "Pháo hoa: cả ba mũi tên thụp xuống, mũi giữa phóng thẳng lên trước, tới đỉnh thì hai mũi bên toé vọt lên ngả ra hai phía, lơ lửng một nhịp rồi cả ba rơi êm về chỗ",
  ...phaoHoa(1000, {
    giua: { mui: "10S -4.2, 13L -4.2, 20O 1, 37L 1, 51S -.5, 58S 0", duoi: "3O .5, 13L .4, 21O 3, 37L 3, 47F .45, 57L .4, 60L 0", cup: "10S -4, 13L -4, 18S 7, 37L 7, 47S 0" },
    ben: { len: "10S -3, 18L -3, 27O 1.9, 37L 1.8, 51S -.6, 58S 0", duoi: "10S -2.7, 18L -2.7, 28O 1.8, 37L 1.6, 51S -.5, 58S 0", ra: "10S 0, 18L 0, 27O 1.4, 38L 1.4, 50S 0", nga: "10S -4, 18L -4, 27O 18, 37L 19, 49S -3, 57S 0" },
  }),
};
