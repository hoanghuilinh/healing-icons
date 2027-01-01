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
  return kin ? g.map(([a, c], i) => `${i ? "L" : "M"}${a}${c}`).join("") + "Z" : `M${w(P[0])}${g.map(([a, c]) => `L${a}${c}`).join("")}L${w(P[n - 1])}`;
};
// ===== merge-2: ngoặc là cái ná, cạnh đứng là dây thun =====
const T = { chop: [21.6667, 12], canh: [[18, 8.3333], [18, 15.6667]], duoi: [11, 12] };
/** day: giữa dây thun dời ngang (âm là bị kéo lùi), rut: gốc hai nhánh chạy vào. Dây căng thì hai gọng ná chỉ cúp vào rất nhẹ, kẻo chữ V dính thành khối ở 24 px. */
const na = ([day, rut]) => { const h = 6.3333 + (day < 0 ? 0.07 : 0.12) * day, x = 3.6667 + rut; return boGoc([[x, 12 - h], [11, 12 - h], [11 + day, 12], [11, 12 + h], [x, 12 + h]], [2.6667, day < 0 ? 1.1 : 3.2, 2.6667], 2.6667 + Math.max(0, day) * 2); };
export const banNa = (dur, { day, rut }, ten) => {
  const a = doc("tx", day, dur), b = doc("tx", rut, dur), P = dangNe(dur, "n", (t) => [a(t), b(t)], [0.15, 0.35]), than = (c) => lopDang(P, na, "net", c);
  const ve = (c, d) => veTen(T, c).replace(/<path.*?\/>/g, (x) => (/data-part="canh/.test(x) === d ? x : "")), hai = than(2) + ve(2, false) + ve(1, true);
  return { spec: spec(dur, { ...P.bp, ...nhe(tenKeo(dur, T, ten)) }, { tron: true }), ve: noi({ outline: hai, "outline-duo": than(1) + ve(1, false) + ve(1, true), fill: hai, "fill-duo": mo(0.4, than(2), ve(2, false)) + ve(1, true) }, T) };
};
export default {
  y: "Ngoặc là cái ná: đuôi mũi tên tì vào dây kéo lùi, dây căng thành chữ V, rồi thả phụt, hai nhánh bị cuốn vào theo, mũi tên rời hẳn khỏi dây bay ra, dây rung qua rung lại, mũi tên trôi về đậu vào dây",
  ...banNa(900, { day: "180S -4.6, 215L -4.6, 275F 1.2, 305O 2.4, 385S -1.5, 465S .9, 545S -.3, 620S 0", rut: "180S -1, 215L -1, 300F 2.6, 350O 3.4, 500L 3.4, 690G -.3, 810G 0" }, {
    mui: "180S -3.5, 215L -3.5, 290F .7, 330O 1.1, 520L 1.1, 720G -.35, 850G 0", duoi: "180S -4.6, 215L -4.6, 275F 1.2, 345O 4.7, 520L 4.7, 760G 0",
  }),
};
