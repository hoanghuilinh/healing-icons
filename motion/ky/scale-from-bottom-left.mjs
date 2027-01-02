import { spec, mo } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { dangNe } from "./merge.mjs";
import { gon, lopGon } from "./rect-layout-grid-3.mjs";
// Ô góc là mầm cây. Dáng ô [ngon, goc]: ngọn (góc trên phải) chạy chéo lên phải, hai gốc trượt trên hai vách. Dáng khung [dinh, vai]: góc trên phải bị đội ra, hai góc kề nới theo; góc dưới trái không rời chỗ.
const di = ([x, y], [X, Y], l) => { const k = l / Math.hypot(X - x, Y - y); return [x + (X - x) * k, y + (Y - y) * k]; }, P = (p) => p.map(gon).join(" ");
/** Góc bo ở đỉnh v giữa a và b, cách đỉnh r. */
const bo = (a, v, b, r) => { const p = di(v, a, r), q = di(v, b, r), R = gon(r * Math.tan(Math.acos(((p[0] - v[0]) * (q[0] - v[0]) + (p[1] - v[1]) * (q[1] - v[1])) / r / r) / 2)); return `L${P(p)}A${R} ${R} 0 0 1 ${P(q)}`; };
// lui: 0 là đường giữa nét, 1 là mép ngoài; trai, day: vách trái và đáy; r0: góc bo ở góc neo (trống: nét hở, lúc động hai đầu lùi vào 0,3 cho khuất trong viền).
const mam = ([n, g], lui = 0, trai = 3.6667, day = 20.3333, r0 = 0) => { const e = !r0 && (n || g) ? 0.3 : 0, a = [trai + e, 13 - lui - g], v = [11 + lui + n, 13 - lui - n], b = [11 + lui + g, day - e]; return `M${P(a)}${bo(a, v, b, 1.3333 + lui)}L${P(b)}${r0 ? `H${gon(trai + r0)}A${gon(r0)} ${gon(r0)} 0 0 1 ${gon(trai)} ${gon(day - r0)}Z` : ""}`; };
const khungRa = ([d, u], no = 0) => { const a = 3.6667 - no, b = 20.3333 + no, r = 2.6667 + no, tt = [a, a - u], tp = [b + d, a - d], dp = [b + u, b], dt = [a, b]; return `M${P(di(tt, tp, r))}${bo(tt, tp, dp, r)}${bo(tp, dp, dt, r)}${bo(dp, dt, tt, r)}${bo(dt, tt, tp, r)}Z`; };
/** ngon, goc: mốc ngọn và gốc; doi: mốc góc khung bật thêm sau khi bị đội (ngọn tới gần góc khung là tự đội, khe giữ 1,1); vai: hai góc kề nới theo bằng mấy phần. */
export const namMam = (dur, { ngon, goc, doi, vai, nac = [0.5, 0.35, 0.3] }) => {
  const [n, g, d] = [ngon, goc, doi].map((m) => doc("tx", m, dur)), A = dangNe(dur, "m", (t) => [n(t), g(t)], nac.slice(0, 2)), B = dangNe(dur, "k", (t) => [Math.max(d(t), n(t) - 6.2)], [nac[2]]);
  const o = (c) => lopGon(A, (v) => mam(v), "net", c), k = lopGon(B, ([v]) => khungRa([v, v * vai]), "net");
  return {
    spec: spec(dur, { ...A.bp, ...B.bp }, { tron: true }),
    ve: {
      outline: o(2) + k, "outline-duo": mo(0.3, lopGon(A, (v) => mam(v, 0, 3.6667, 20.3333, 2.6667), "mang", 2)) + o(1) + k,
      fill: lopGon(A, (v) => mam(v, 1, 3.6667, 20.3333, 2.6667), "mang", 2) + k,
      "fill-duo": mo(0.4, lopGon(B, ([v]) => khungRa([v, v * vai], 1), "mang", 2)) + lopGon(A, (v) => mam(v, 1, 2.6667, 21.3333, 3.6667), "mang"),
    },
  };
};
export default {
  y: "Mầm đâm chồi: ô ở góc dưới trái nén mình xuống gốc, rồi ngọn nhọn đâm chéo vọt lên phải, hai gốc trượt theo sau dọc hai vách, ngọn húc góc trên phải của khung bật ra, ô nở đầy khung một nhịp, rồi rút về góc, lún một chút rồi yên",
  ...namMam(900, {
    ngon: "130S -1.8, 165L -1.8, 335S 8.5, 470L 8.5, 690S -.7, 820S 0", goc: "130S -1.26, 185L -1.26, 395S 6, 470L 6, 690S -.5, 820S 0",
    doi: "470L 0, 640S -.4, 770S 0", vai: 0.25,
  }),
};
