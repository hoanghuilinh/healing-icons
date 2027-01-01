import { spec, mo } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { tenKeo, veTen } from "./arrow-diagonal-in.mjs";
import { nhe } from "./download-2.mjs";
import { lopDang } from "./import.mjs";
import { dangNe } from "./merge.mjs";
import { noi } from "./follow-obj-up.mjs";
const s = (n) => +n.toFixed(2);
/** Dùng chung (merge-2, merge-3, minimize-window): đường gấp khúc bo góc bằng cung tròn, một nét liền. P: các đỉnh [x, y]; dai: ở từng đỉnh giữa, cung ăn vào mỗi cạnh bao nhiêu đơn vị (góc vuông thì đúng bằng bán kính); r: bán kính lớn nhất; kin: khép kín (mọi đỉnh đều bo, dai có đủ số đỉnh). */
export const boGoc = (P, dai, r = 99, kin = false) => {
  const n = P.length, w = ([x, y]) => `${s(x)} ${s(y)}`, g = [];
  for (let i = kin ? 0 : 1; i < (kin ? n : n - 1); i++) {
    const a = P[(i + n - 1) % n], b = P[i], c = P[(i + 1) % n], u = [b[0] - a[0], b[1] - a[1]], v = [c[0] - b[0], c[1] - b[1]], lu = Math.hypot(...u), lv = Math.hypot(...v), q = Math.atan2(u[0] * v[1] - u[1] * v[0], u[0] * v[0] + u[1] * v[1]), k = Math.tan(Math.abs(q) / 2);
    if (k < 0.02) continue;
    const t = Math.min(dai[kin ? i : i - 1], r * k), R = s(t / k);
    g.push([w([b[0] - (u[0] / lu) * t, b[1] - (u[1] / lu) * t]), `A${R} ${R} 0 0 ${q > 0 ? 1 : 0} ${w([b[0] + (v[0] / lv) * t, b[1] + (v[1] / lv) * t])}`]);
  }
  // Cạnh ngang, dọc ghi bằng H, V cho nhẹ.
  const noi_ = (tu, den) => { const [a, b] = tu.split(" "), [c, d] = den.split(" "); return a === c && b === d ? "" : b === d ? `H${c}` : a === c ? `V${d}` : `L${den}`; }, cuoi = (c) => c.split(" ").slice(-2).join(" ");
  let o = kin ? cuoi(g.at(-1)[1]) : w(P[0]), d = `M${o}`;
  for (const [a, c] of g) { d += noi_(o, a) + c; o = cuoi(c); }
  return d + (kin ? "Z" : noi_(o, w(P[n - 1])));
};
/** Mũi tên không có `cup`: hai cánh và chóp đi y như nhau nên chung một bộ phận `chop`. bp: bộ phận của tenKeo, ve: bốn style. Trả về [bp, ve]. */
export const gopTen = ({ canhA, canhB, ...bp }, ve) => JSON.stringify(canhA) !== JSON.stringify(bp.chop) || JSON.stringify(canhB) !== JSON.stringify(bp.chop) ? [{ canhA, canhB, ...bp }, ve] : [bp, Object.fromEntries(Object.entries(ve).map(([k, s]) => [k, s.replace(/data-part="canh[AB]"/g, 'data-part="chop"')]))];
// ===== merge-2: ngoặc là cái ná, cạnh đứng là dây thun =====
const T = { chop: [21.6667, 12], canh: [[18, 8.3333], [18, 15.6667]], duoi: [11, 12] };
/** day: giữa dây thun dời ngang (âm là bị kéo lùi), rut: gốc hai nhánh chạy vào, vừa chạy vừa chụm lại. Dây căng thì hai gọng ná chỉ cúp vào rất nhẹ, kẻo chữ V dính thành khối ở 24 px. */
const na = ([day, rut]) => { const h = 6.3333 + (day < 0 ? 0.07 : 0.12) * day - 0.45 * Math.max(0, rut), x = 3.6667 + rut; return boGoc([[x, 12 - h], [11, 12 - h], [11 + day, 12], [11, 12 + h], [x, 12 + h]], [2.6667, day < 0 ? 1.8 : 3.2, 2.6667], 2.6667 + Math.max(0, day) * 2); };
/** Dây thun đi dính theo đuôi tên tới lúc `roi` rồi mới rung theo `rung`. */
export const banNa = (dur, { rut, roi, rung }, ten) => {
  const d = doc("tx", ten.duoi, dur), day = [...Array.from({ length: Math.ceil(roi / 16) }, (_, i) => (i * roi) / Math.ceil(roi / 16)), roi].map((t) => `${t.toFixed(1)}L ${d(t).toFixed(3)}`).join(", ") + `, ${rung}`;
  const a = doc("tx", day, dur), b = doc("tx", rut, dur), P = dangNe(dur, "n", (t) => [a(t), b(t)], [0.15, 0.35]), than = (c) => lopDang(P, na, "net", c);
  const ve = (c, d) => veTen(T, c).replace(/<path.*?\/>/g, (x) => (/data-part="canh/.test(x) === d ? x : "")), hai = than(2) + ve(2, false) + ve(1, true);
  const [bp, hinh] = gopTen(nhe(tenKeo(dur, T, ten)), noi({ outline: hai, "outline-duo": than(1) + ve(1, false) + ve(1, true), fill: hai, "fill-duo": mo(0.4, than(2), ve(2, false)) + ve(1, true) }, T));
  return { spec: spec(dur, { ...P.bp, ...bp }, { tron: true }), ve: hinh };
};
export default {
  y: "Ngoặc là cái ná: đuôi mũi tên tì vào dây kéo lùi, dây trũng thành chữ V, rồi thả phụt, hai nhánh bị cuốn vào theo và chụm lại sau lưng mũi tên, mũi tên nhích khỏi dây một chút, dây rung qua rung lại, rồi mũi tên lùi về nối liền vào ngoặc",
  ...banNa(900, { rut: "180S -1, 215L -1, 345G 3.2, 430L 3.2, 620G -.3, 760G 0", roi: 283, rung: "312O 1.9, 385S -.9, 460S .6, 540S 0" }, {
    mui: "180S -3, 215L -3, 325G 1.1, 440L 1.1, 650G -.35, 790G 0", duoi: "180S -3.9, 215L -3.9, 340G 3, 430L 3, 620G 0",
  }),
};
