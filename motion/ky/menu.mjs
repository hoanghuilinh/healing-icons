import { spec, mo } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { lopDang } from "./import.mjs";
import { dangNe } from "./merge.mjs";
import { nacMin } from "./v-shaped-arrow-down.mjs";
// ===== Dùng chung cho menu, menu-2, menu-3, menu-4: cả icon chỉ có các vạch =====
export const so = (n) => `${+n.toFixed(2) + 0}`.replace(/^(-?)0\./, "$1.");
/** Các vạch ở 4 style. vach: mảng hàm (màu) => hình; phu: số thứ tự các vạch mang màu 2 ở Outline và Fill; nhat: số thứ tự các vạch mờ ở Fill Duo. */
export const veVach = (vach, phu, nhat) => {
  const hai = vach.map((v, i) => v(phu.includes(i) ? 2 : 1)).join("");
  return { outline: hai, "outline-duo": vach.map((v) => v(1)).join(""), fill: hai, "fill-duo": mo(0.4, ...nhat.map((i) => vach[i](2))) + vach.map((v, i) => (nhat.includes(i) ? "" : v(1))).join("") };
};
/** Vạch cong từ x0 tới x1 ở độ cao y, chỗ võng nhất lệch `a` (dương là xuống); nhon 1 là bị móc gập ở `moc`, 0 là võng đều. */
export const vachCong = (x0, x1, y, a, nhon = 0, moc = 12) => {
  if (!a) return `M${so(x0)} ${so(y)}H${so(x1)}`;
  const l = x1 - x0, p = (k) => so((x0 + l * k) * (1 - nhon) + moc * nhon), b = so(y + a / 0.75);
  return `M${so(x0)} ${so(y)}C${p(0.28)} ${b} ${p(0.72)} ${b} ${so(x1)} ${so(y)}`;
};
// ===== Ba dây đàn bị vuốt từ trên xuống =====
const Y = [5, 12, 19];
/** day: ba dây, mỗi dây { a: mốc độ võng, tha: ms miếng gảy tuột khỏi dây }; root: cả đàn; moc: chỗ miếng gảy móc vào, nhon: móc gập bao nhiêu. */
export const dayDan = (dur, day, root, moc = 15.5, nhon = 1) => {
  const P = day.map(({ a, tha }, i) => { const f = doc("tx", a, dur); return dangNe(dur, "abc"[i], nacMin(dur, [f, (t) => (t <= tha + 12 && f(t) ? 1 : 0)], [0.35, 0.5], [0.18, 0.5]), [0.15, 1], root ? { up: "dan", tranh: Object.values(root).filter((m) => m.includes(",")) } : {}); });
  const bp = Object.assign({}, ...P.map((p) => p.bp));
  return { spec: spec(dur, { ...bp, ...(root ? { dan: { o: "12 12", ...root } } : {}) }, { tron: true }), ve: veVach(P.map((p, i) => (c) => lopDang(p, ([a, n]) => vachCong(3, 21, Y[i], a, n * nhon, moc), "net", c)), [1], [1]) };
};
/** Một dây: bắt đầu bị móc ở t0, kéo lệch `k`, tuột ra thì rung `bat` nhỏ dần theo `tat`, nửa nhịp `nua` ms. */
export const gay = (t0, k, bat, { keo = 90, giu = 14, nua = 58, tat = 0.58, lan = 5 } = {}) => {
  const tha = t0 + keo + giu, m = [`${t0}L 0`, `${t0 + keo}S ${k}`, `${tha}L ${k}`];
  for (let i = 0; i < lan; i++) m.push(`${tha + nua * (i + 1)}S ${so((i % 2 ? 1 : -1) * bat * tat ** i).replace(/^(-?)\./, "$10.")}`);
  return { a: `${m.join(", ")}, ${tha + nua * (lan + 1)}S 0`, tha };
};
export default {
  y: "Ba dây đàn: một ngón tay vuốt từ trên xuống, móc từng dây trĩu nhọn xuống rồi tuột ra, dây trên bật ngược lên rung trước, dây giữa rồi dây dưới nối theo, tiếng rung tắt dần rồi cả ba căng thẳng lại",
  ...dayDan(840, [gay(16, 2.7, 2.5), gay(112, 2.7, 2.5), gay(208, 2.7, 2.5)]),
};
