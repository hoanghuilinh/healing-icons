import { spec, net, mang, mo } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { lopDang } from "./import.mjs";
import { dangNe } from "./merge.mjs";
// ===== Vòng tròn là đầu, vạch là tấm ván giữ chặt ở đầu trái: đầu cúi xuống bên phải thì ván oằn, ván bật thì đầu thẳng dậy =====
const s = (v) => `${+v.toFixed(2)}`.replace(/^(-?)0\./, "$1."), tron = (r) => `M${12 - r} 10a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;
/** e: đầu phải của ván trĩu xuống bao nhiêu (âm là vểnh lên). */
const van = ([e]) => (e ? `M5 21Q12 21 ${s(19 - (e * e) / 24)} ${s(21 + e)}` : "M5 21H19");
/** Ván phải trĩu ít nhất bao nhiêu để cách vòng tròn (tâm x, y) 0,6 đơn vị. */
const canOan = (x, y) => {
  const hut = (e) => { let g = 99; for (let i = 0; i <= 40; i++) { const t = i / 40; g = Math.min(g, Math.hypot(5 * (1 - t) ** 2 + 24 * t * (1 - t) + (19 - (e * e) / 24) * t * t - x, 21 + e * t * t - y)); } return g < 9.6; };
  let a = -3, b = 7; if (!hut(a)) return a;
  for (let i = 0; i < 20; i++) { const m = (a + b) / 2; if (hut(m)) a = m; else b = m; }
  return b;
};
/** dau: mốc đầu (tx, ty); oan: mốc ván tự nẩy, lúc đầu đè lên thì ván luôn nhường đủ chỗ. */
export const cuiChao = (dur, { dau, oan, nac = 0.25 }) => {
  let cu = 0; // ván bật lại mỗi khung tối đa 1,1 đơn vị (dangNe gọi lần lượt từng khung)
  const f = doc("tx", oan, dur), x = doc("tx", dau.tx, dur), y = doc("ty", dau.ty, dur), P = dangNe(dur, "v", (t) => [(cu = Math.max(f(t), cu - 1.1, ...[-10, -5, 0, 6, 12, 18].map((u) => canOan(12 + x(t + u), 10 + y(t + u)))))], [nac], { o: "5 21" });
  return {
    spec: spec(dur, { ...P.bp, dau: { o: "12 10", ...dau } }, { tron: true }),
    ve: { outline: lopDang(P, van, "net", 2) + net("dau", tron(7)), "outline-duo": lopDang(P, van, "net") + mang("dau", tron(7), 2, 'opacity=".3"') + net("dau", tron(7)), fill: lopDang(P, van, "net", 2) + mang("dau", tron(8)), "fill-duo": lopDang(P, van, "net") + mo(0.4, mang("dau", tron(8), 2)) },
  };
};
export default {
  y: "Cúi chào trên bục: cái đầu tròn ngẩng lên một chút lấy đà, rồi cúi gập xuống bên phải tì vào đầu bục làm bục oằn theo, giữ yên một nhịp chào, rồi từ tốn ngẩng lên, bục thẳng lại theo và đầu về ngay ngắn",
  ...cuiChao(920, {
    dau: { tx: "125S -1, 155L -1, 340S 3.5, 455L 3.5, 660S -.5, 690L -.5, 800S .1, 880S 0", ty: "125S -.7, 155L -.7, 200S -.7, 350S 2.1, 452L 2.1, 660S -.8, 690L -.8, 800S .15, 880S 0" },
    oan: "460L 0, 590S -.7, 700S .25, 790S 0",
  }),
};
