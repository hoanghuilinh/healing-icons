import { spec, net, mang, den, AN } from "./_dung.mjs";
import { veGhim } from "./pin-clock.mjs";
import { chia } from "./link-2-slash.mjs";
const BUT = "M17.0612 21.6056L21.2761 17.3907C21.7968 16.87 21.7968 16.0257 21.2761 15.5051L20.4951 14.724C19.9744 14.2033 19.1301 14.2033 18.6095 14.724L14.3945 18.9389L13.3335 22.6668L17.0612 21.6056Z";
const BUTT = "M21.8076 14.6293L21.3604 14.1821C20.4801 13.3 18.9431 13.3006 18.0603 14.1815L13.8453 18.3963C13.7379 18.5037 13.6565 18.6339 13.6071 18.7771L12.3792 22.3383C12.2541 22.7003 12.3467 23.1013 12.6175 23.3715C12.8083 23.5623 13.0635 23.6644 13.3245 23.6644C13.4339 23.6644 13.544 23.6468 13.6507 23.6097L17.2119 22.3819C17.3551 22.3324 17.4853 22.2511 17.5927 22.1436L21.8075 17.9288C22.2483 17.488 22.4911 16.9021 22.4911 16.2791C22.4911 15.6553 22.2484 15.0695 21.8076 14.6293Z";
const KHUYET = "M19 11.3246C18.2404 11.4328 17.4424 11.7957 16.8151 12.3073L16.668 12.4401L12.276 16.8151C11.9616 17.1296 11.7684 17.4681 11.6484 17.7409L11.5495 17.9896L11.5091 18.1172L10.6068 21.2839L10 24H28V11.3246Z";
/** Nét ghim bên phải vẽ rời từ đỉnh tới đầu nét, để đầu nét rút lên lúc dấu tới gần. Bộ phận phai; dai: chiều dài nét. rut: dãy mốc [lúc, đường cong, rút bao nhiêu đơn vị]. */
export const TRAI = "C6.5817 2.3333 3 5.9173 3 10.3333", netPhai = (d) => net("phai", chia(d));
export const rutPhai = (moc, dai) => ({ phai: { o: "11 22.6667", up: "than", d: moc.map(([t, e, v]) => `${t}${e} ${(v / dai / 1.01).toFixed(4)}`).join(", ") } });
const n2 = (v) => +v.toFixed(2);
/** Bút viết một gợn từ trái sang phải; nét mực là đúng vết ngòi đi qua. x, rong: chỗ đặt ngòi và bề ngang; cao: độ cao gợn; goc: [góc lúc đặt bút, góc quay thêm]; dau: các mốc [lúc, đường cong, tx, ty, r] trước khi đặt bút; dat: đường cong lúc ngòi hạ xuống giấy.
 * thu: [bắt đầu, xong] lúc nét mực rút hết dưới ngòi; ve: các mốc [lúc, đường cong, tx, ty, r] bút về chỗ. Trả về hai bộ phận but, muc và đường nét mực. */
export const vietNet = ({ T0, T1, x, rong, cao, song = 1.5, goc: [g0, g1], dau, dat = "O", thu: [A, B], ve }) => {
  const N = 28, vet = Array.from({ length: N + 1 }, (_, i) => { const u = i / N, e = 0.6 * u + 0.4 * u * u * (3 - 2 * u); return { t: Math.round(T0 + (T1 - T0) * u), x: x + rong * e, y: 22.6667 - cao * (1 - Math.cos(2 * Math.PI * song * e)), r: g0 - g1 * Math.min(1, e * 1.12) }; });
  const dai = [0]; vet.slice(1).forEach((v, i) => dai.push(dai[i] + Math.hypot(v.x - vet[i].x, v.y - vet[i].y)));
  const moc = (f) => vet.map((v, i) => `${v.t}${i ? "L" : dat} ${n2(f(v, i))}`).join(", "), lui = 0.6667, L = dai[N], qua = (ds, k) => ds.map((m) => `${m[0]}${m[1]} ${m[k]}`).join(", ");
  return {
    but: { o: "13.3333 22.6667", tx: `${qua(dau, 2)}, ${moc((v) => v.x - 13.3333)}, ${qua(ve, 2)}`, ty: `${qua(dau, 3)}, ${moc((v) => v.y - 22.6667)}, ${qua(ve, 3)}`, r: `${qua(dau, 4)}, ${moc((v) => v.r)}, ${qua(ve, 4)}` },
    muc: { o: "18 21", d: `0L 1, ${moc((_, i) => 1 - Math.max(0, dai[i] - lui) / L)}, ${A}L ${n2(lui / L)}, ${B}G ${n2(lui / L - 1)}`, op: `${T0 - 1}L 0, ${T0}L 1, ${B - 1}L 1, ${B}L 0` },
    net: "M" + vet.map((v) => `${n2(v.x)} ${n2(v.y)}`).join("L"),
  };
};
/** Chỗ và cỡ nét gợn, dùng chung cho hai bản. */
export const NET_GON = { x: 14.2, rong: 3.85, cao: 0.7, goc: [2, 29] };
const DUR = 900, B = vietNet({ ...NET_GON, T0: 150, T1: 510, dau: [[90, "O", 0.5, -1.6, 1.2]], thu: [525, 608], ve: [[606, "L", 4.72, -1.4, -27], [760, "G", -0.25, 0.1, 2], [875, "G", 0, 0, 0]] });
const HO_BUT = (w) => den("but", BUTT, `stroke="#000" stroke-width="${w}" stroke-linejoin="round"`);
/** Bốn style; muc: đường nét mực. Khoảng hở đi theo cả nét mực, nên mực không dính vào ghim ở một màu. */
const veBut = (muc) => {
  const HM = `<path data-part="muc" fill="none" stroke="#000" stroke-width="4.6" stroke-linecap="round" stroke-linejoin="round" d="${muc}" ${AN}/>`;
  return veGhim({
    vien: Array(2).fill("M11 2.3333" + TRAI + "C3 15.322 7.0655 19.3799 9.6512 20.9925"),
    khuyet: den("than", KHUYET), ho: HO_BUT(3.7) + HM, hoT: HO_BUT(4) + HM, cao: 1.3333, xD: 12,
  }, (c, s) => (/fill/.test(s) ? "" : netPhai("M11 2.3333C15.4183 2.3333 19 5.9173 19 10.3333")) + net("muc", muc, 1, AN) + (/fill/.test(s) ? mang("but", BUTT, c) : (c === 1 ? mang("but", BUT, 2, 'opacity=".3"') : "") + net("but", BUT, c)));
};
export default {
  y: "Bút nhấc lên rồi ký một nét gợn cạnh chân ghim, cây ghim ngả dần ra nhường chỗ, gật gù theo từng gợn bút, bút nhấc về thì ghim đứng thẳng lại",
  spec: spec(DUR, {
    than: { o: "11 22.6667", r: "150L 0, 275O -3, 335S -2.2, 460S -4.9, 600L -4.6, 755G 1.2, 870G 0" },
    vong: { o: "11 10.3333", up: "than", tx: "150L 0, 300O -.9, 375S .1, 500S -1, 610L -.8, 775G .5, 880G 0" },
    ...rutPhai([[2, "L", 0], [90, "O", 0.8], [150, "L", 0.8], [400, "G", 1.7], [620, "L", 1.7], [740, "G", 0]], 12.56),
    but: B.but, muc: B.muc,
  }, { tron: true }),
  ve: veBut(B.net),
};
