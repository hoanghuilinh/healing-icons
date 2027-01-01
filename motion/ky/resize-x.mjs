import { spec, net, mang, mo, AN } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { gon, hienDong, yenNghi } from "./arrow-trend-down.mjs";
import { netNac } from "./redo-2.mjs";
import { gomNac } from "./reuse.mjs";
const so = (n) => +n.toFixed(2), am = (m) => m?.replace(/(-?[\d.]+)(?=\s*(,|$))/g, (x) => -x || 0);
/** Vách trái (h -1) hay phải (h 1): dạt x vào trong, cong v đơn vị ở giữa (dương là phồng ra ngoài, hai đầu khum vào), ngả r độ quanh chân (dương là nóc đổ vào trong). */
const vach = ([x, v, r], h) => {
  const g = -0.72 * v + x, e = 0.28 * v + x, co = (v * v) / 12.5, C = Math.cos((r * Math.PI) / 180), S = Math.sin((r * Math.PI) / 180);
  const P = (a, y) => { const u = 3 + a * C + (20.3333 - y) * S, w = 20.3333 - (20.3333 - y) * C + a * S; return `${so(h < 0 ? u : 24 - u)} ${so(w)}`; };
  return `M${P(e, 3.6667 + co)}Q${P(2 * g - e, 12)} ${P(e, 20.3333 - co)}`;
};
/** Viết cho bên trái, bên phải soi gương. vach: { tx, cong, r }: vách dạt, cong, ngả như trên; mui: { tx }; gap: mỗi cánh khép vào thêm bao nhiêu độ (âm là bẹt ra). Hai vách vẽ sẵn theo nấc nên nét luôn dày 2. */
export const chongTay = (dur, { vach: v, mui, gap }, sai = 0.2) => {
  const op = hienDong(dur), K = [v.tx, v.cong, v.r].map((m) => (m ? doc("tx", m, dur) : () => 0));
  const Z = gomNac(dur, (t) => K.map((f) => f(t)), [0, 0, 0], (p, q) => { const [a, b, c] = p.map((x, i) => x - q[i]); return Math.max(Math.abs(a - 0.72 * b + 0.145 * c), Math.abs(a + 0.28 * b + 0.28 * c), Math.abs(a + 0.28 * b)); }, "a", sai);
  const canh = (h, r) => gon({ o: `${12 + 5.3333 * h} 12`, tx: h < 0 ? mui.tx : am(mui.tx), r, op });
  return { nac: Z.nac, spec: spec(dur, { yen: yenNghi(dur), ...Z.parts, t1: canh(-1, gap), t2: canh(-1, am(gap)), p1: canh(1, am(gap)), p2: canh(1, gap) }, { tron: true }) };
};
const MT = "M9.6667 9 6.6667 12 9.6667 15", MP = "M14.3333 9 17.3333 12 14.3333 15";
const FV = ["M3 2.6667c-.552 0-1 .448-1 1V20.3333c0 .552.448 1 1 1s1-.448 1-1V3.6667c0-.552-.448-1-1-1Z", "M21 2.6667c-.552 0-1 .448-1 1V20.3333c0 .552.448 1 1 1s1-.448 1-1V3.6667c0-.552-.448-1-1-1Z"];
const FM = ["M10.3733 8.2933c-.3907-.3907-1.024-.3907-1.4147 0l-3 3c-.3907.3907-.3907 1.024 0 1.4147l3 3c.1947.1947.4507.2933.7067.2933s.512-.0973.7067-.2933c.3907-.3907.3907-1.024 0-1.4147l-2.2933-2.2933 2.2933-2.2933c.3907-.3907.3907-1.024 0-1.4147Z", "M15.04 8.2933c-.3907-.3907-1.024-.3907-1.4147 0s-.3907 1.024 0 1.4147l2.2933 2.2933-2.2933 2.2933c-.3907.3907-.3907 1.024 0 1.4147.1947.1947.4507.2933.7067.2933s.512-.0973.7067-.2933l3-3c.3907-.3907.3907-1.024 0-1.4147l-3-3Z"];
export const veChong = (nac) => {
  const vachVe = (c) => FV.map((d) => mang("ay", d, c)).join("") + netNac(nac, "a", (k) => vach(k, -1) + vach(k, 1), c);
  const canh = (c) => net("t1", "M6.6667 12 9.6667 9", c, AN) + net("t2", "M6.6667 12 9.6667 15", c, AN) + net("p1", "M17.3333 12 14.3333 9", c, AN) + net("p2", "M17.3333 12 14.3333 15", c, AN);
  const mui = (c, to) => (to ? FM.map((d) => mang("yen", d, c)) : [MT, MP].map((d) => net("yen", d, c))).join("") + canh(c);
  return { outline: vachVe(1) + mui(2), "outline-duo": vachVe(1) + mui(1), fill: vachVe(1) + mui(2, 1), "fill-duo": mo(0.4, vachVe(2)) + mui(1, 1) };
};
const DUR = 900, B = chongTay(DUR, {
  vach: { tx: "166.667S 1.9, 250L 1.9, 383.333O -.1, 466.667L -.1, 583.333S .55, 716.667S -.1, 816.667S 0", cong: "100L 0, 166.667S -.9, 250L -.9, 383.333O 2.25, 466.667L 2.25, 583.333S -.7, 716.667S .15, 816.667S 0" },
  mui: { tx: "50L 0, 166.667S 2, 264L 2, 383.333O -2.55, 466.667L -2.55, 583.333S .7, 733.333S 0" }, gap: "50L 0, 166.667S -20, 250L -20, 366.667O 14, 466.667L 14, 600S -5, 733.333S 0",
});
export default {
  y: "Người chống tay trong khe hẹp: hai vách ép vào làm hai khuỷu tay bẹt ra, gồng một nhịp rồi duỗi phắt, hai mũi nhọn lại thúc hai vách lùi xa cong vồng ở giữa, vách bật thẳng đẩy tay co về",
  spec: B.spec, ve: veChong(B.nac),
};
