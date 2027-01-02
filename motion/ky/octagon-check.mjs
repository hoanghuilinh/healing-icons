import { spec, net, khoet, mo } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { netDen } from "./file.mjs";
import { lopDang } from "./import.mjs";
import { dangNe } from "./merge.mjs";
// ===== Dùng chung cho octagon-check, octagon-info, octagon-question: biển tám cạnh =====
export const VIEN = "M14.624 3H9.3773C8.6707 3 7.992 3.2813 7.492 3.7813L3.7827 7.4907C3.2827 7.9907 3.0013 8.6693 3.0013 9.376V14.6227C3.0013 15.3293 3.2827 16.008 3.7827 16.508L7.492 20.2173C7.992 20.7173 8.6707 20.9987 9.3773 20.9987H14.624C15.3307 20.9987 16.0093 20.7173 16.5093 20.2173L20.2187 16.508C20.7187 16.008 21 15.3293 21 14.6227V9.376C21 8.6693 20.7187 7.9907 20.2187 7.4907L16.5093 3.7813C16.0093 3.2813 15.3307 3 14.624 3Z";
export const TAM = "m20.9253 6.784-3.7093-3.7093c-.6933-.6933-1.6133-1.0747-2.5933-1.0747h-5.2467c-.98 0-1.9.3813-2.5933 1.0747l-3.7093 3.7093c-.6933.6933-1.0747 1.6133-1.0747 2.5933v5.2467c0 .98.3813 1.9 1.0747 2.5933l3.7093 3.7093c.6933.6933 1.6133 1.0747 2.5933 1.0747h5.2467c.98 0 1.9-.3813 2.5933-1.0747l3.7093-3.7093c.6933-.6933 1.0747-1.6133 1.0747-2.5933v-5.2467c0-.98-.3813-1.9-1.0747-2.5933Z";
// ===== Tám cạnh đổi vai: bốn cạnh thẳng và bốn cạnh chéo thay nhau ra vào, cạnh nào cũng thẳng, nét dày 2 =====
const TICH = "M7.6667 12.3333L10.6667 15.6667L16.3333 8.3333", R = Math.SQRT1_2, n = (v) => `${+v.toFixed(1) + 0}`.replace(/^(-?)0\./, "$1.");
/** p dương: bốn cạnh thẳng ra (gần thành hình thoi), p âm: bốn cạnh chéo ra (gần thành ô vuông). H: { thang: [ra, chéo lùi], cheo: [ra, thẳng lùi] }. */
const bien = (H) => ([p]) => {
  if (!p) return VIEN;
  const u = Math.abs(p), a = 9 + (p > 0 ? H.thang[0] : -H.cheo[1]) * u, b = (9 + (p > 0 ? -H.thang[1] : H.cheo[0]) * u) / R, e = b - a; // e: nửa chiều dài cạnh thẳng
  const t = Math.min(1.105, 0.8 * e, 0.45 * (a - e) / R), D = [[e, -a, 1, 0, R, R], [a, -e, R, R, 0, 1]], V = [0, 1, 2, 3].flatMap((i) => D.map((v) => { const q = (x, y) => (i === 0 ? [x, y] : i === 1 ? [-y, x] : i === 2 ? [-x, -y] : [y, -x]); return [q(v[0], v[1]), q(v[2], v[3]), q(v[4], v[5])]; }));
  let X = 0, Y = 0; // toạ độ tương đối, làm tròn theo điểm đã vẽ nên không lệch dồn
  const toi = (c, ...q) => { const d = q.map(([x, y]) => [+(x + 12 - X).toFixed(1), +(y + 12 - Y).toFixed(1)]); X += d.at(-1)[0]; Y += d.at(-1)[1]; return c + d.flat().map((v, i) => (i && v >= 0 ? " " : "") + n(v)).join(""); };
  return V.map(([[x, y], [i, j], [k, l]], m) => toi(m ? "l" : "M", [x - i * t, y - j * t]) + toi("q", [x, y], [x + k * t, y + l * t])).join("") + "Z";
};
/** ha: mốc đổi vai (1 là há theo bốn hướng thẳng, -1 là há theo bốn góc chéo); ca: cả biển; tich: dấu tích (con của biển). */
export const gapGiay = (dur, H, { ha, ca, tich, nac = 0.125 }) => {
  const f = doc("tx", ha, dur), P = dangNe(dur, "b", (t) => [f(t)], [nac], { up: "ca", tranh: Object.values(ca) }), d = bien(H), V = (k, c) => lopDang(P, d, k, c), T = (c) => net("tich", TICH, c);
  return {
    spec: spec(dur, { ...P.bp, ca: { o: "12 12", ...ca }, tich: { o: "12 12", up: "ca", ...tich } }, { tron: true }),
    ve: { outline: V("net") + T(2), "outline-duo": mo(0.3, V("mang", 2)) + V("net") + T(1), fill: khoet(netDen("tich", TICH), V("dac")), "fill-duo": mo(0.4, V("dac", 2)) + T(1) },
  };
};
export default {
  y: "Trò gấp giấy đông tây nam bắc: bốn cạnh thẳng thụt vào cho bốn góc chéo hé ra một chút, rồi biển há ra theo bốn hướng thẳng thành gần hình thoi, chập lại há ra theo bốn góc chéo thành gần ô vuông, dấu tích lắc sang trái rồi sang phải theo từng nhịp, biển khép cạch về tám cạnh và tích chốt thẳng",
  ...gapGiay(860, { thang: [1.68, 0.15], cheo: [1.9, 0.3] }, {
    ha: "95S -.25, 120L -.25, 265G 1, 320L 1, 465G -1, 515L -1, 655S .3, 780S 0",
    ca: { r: "120L 0, 265S -4, 320L -4, 465S 5, 520L 5, 665S -1.5, 790S 0" },
    tich: { tx: "120L 0, 275G -.5, 330L -.5, 475G 0", r: "95S 4, 120L 4, 275G -14, 330L -14, 475G 13, 530L 13, 680S -4, 810S 0", s: "95S .95, 120L .95, 275S 1, 330L 1, 395S .97, 475S 1.06, 530L 1.06, 680S .98, 810S 1" },
  }),
};
