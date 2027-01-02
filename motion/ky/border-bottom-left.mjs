import { spec, net } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { luoi, nhan, veVien } from "./border-bottom.mjs";
import { lopDang } from "./import.mjs";
import { dangNe } from "./merge.mjs";
import { giuNac } from "./open-external.mjs";
// ===== Thước gập: hai cạnh là hai thanh thẳng quay quanh bản lề ở góc dưới trái, chấm bị lùa theo, càng xa cạnh càng ít =====
const G = [3.6667, 20.3333], D = 16.6667, RAD = Math.PI / 180, s = (n) => +n.toFixed(2), C = luoi((c, r) => c === 0 || r === 4);
/** a, b: mốc góc gập vào trong (độ, âm là mở quá) của cạnh đứng, cạnh ngang; h: cả hình; xa: góc trên phải của lưới bị ép ra bao nhiêu khi khép hết (đơn vị mỗi độ). */
export const thuoc = (dur, a, b, h, xa = 0) => {
  const [A, B] = [a, b].map((m) => doc("r", m, dur)), K = D * RAD * 0.98;
  const P = dangNe(dur, "n", giuNac(dur, (t) => [A(t), B(t)], [1.8, 1.8]), [0.01, 0.01], { tranh: Object.values(h ?? {}).filter((x) => /,/.test(x)) });
  // Mỗi chấm dời theo đúng mốc của hai cạnh, nhân phần của nó.
  const nen = ([p, q]) => `M${s(G[0] - 0.33)} ${s(G[1] + 0.33)}L${s(G[0] - 0.33 + 17.3333 * Math.sin(p * RAD))} ${s(G[1] + 0.33 - 17.3333 * Math.cos(p * RAD))}L${s(20.67 + xa * p)} ${s(3.33 - xa * q)}L${s(G[0] - 0.33 + 17.3333 * Math.cos(q * RAD))} ${s(G[1] + 0.33 - 17.3333 * Math.sin(q * RAD))}Z`;
  const cham = ({ x, y }) => { const u = (x - G[0]) / D, v = (G[1] - y) / D; return { o: `${x} ${y}`, tx: nhan(a, K * v * (1 - u) + xa * u * v), ty: nhan(b, -K * u * (1 - v) - xa * u * v) }; };
  return {
    spec: spec(dur, { ...(h ? { root: { o: "3.6667 20.3333", ...h } } : {}), ...P.bp, dung: { o: G.join(" "), r: a }, ngang: { o: G.join(" "), r: nhan(b, -1) }, ...Object.fromEntries(C.map((o) => [o.n, cham(o)])) }, { tron: true }),
    ve: veVien({ vach: (c) => net("dung", "M3.6667 3.6667V20.3333", c) + net("ngang", "M3.6667 20.3333H20.3333", c), nen: lopDang(P, nen, "mang", 2), nhom: C.map((o) => [o.n, [o]]) }),
  };
};
export default {
  y: "Thước gập: hai cạnh hé mở một chút, rồi gập vào quanh bản lề ở góc, cạnh đứng trước cạnh ngang sau, lùa lưới chấm dồn về góc đối, khựng lại rồi bật phắt mở vuông quá tay, chấm giãn ra theo và khớp đúng góc",
  ...thuoc(880, "120S -2, 145L -2, 335G 17, 420L 17, 545F -4, 660S 1.2, 790S 0", "120S -2, 180L -2, 365G 13, 420L 13, 545F -4, 660S 1.2, 790S 0", { tx: "400L 0, 545F .5, 700S 0", ty: "400L 0, 545F -.5, 700S 0" }),
};
