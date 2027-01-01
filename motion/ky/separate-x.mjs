import { spec, net, mang, mo, AN } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { gonMoc, nutCua } from "./arrow-trend-down.mjs";
import { netNac } from "./redo-2.mjs";
import { gomNac } from "./reuse.mjs";
const so = (n) => +n.toFixed(1), RAD = Math.PI / 180, L = 16.6667, am = (m) => m?.replace(/(-?[\d.]+)(?=\s*(,|$))/g, (x) => -x || 0);
/** Một dải băng bên phải: chân cách giữa b, ngả ra ngoài th độ, c là đoạn còn thẳng tính từ chân, phần trên uốn đều ra ngoài ph độ. Dải luôn dài L. bot: bớt mỗi đầu. Trả [chân, hết đoạn thẳng, ngọn, bán kính]. */
const dai = ([b, th, ph, c], bot = 0) => {
  const a = th * RAD, f = ph * RAD, k = Math.min(c, L), R = Math.abs(f) > 0.01 ? (L - k) / f : 1e5, S = (s) => s <= k ? [b + s * Math.sin(a), 20.3333 - s * Math.cos(a)] : (() => { const g = a + (s - k) / R; return [b + k * Math.sin(a) + R * (Math.cos(a) - Math.cos(g)), 20.3333 - k * Math.cos(a) - R * (Math.sin(g) - Math.sin(a))]; })();
  return [S(bot), S(Math.max(k, bot)), S(L - bot), Math.abs(R), S(L / 2)];
};
const P = ([x, y], h) => `${so(12 + h * x)} ${so(y)}`;
const len = (k, h, bot) => { const [a, b, c, R] = dai(k, bot); return `${P(a, h)}L${P(b, h)}` + (R > 2000 ? `L${P(c, h)}` : `A${so(R)} ${so(R)} 0 0 ${k[2] * h > 0 ? 1 : 0} ${P(c, h)}`); };
const xuong = (k, h, bot) => { const [a, b, c, R] = dai(k, bot); return `${P(c, h)}` + (R > 2000 ? `L${P(b, h)}` : `A${so(R)} ${so(R)} 0 0 ${k[2] * h > 0 ? 0 : 1} ${P(b, h)}`) + `L${P(a, h)}`; };
const DINH = [[-1.6667, -3.3333], [0, -1.6667], [1.6667, 0], [0, 1.6667], [-1.6667, 3.3333]];
/** Mũi phải (tâm 20 12, xoay r độ) phải đứng cách giữa bao xa để dải không tới gần hơn `cach` (giữa nét tới giữa nét). */
const canTranh = (k, r, cach) => {
  const C = Math.cos(r * RAD), S = Math.sin(r * RAD), V = DINH.map(([x, y]) => [x * C - y * S, 12 + x * S + y * C]), D = Array.from({ length: 25 }, (_, i) => dai(k, (i * L) / 48)).flatMap((d) => [d[0], d[2]]);
  let m = -9; for (const [x, y] of V) for (const [u, v] of D) { const h = cach * cach - (y - v) ** 2; if (h > 0) m = Math.max(m, u + Math.sqrt(h) - x - 8); } return m;
};
/** Viết cho bên phải, bên trái soi gương. bang: { b, th, ph, c } như trên (b là độ dời so với lúc nghỉ); mui: { tx, r }, bị dải đẩy thì tự né ra giữ khe; root. Dải vẽ sẵn theo nấc nên nét luôn dày 2. */
export const bocBang = (dur, { bang, mui, root }, sai = 0.25, yen = 0.1) => {
  const f = [bang.b, bang.th, bang.ph, bang.c ?? "0L 0"].map((m, i) => { const g = m ? doc("tx", m, dur) : () => 0; return i ? g : (t) => 2.3333 + g(t); });
  const xa = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
  const Z = gomNac(dur, (t) => f.map((g) => g(t)), [2.3333, 0, 0, 0], (p, q) => { const a = dai(p), b = dai(q); return Math.max(xa(a[0], b[0]), xa(a[2], b[2]), xa(a[4], b[4])); }, "a", sai, yen);
  const X = doc("tx", mui.tx, dur), R = doc("tx", mui.r, dur), tx = gonMoc((t) => Math.max(X(t), ...[-9, 0, 9].map((e) => canTranh(f.map((g) => g(Math.max(0, t + e))), R(t), 3))), dur, 0.05, nutCua(mui.tx, mui.r, bang.ph), 0, 2);
  return { nac: Z.nac, spec: spec(dur, { ...(root ? { root } : {}), ...Z.parts, mp: { o: "20 12", tx, r: mui.r }, mt: { o: "4 12", tx: am(tx), r: am(mui.r) } }, { tron: true }) };
};
const MT = "M5.6667 8.6667 2.3333 12 5.6667 15.3333", MP = "M18.3333 8.6667 21.6667 12 18.3333 15.3333";
const FV = ["M9.6667 2.6667c-.552 0-1 .448-1 1V20.3333c0 .552.448 1 1 1s1-.448 1-1V3.6667c0-.552-.448-1-1-1Z", "M14.3333 2.6667c-.552 0-1 .448-1 1V20.3333c0 .552.448 1 1 1s1-.448 1-1V3.6667c0-.552-.448-1-1-1Z"];
const FT = "M6.3733 7.96c-.3907-.3907-1.024-.3907-1.4147 0l-3.3333 3.3333c-.3907.3907-.3907 1.024 0 1.4147l3.3333 3.3333c.1947.1947.4507.2933.7067.2933s.512-.0973.7067-.2933c.3907-.3907.3907-1.024 0-1.4147l-2.6267-2.6267 2.6267-2.6267c.3907-.3907.3907-1.024 0-1.4147Z", FP = "M19.04 7.96c-.3907-.3907-1.024-.3907-1.4147 0s-.3907 1.024 0 1.4147l2.6267 2.6267-2.6267 2.6267c-.3907.3907-.3907 1.024 0 1.4147.1947.1947.4507.2933.7067.2933s.512-.0973.7067-.2933l3.3333-3.3333c.3907-.3907.3907-1.024 0-1.4147l-3.3333-3.3333Z";
export const veBang = (nac) => {
  const dong = (c) => netNac(nac, "a", (k) => `M${len(k, -1, 0)}M${len(k, 1, 0)}`, c), nghi = net("ay", "M9.6667 3.6667V20.3333") + net("ay", "M14.3333 3.6667V20.3333"), to = (c) => FV.map((d) => mang("ay", d, c)).join("") + dong(c);
  return {
    outline: nghi + dong(1) + net("mt", MT, 2) + net("mp", MP, 2),
    "outline-duo": mo(0.3, mang("ay", "M14.3333 4 14.3333 20 9.6667 20 9.6667 4 14.3333 4Z", 2), ...nac.map((k, i) => mang("a" + i, `M${len(k, -1, 0.3333)}L${xuong(k, 1, 0.3333)}Z`, 2, AN))) + nghi + dong(1) + net("mt", MT) + net("mp", MP),
    fill: to(1) + mang("mt", FT, 2) + mang("mp", FP, 2), "fill-duo": mo(0.4, to(2)) + mang("mt", FT) + mang("mp", FP),
  };
};
// ===== separate-x =====
const DUR = 900, B = bocBang(DUR, {
  bang: { b: "133.333S -2.3333, 383.333L -2.3333, 483.333S 1.2, 533.333L 1.2, 666.667S -.4, 783.333S 0", th: "383.333L 0, 483.333S -2, 533.333L -2, 666.667S 1, 783.333S 0", ph: "166.667L 0, 366.667S 34, 383.333L 34, 483.333S -5, 650S 2, 783.333S 0", c: "0L 16.6667, 166.667L 16.6667, 366.667S 0" },
  mui: { tx: "133.333S -2.2, 183.333L -2.2, 283.333S -.5, 366.667S .5, 400L .5, 466.667O .85, 550L .85, 683.333S -.5, 816.667S 0", r: "166.667L 0, 366.667S 9, 400L 9, 483.333S -3, 650S 2, 783.333S 0" },
});
export default {
  y: "Bóc băng dính: hai dải áp khít vào nhau thành một, rồi toác ra từ trên ngọn cong về hai phía như chữ Y, đường rách chạy dần xuống, chân cuối cùng tuột phựt, hai dải bật thẳng và hai mũi văng ra",
  spec: B.spec, ve: veBang(B.nac),
};
