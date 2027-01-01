import { spec, net, mang, mo, AN } from "./_dung.mjs";
import { khung } from "./file.mjs";
import { doc } from "./pen-writing.mjs";
import { doc2 } from "./pen-2.mjs";
// Bút chia hai khúc lồng nhau dọc thân: khúc đuôi trượt vào lúc bút bật lên trong thế dựng đứng.
const NGOI = "M16.1818 9.4849L13.212 12.4547C12.1117 13.5549 9 13.6667 9 13.6667C9 13.6667 9.1745 10.4921 10.212 9.4547L13.1818 6.4849", DUOI = "M16.0404 9.6263L19.712 5.9547C20.5404 5.1263 20.5404 3.7831 19.712 2.9547C18.8836 2.1263 17.5404 2.1263 16.712 2.9547L13.0404 6.6263", DUOIN = "M14.9091 10.7576L19.712 5.9547C20.5404 5.1263 20.5404 3.7831 19.712 2.9547C18.8836 2.1263 17.5404 2.1263 16.712 2.9547L11.9091 7.7576Z";
const NGOIF = "M17.2692 9.4788L13.3801 13.3679C12.1975 14.5505 9.5255 14.6532 9.0055 14.6612C8.7415 14.6612 8.4868 14.5559 8.2988 14.3679C8.1068 14.1772 8.0015 13.9159 8.0055 13.6452C8.0148 13.1252 8.1161 10.4692 9.2988 9.2878L13.1879 5.3987L14.3800 8.2873Z", DUOIF = "M15.9257 10.8223L20.418 6.33C21.542 5.2047 21.542 3.374 20.418 2.2487C19.326 1.1594 17.4247 1.1607 16.3367 2.2487L11.8444 6.7422L13.0365 9.6308Z";
const NGOID = "M17.3775 9.3700L13.4884 13.2591C13.0991 13.6484 12.592 13.8923 12.1415 14.0529C11.6768 14.2185 11.1848 14.3259 10.7517 14.3968C10.315 14.4684 9.9145 14.5068 9.6243 14.5275C9.4785 14.5379 9.3587 14.5439 9.2739 14.5473C8.9546 14.5604 8.6417 14.4933 8.4075 14.2591C8.1702 14.0219 8.1061 13.7148 8.1193 13.3928C8.1228 13.3079 8.1288 13.1881 8.1392 13.0423C8.1598 12.7521 8.1982 12.3517 8.2698 11.9149C8.3408 11.4818 8.4481 10.9898 8.6137 10.5252C8.7744 10.0746 9.0183 9.5675 9.4075 9.1782L13.2966 5.2891L14.4885 8.1781Z", DUOID = "M16.0340 10.7135L20.4884 6.2591C21.6149 5.1326 21.6149 3.3047 20.4884 2.1782C19.3619 1.0517 17.5341 1.0517 16.4076 2.1782L11.9531 6.6326L13.1450 9.5216Z";
const X0 = 2.3333, X1 = 21.6667, Y1 = 17.6667, Y2 = 21.6667, DAI = 21.5, DO = 180 / Math.PI;
/** Dây đàn căng giữa hai đầu cố định, gập ở một điểm: hai nét xoay quanh hai đầu dây, dài vừa tới điểm gập (đầu tròn chồng nhau nên bề dày luôn đủ). k(t): hoành độ điểm gập; v(t): võng xuống bao nhiêu; op: lúc nào hiện (dây thẳng thì dùng nét liền). */
export const dayDan = (dur, ten, y, k, v, op) => {
  const d = (a, b) => (1 - Math.hypot(a, b) / (DAI + 4.5)) / 1.01;
  return {
    [ten + "t"]: { ...khung(dur, `${X0} ${y}`, undefined, (t) => ({ r: Math.atan2(v(t), k(t) - X0) * DO, d: d(k(t) - X0, v(t)) })), op },
    [ten + "p"]: { ...khung(dur, `${X1} ${y}`, undefined, (t) => ({ r: Math.atan2(-v(t), X1 - k(t)) * DO, d: d(X1 - k(t), v(t)) })), op },
  };
};
const veDay = (ten, y, c) => net("yen", `M${X0} ${y}H${X1}`, c) + net(ten + "t", `M${X0} ${y}h${DAI}v1.5v-3`, c, AN) + net(ten + "p", `M${X1} ${y}h${-DAI}v1.5v-3`, c, AN);
/** Ngòi miết trên dây. x, y, r: ngòi so với chỗ nghỉ (y chỉ dùng khi ngòi không tì lên dây); ti: [ngòi chạm dây, võng hết cỡ, buông]; sau: dây trên võng bao sâu; duoi: dây dưới được võng tối đa; nay, nay2: biên độ dây trên và dưới nảy lại; T: một nhịp rung (ms); tat: rung tắt dần; gon: dòng ngắn giật theo; thut: khúc đuôi trượt vào (đơn vị mỗi trục, ghi số âm). */
export const mietDay = (dur, { x, y, r, ti: [c0, cs, c1], sau, duoi, nay, nay2, T = 150, tat = 130, ke = 1.95, gon, thut }) => {
  const X = doc(dur, x, 9), V = doc(dur, y, 13.6667), em = (t, a, b) => { const u = Math.min(1, Math.max(0, (t - a) / (b - a))); return u * u * (3 - 2 * u); };
  const gap = (t) => (t < c1 ? X(t) : X(c1) + (12 - X(c1)) * em(t, c1, c1 + T * 0.7));
  const rung = (t, u0, u1) => { const u = t - c1; return Math.cos((2 * Math.PI * u) / T) * (u0 + (u1 - u0) * em(u, 0, T / 2)) * Math.exp(-Math.max(0, u - T / 2) / tat) * (1 - em(t, dur - 200, dur - 32)); };
  const tren = (t) => (t <= c1 ? sau * em(t, c0, cs) : rung(t, sau, nay));
  // Dây trên gần chạm thì dây dưới võng theo, nông hơn.
  const day2 = (t) => (t <= c1 ? duoi[1] * em(tren(t), duoi[0], sau) : rung(t, duoi[1], nay2));
  const tip = (t) => (t >= c0 && t <= c1 ? Y1 + tren(t) - ke : V(t));
  const dong = `0L 0, ${c0 - 1}L 0, ${c0}L 1, ${dur - 30}L 1, ${dur - 29}L 0`;
  return { but: { ...khung(dur, "9 13.6667", undefined, (t) => ({ tx: X(t) - 9, ty: tip(t) - 13.6667 })), r }, duoi: { ...doc2(thut), o: "12 12", up: "but" }, ...dayDan(dur, "a", Y1, gap, tren, dong), ...dayDan(dur, "b", Y2, gap, day2, dong), yen: { o: "12 12", op: `0L 1, ${c0 - 1}L 1, ${c0}L 0, ${dur - 30}L 0, ${dur - 29}L 1` }, gon: { o: "3.7246 13.6667", ...gon } };
};
const muc = (c) => net("gon", "M2.3333 13.6667H5.1159", c) + veDay("a", Y1, c) + veDay("b", Y2, c);
const DUR = 960;
export default {
  y: "Bút nhấc lên rồi tì ngòi lên dòng kẻ làm nó võng như dây đàn, miết một mạch sang phải kéo chỗ võng chạy theo, tới đầu kia thì buông: dây bật ngược lên rung bần bật, dây dưới rung theo, bút bật về chỗ",
  spec: spec(DUR, mietDay(DUR, {
    x: "110S .5, 200F -.5, 290S 0, 515S 6.4, 590L 6.4, 775G -.3, 890G 0", y: "110S -.75, 200F 2.05, 515L 4.25, 585S -.5, 640S -.2, 775G .12, 890G 0", r: "110S 5, 200S -4, 290S -12, 515S -46, 585S -38, 775G 3, 890G 0",
    thut: "480L 0, 565S -2.55, 635L -2.55, 760G 0",
    ti: [200, 300, 515], sau: 2.2, duoi: [0.9, 1.15], nay: 1.6, nay2: 0.9, gon: { ty: "552L 0, 610O -.9, 740G .15, 850G 0" },
  }), { tron: true }),
  ve: {
    outline: muc(2) + net("duoi", DUOI) + net("but", NGOI),
    "outline-duo": mo(0.3, mang("but", NGOI + "Z", 2), mang("duoi", DUOIN, 2)) + muc(1) + net("duoi", DUOI) + net("but", NGOI),
    fill: mang("duoi", DUOIF) + mang("but", NGOIF) + muc(2),
    "fill-duo": mo(0.4, mang("duoi", DUOID, 2), mang("but", NGOID, 2)) + muc(1),
  },
};
