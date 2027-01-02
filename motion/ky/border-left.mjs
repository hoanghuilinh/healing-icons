import { spec } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { luoi, nhan, veVien } from "./border-bottom.mjs";
import { lopDang } from "./import.mjs";
import { dangNe } from "./merge.mjs";
import { giuNac } from "./open-external.mjs";
// ===== Màng loa: vạch là màng loa kẹp hai đầu, phập ra một cái, luồng hơi đẩy từng cột chấm cong thành hình )))) =====
const C = luoi((c) => c === 0), s = (n) => +n.toFixed(2), P0 = 0.25, hang = (r) => P0 + (1 - P0) * (1 - ((r - 2) / 2) ** 2);
// Hai chấm đối nhau qua hàng giữa đi y như nhau nên chung một bộ phận.
const NHOM = C.filter((o) => o.r < 3).map((o) => [o.n, C.filter((p) => p.c === o.c && Math.abs(p.r - 2) === Math.abs(o.r - 2))]);
/** mang: mốc độ phồng giữa vạch (dương là sang phải); cot(c): mốc dời của hàng giữa cột c, hàng trên cùng dưới cùng chỉ dời một phần tư; tho: nấc đổi dáng nền thô gấp mấy lần. */
export const mangLoa = (dur, mang, cot, tho = 1) => {
  const M = doc("tx", mang, dur), D = doc("tx", cot(4), dur), P = dangNe(dur, "v", giuNac(dur, (t) => [M(t)], [0.25]), [0.01]), N = dangNe(dur, "n", giuNac(dur, (t) => [M(t), D(t)], [0.45 * tho, 0.45 * tho]), [0.01, 0.01]);
  const vach = ([b]) => (b ? `M3.67 3.67Q${s(3.6667 + 2 * b)} 12 3.67 20.33` : "M3.6667 3.6667V20.3333");
  const nen = ([b, d]) => `M3.33 3.33Q${s(3.33 + 2 * b)} 12 3.33 20.67H${s(20.67 + P0 * d)}Q${s(20.67 + (2 - P0) * d)} 12 ${s(20.67 + P0 * d)} 3.33Z`;
  return {
    spec: spec(dur, { ...P.bp, ...N.bp, ...Object.fromEntries(NHOM.map(([n, [o]]) => [n, { o: "12 12", tx: nhan(cot(o.c), hang(o.r)) }])) }, { tron: true }),
    ve: veVien({ vach: (c) => lopDang(P, vach, "net", c), nen: lopDang(N, nen, "mang", 2), nhom: NHOM }),
  };
};
export default {
  y: "Màng loa: vạch bên trái là màng loa kẹp hai đầu, hóp lại rồi phập một cái phồng sang phải, tiếng đập lan qua từng cột chấm, cột nào tới lượt thì cong vồng ra thành hình vòng cung như sóng âm, rồi cả loạt bị hút về và màng rung nhẹ thêm một nhịp",
  ...mangLoa(880, "115S -1.1, 140L -1.1, 255S 3.3, 290L 3.3, 450S -1, 600S .4, 740S 0", (c) => { const t = (c - 1) * 12, a = [0, 3.8, 3.4, 2.95, 2.5][c]; return `${184 + t}L 0, ${264 + t}S ${a}, ${325 + t}L ${a}, ${520 + t}G -.7, ${650 + t * 0.7}S .2, ${770 + t * 0.5}S 0`; }),
};
