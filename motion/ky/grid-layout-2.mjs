import { spec, mang, mo, khoet, den } from "./_dung.mjs";
import { k60 } from "./repeat-2.mjs";
import { oBo, nhan } from "./grid-empty-obj-bottom-left.mjs";
import { vachKhoet } from "./grid-layout-3.mjs";
// ===== Dùng chung cho grid-layout*: ô bo góc có cạnh chạy, vẽ bằng mặt nạ trượt nên không có nấc nào, nét luôn dày 2, góc luôn tròn đều, mượt ở mọi tần số. =====
//   const o = { n: "a", khoi: [x0, y0, x1, y1], xen: [[part, mep, phia, doc], ...] };
//   vanh(o, màu): ô viền nét 2 (Outline, Outline Duo); tam(o, màu): ô đặc (Fill, Fill Duo); nen(o, màu): ruột ô (nền Outline Duo, bọc mo(0.3, ...)).
//   n: bộ phận mang cả ô (tx, ty, r của ô đặt ở đây). khoi: MÉP NGOÀI của ô lúc dài nhất có thể: cạnh đứng yên đúng chỗ thật, cạnh chạy thì nới ra quá quãng chạy.
//   xen: từng cạnh chạy. part: bộ phận chạy theo cạnh đó, khai trong spec là { o, up: n, tx (hoặc ty) }; mep: chỗ mép ngoài của cạnh lúc nghỉ;
//     phia: 1 khi ô nằm bên trái / bên trên cạnh, -1 khi nằm bên phải / bên dưới; doc: true (mặc định) cạnh đứng chạy ngang, false cạnh ngang chạy dọc.
//   Hai ô hai bên một khe: cho hai part cùng một dãy mốc thì khe không đổi. Ô hẹp hơn 4,6667 thì hai góc ăn vào nhau, đừng dưới 4,2. Trong một style, mỗi n chỉ vẽ một lần mỗi kiểu.
//   Mặt nạ phủ từ -12 đến 36. Lỗ trong vành là lỗ thật: đặt trên nền màu nào cũng thấy nền đó.
const thu = ([x0, y0, x1, y1], d) => [x0 + d, y0 + d, x1 - d, y1 - d], BO = 2.3333;
/** Phần bị cắt ở một cạnh; lui: cạnh lùi vào trong ô bao nhiêu. */
const xen = (khoi, [part, mep, phia, doc = true], bo, lui = 0) => vachKhoet(part, khoi, mep + phia * (1 - lui), { doc, bo })[phia > 0 ? 0 : 1];
export const tam = ({ n, khoi, xen: X }, c) => khoet(X.map((x) => xen(khoi, x, BO)).join(""), mang(n, oBo(khoi, BO), c), n);
export const nen = ({ n, khoi, xen: X }, c = 2) => khoet(X.map((x) => xen(thu(khoi, 1), x, BO - 1, 1)).join(""), mang(n, oBo(thu(khoi, 1), BO - 1), c), "n" + n);
// Lỗ đen đứng theo ô, phần trắng chạy lấp lỗ tới mép trong của cạnh, phần đen chạy xén ở mép ngoài.
export const vanh = ({ n, khoi, xen: X }, c) => {
  const lo = thu(khoi, 2);
  return khoet(den(n, oBo(lo, BO - 2)) + X.map((x) => xen(lo, x, BO - 2, 2).replace('fill="#000"', 'fill="#fff"')).join("") + X.map((x) => xen(khoi, x, BO)).join(""), mang(n, oBo(khoi, BO), c), n);
};
// ===== grid-layout-2. Hàng trên: a rộng, b hẹp; hàng dưới: c hẹp, d rộng. Khe là cánh cửa, hai ô hai bên khe chung một dãy mốc. =====
const A = 2.6667, B = 21.3333, TAM = { a: "8 6.6667", b: "18 6.6667", c: "6 17.3333", d: "16 17.3333" };
/** Bốn ô theo mép của từng cạnh chạy; day là mép dưới hàng trên. */
const bon = (a, b, c, d, day) => Object.fromEntries(Object.entries({ a, b, c, d }).map(([n, mep]) => [n, { n, khoi: "ab".includes(n) ? [A, A, B, day] : [A, 24 - day, B, B], xen: [["m" + n, mep, "ac".includes(n) ? 1 : -1]] }]));
const N = bon(12.6667, 14.6667, 9.3333, 11.3333, 10.6667), D = bon(13.3333, 14.6667, 9.3333, 10.6667, 11.3333), F = bon(12.6667, 15.3333, 8.6667, 11.3333, 10.6667);
export const VE = {
  outline: vanh(N.b, 2) + vanh(N.c, 2) + vanh(N.a) + vanh(N.d), "outline-duo": mo(0.3, nen(D.a), nen(D.d)) + vanh(D.a) + vanh(D.b) + vanh(D.c) + vanh(D.d),
  fill: tam(F.b, 2) + tam(F.c, 2) + tam(F.a) + tam(F.d), "fill-duo": mo(0.4, tam(N.b, 2), tam(N.c, 2)) + tam(N.a) + tam(N.d),
};
/** tren, duoi: khe hàng trên, hàng dưới chạy bao nhiêu (dương là sang phải); them: kênh riêng của từng ô. Mốc viết bằng số khung 60 Hz. */
export const cuaLua = (dur, tren, duoi, them) => spec(dur, Object.fromEntries([..."abcd"].flatMap((n) => [
  [n, { o: TAM[n], ...Object.fromEntries(Object.entries(them[n]).map(([k, v]) => [k, k60(v)])) }], ["m" + n, { o: "12 12", up: n, tx: k60("ab".includes(n) ? tren : duoi) }],
])), { tron: true });
/** Cả dãy mốc muộn hơn k khung hình, đổi chiều: hàng dưới bắt chước hàng trên. */
export const soi = (s, k = 2) => nhan(-1, s.replace(/([\d.]+)(?=[OGFPSL] )/g, (n) => +n + k));
const xo = { tx: "16L 0, 20O -1.7, 23L -1.7, 33S .5, 43S 0" }, xoDuoi = { tx: "18L 0, 22O 1.7, 25L 1.7, 35S -.5, 45S 0" }, tren = "6S 1, 7L 1, 17S -4.6, 22L -4.6, 34S .7, 43S 0";
export default {
  y: "Hai cửa lùa: khe hàng trên vụt sang trái, khe hàng dưới vụt sang phải, lướt qua nhau ở giữa, ô cuối bị ép dẹp đập vào vách làm cả hàng xô theo, rồi hai cửa lùa trả về chỗ",
  spec: cuaLua(900, tren, soi(tren), { a: xo, b: xo, c: xoDuoi, d: xoDuoi }), ve: VE,
};
