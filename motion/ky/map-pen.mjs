import { spec, net, mang, den, AN } from "./_dung.mjs";
import { giay, veBanDo } from "./map-check.mjs";
const BUT = "M18.3945 21.2723L22.6095 17.0573C23.1301 16.5367 23.1301 15.6924 22.6095 15.1717L21.8284 14.3907C21.3077 13.87 20.4635 13.87 19.9428 14.3907L15.7279 18.6056L14.6668 22.3335L18.3945 21.2723Z";
const BUTT = "M23.1525 14.3036L22.7053 13.8564C21.8251 12.9742 20.288 12.9749 19.4052 13.8557L15.1903 18.0705C15.0828 18.178 15.0015 18.3081 14.952 18.4513L13.7241 22.0125C13.5991 22.3745 13.6916 22.7756 13.9624 23.0457C14.1532 23.2365 14.4084 23.3386 14.6695 23.3386C14.7788 23.3386 14.8889 23.321 14.9956 23.284L18.5568 22.0561C18.7 22.0066 18.8303 21.9253 18.9376 21.8178L23.1524 17.603C23.5932 17.1622 23.836 16.5764 23.836 15.9533C23.836 15.3296 23.5933 14.7437 23.1525 14.3036Z";
export const PHAI = 10.0761, DAY = 11.5073;
const NG = [14.6667, 22.3333], n2 = (v) => +v.toFixed(2);
/** Bút viết một gợn từ trái sang phải trong góc khuyết của bản đồ; nét mực là đúng vết ngòi đi qua. [T0, T1]: lúc viết; x, rong: chỗ đặt ngòi và bề ngang; day: đường chân chữ; cao: độ cao gợn; goc: [góc lúc đặt bút, góc dựng thêm];
 * nhac: các mốc trước khi đặt bút; thu: [bắt đầu, xong] lúc mực rút hết dưới ngòi; ve: các mốc bút về chỗ. Mỗi mốc: [lúc, đường cong, tx, ty, r]. */
export const viet = ({ T0, T1, x, rong, day, cao, goc: [g0, g1], nhac, thu: [A, Z], ve }) => {
  const N = 28, vet = Array.from({ length: N + 1 }, (_, i) => { const u = i / N, e = 0.6 * u + 0.4 * u * u * (3 - 2 * u); return { t: Math.round(T0 + (T1 - T0) * u), x: x + rong * e, y: day - cao * (1 - Math.cos(2 * Math.PI * e)), r: g0 - g1 * Math.min(1, e * 1.12) }; });
  const dai = [0]; vet.slice(1).forEach((v, i) => dai.push(dai[i] + Math.hypot(v.x - vet[i].x, v.y - vet[i].y)));
  const di = (f) => vet.map((v, i) => `${v.t}${i ? "L" : "S"} ${n2(f(v, i))}`).join(", "), qua = (ds, k) => ds.map((m) => `${m[0]}${m[1]} ${m[k]}`).join(", "), ca = (k, f) => `${qua(nhac, k)}, ${di(f)}, ${qua(ve, k)}`;
  const lui = 0.6667, L = dai[N], con = n2(1 - (L - lui) / L);
  return {
    but: { o: NG.join(" "), tx: ca(2, (v) => v.x - NG[0]), ty: ca(3, (v) => v.y - NG[1]), r: ca(4, (v) => v.r) },
    muc: { o: "19 21", d: `0L 1, ${di((_, i) => 1 - Math.max(0, dai[i] - lui) / L)}, ${A}L ${con}, ${Z}G ${n2(con - 1)}`, op: `${T0 - 1}L 0, ${T0}L 1, ${Z - 1}L 1, ${Z}L 0` },
    net: "M" + vet.map((v) => `${n2(v.x)} ${n2(v.y)}`).join("L"),
  };
};
/** Bốn style; muc: đường nét mực (bản tự do viết nét khác). Khoảng hở đi theo cả nét mực. */
export const veBut = (muc) => {
  const HO = den("but", BUTT, 'stroke="#000" stroke-width="2.8" stroke-linejoin="round"') + `<path data-part="muc" fill="none" stroke="#000" stroke-width="4.6" stroke-linecap="round" stroke-linejoin="round" d="${muc}" ${AN}/>`;
  const ve = veBanDo({
    phai: PHAI, day: DAY, nep: 14.4, ho: HO,
    khuyet: "M30 11.0517H21.526C20.4807 10.8962 19.3899 11.1208 18.4779 11.7314L18.1484 11.9749L18.0716 12.0413L17.8216 12.2704L13.6068 16.4853C13.312 16.7801 13.0804 17.1508 12.9258 17.5373L12.8425 17.7848L12.4622 19.1181L8.6992 17.8004V30H30Z",
    khuyetT: "M12.2492 20.1546L13.0617 17.7984C13.2101 17.3686 13.4543 16.9782 13.7761 16.6562L17.9927 12.4399C19.2313 11.204 21.1043 10.8865 22.6667 11.4954H30V30H12.2492Z",
    khuyetD: "M12.2487 20.1552L13.0612 17.7995C13.2089 17.3704 13.4564 16.9759 13.776 16.6563L17.9909 12.4415C18.7852 11.6486 19.9017 11.1947 21.056 11.1947C21.6132 11.1947 22.1595 11.3058 22.6667 11.5039H30V30H12.2487Z",
  }, (c, s) => net("muc", muc, 1, AN) + (/fill/.test(s) ? mang("but", BUTT, c) : (c === 1 ? mang("but", BUT, 2, 'opacity=".3"') : "") + net("but", BUT, c)));
  // Góc khuyết ở đây chéo dốc nên lưỡi giấy ở nếp phải vát nhiều hơn mặc định, không thì lòi qua mép khuyết khi hai tấm lệch nhau.
  const vat = (h) => h.replaceAll("V13.4L15.", "V12.5L15.");
  // Hình gốc Fill nằm thấp hơn ba bản kia 0,6667.
  return { ...ve, "outline-duo": vat(ve["outline-duo"]), "fill-duo": vat(ve["fill-duo"]), fill: `<g data-lop="" transform="translate(0 .6667)">${vat(ve.fill)}</g>` };
};
// Fill nằm thấp hơn 0,6667 nên đường chân chữ để ở 22; đuôi bút chạm mép phải nên lúc động giữ lùi vào 0,16.
const DUR = 920, B = viet({ T0: 170, T1: 530, x: 13.7, rong: 4.6, day: 22, cao: 0.95, goc: [4, 36], nhac: [[2, "L", -0.16, -0.16, 0], [110, "O", -0.8, -1.5, 3]], thu: [525, 600], ve: [[600, "L", 3.63, -0.33, -32], [755, "G", -0.42, -0.25, 2], [870, "G", -0.16, -0.16, 0], [918, "L", -0.16, -0.16, 0], [919, "L", 0, 0, 0]] });
export default {
  y: "Bút nhấc lên rồi viết một gợn nét ở góc bản đồ, tờ giấy chạy lùi hai nấc dưới ngòi bút như trên máy chữ, viết xong bút nhấc về và tờ giấy trượt trở lại chỗ cũ",
  spec: spec(DUR, {
    ...giay(DUR, { cham: 20, keo: [-1.02, 0], tre: 8, phai: PHAI, day: DAY, cho: 1.2, nhip: [[120, "O", -0.6], [170, "L", -0.6], [270, "O", 0.2], [340, "L", 0.2], [440, "O", 1], [580, "L", 1], [735, "G", -0.12], [845, "G", 0]], rut: { phai: "0L 0, 130O 1.2, 400G 2.7, 600L 2.7, 760G 0", day: "0L 0, 90O .8, 200L .8, 300G 0" } }),
    but: B.but, muc: B.muc,
  }, { tron: true }),
  ve: veBut(B.net),
};
