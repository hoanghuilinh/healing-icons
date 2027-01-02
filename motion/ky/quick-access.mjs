import { spec, net, mang, khoet } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { doc } from "../ky-td/_td.mjs";
import { lopDang } from "./import.mjs";
import { dangNe } from "./merge.mjs";
// ===== Núm số của két: tám nan quay cả cụm, nan nào dừng ở đỉnh thì thọc dài vào giữa như chốt =====
const s = (n) => `${+n.toFixed(4) + 0}`, tron = (r) => `M${s(12 - r)} 12a${r} ${r} 0 1 0 ${s(2 * r)} 0a${r} ${r} 0 1 0 ${s(-2 * r)} 0Z`;
/** Đĩa bán kính r vẽ bằng bốn khúc cong như hình gốc Fill: Chromium vẽ mép khúc cong và mép cung tròn khác nhau một chút, dùng cung thì mép nhảy nhẹ lúc bắt đầu chạy. */
export const dia = (r) => { const k = s(r * 0.4486), b = s(r), am = s(-r), h = s(r * 0.5514); return `M12 ${s(12 - r)}c-${h} 0 ${am} ${k} ${am} ${b}s${k} ${b} ${b} ${b} ${b}-${k} ${b}-${b}-${k}-${b}-${b}-${b}Z`; };
/** Nan thứ i (0 ở đỉnh, xuôi chiều kim đồng hồ), đầu trong ăn vào giữa thêm k. */
const nan = (i, k = 0) => { const g = (i * Math.PI) / 4, p = (r) => `${s(12 + r * Math.sin(g))} ${s(12 - r * Math.cos(g))}`; return `M${p(6.6667)}L${p(4.6667 - k)}`; };
/** quay: mốc góc; mat: mốc cả mặt số (tx, ty); chot: { số nan: mốc đầu trong thọc vào }. */
export const numKet = (dur, { quay, mat, chot, nac = 0.4 }) => {
  const C = Object.entries(chot).map(([i, m]) => { const f = doc("tx", m, dur); return [+i, dangNe(dur, `n${i}x`, (t) => [f(t)], [nac], { up: "quay", tranh: [quay, ...Object.values(mat)] })]; }), dung = C.map(([i]) => i);
  const yen = [0, 1, 2, 3, 4, 5, 6, 7].filter((i) => !dung.includes(i)), dong = (c) => C.map(([i, P]) => lopDang(P, ([k]) => nan(i, k), "net", c)).join(""), nen = yen.map((i) => nan(i)).join(""), cac = (c) => net("quay", nen, c) + dong(c);
  return {
    spec: spec(dur, { ...Object.assign({}, ...C.map(([, P]) => P.bp)), quay: { o: "12 12", deu: 45, ...mat, r: quay }, mat: { o: "12 12", ...mat } }, { tron: true }),
    ve: { outline: net("mat", tron(9.6667)) + cac(2), "outline-duo": mang("mat", tron(9.6667), 2, 'opacity=".3"') + net("mat", tron(9.6667)) + cac(1), fill: khoet(netDen("quay", nen) + dong("#000"), mang("mat", dia(10.6667))), "fill-duo": mang("mat", tron(10.6667), 2, 'opacity=".4"') + cac(1) },
  };
};
export default {
  y: "Vặn số két: tám nan vặn ngược lấy đà rồi quay phải đúng hai nấc, nan vừa lên đỉnh thọc dài vào giữa như chốt khoá làm mặt số giật xuống, rút ra, rồi cả cụm quay trả một nấc và nan kế bên thọc vào đỉnh lần nữa",
  ...numKet(1000, {
    quay: "120S -12, 150L -12, 350S 94, 410S 90, 605L 90, 755S 42, 810S 45",
    mat: { tx: "120S -.3, 150L -.3, 260S .9, 350S 0, 605L 0, 675S -.9, 765S 0", ty: "365L 0, 425S 1.1, 445L 1.1, 560S 0, 770L 0, 830S .9, 845L .9, 940S 0" },
    chot: { 6: "340L 0, 415S 4, 545L 4, 620S 0", 7: "745L 0, 820S 4, 885L 4, 965S 0" },
  }),
};
