import { spec, mang, mo } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { k60 } from "./repeat-2.mjs";
import { chamHang } from "./divider-x.mjs";
import { ghiGon } from "./space-x.mjs";
const F = 50 / 3, RAD = Math.PI / 180, Y = [7.8333, 12, 16.1667], H0 = 14.6667;
/** Lò xo đệm: van { ty, r } tấm ván trên, san { ty, r } tấm dưới, oan: lò xo oằn sang đâu khi bị nén (1 là chấm giữa bật sang phải, -1 sang trái). Ba chấm tự dồn, oằn zíc zắc rồi duỗi theo khoảng giữa hai tấm. Mốc đếm bằng khung 60 Hz. */
export const loXoDem = (dur, { van, san = { ty: "1L 0" }, oan, sau = 1.5 }) => {
  const k = (o) => Object.fromEntries(Object.entries(o).map(([n, m]) => [n, k60(m)])), V = doc("ty", k60(van.ty), dur), S = doc("ty", k60(san.ty), dur), Q = doc("tx", k60(oan), dur), R = van.r ? doc("r", k60(van.r), dur) : () => 0;
  const h = (t) => H0 + S(t) - V(t), e = (t) => Math.min(h(t), h(Math.max(0, t - sau * F))), nen = (t) => Math.max(0, Math.min(1, (H0 - e(t) - 0.3) / 7));
  const x = (i) => (t) => Q(t) * nen(t) ** 0.8 * (i === 1 ? 2 : -1.7);
  const y = (i) => (t) => { const q = nen(t), f = [0.2159 + 0.037 * q, 0.5, 0.7841 - 0.037 * q][i], moi = Math.tan(R(t) * RAD) * x(i)(t) * [0.9, 0.4, 0][i]; return 19.3333 + S(t) - e(t) * (1 - f) + moi * (q > 0 ? 1 : 0) - Y[i]; };
  return spec(dur, { a: { o: "12 3.6667", ...k(van) }, b: { o: "12 20.3333", ...k(san) }, ...Object.fromEntries([0, 1, 2].map((i) => [`c${i + 1}`, { o: `12 ${Y[i]}`, tx: ghiGon(x(i), dur), ty: ghiGon(y(i), dur) }])) });
};
// Ván là mảng kèm điểm phụ diện tích 0 để khung bao rộng hơn, ván nghiêng không răng cưa.
const van = (y) => `M3.6667 ${+(y - 1).toFixed(4)}H20.3333a1 1 0 0 1 0 2H3.6667a1 1 0 0 1 0-2ZM0 ${+(y - 4).toFixed(4)}h0ZM24 ${+(y + 4).toFixed(4)}h0Z`;
const hai = (c) => mang("a", van(3.6667), c) + mang("b", van(20.3333), c), cham = (c) => Y.map((y, i) => chamHang(`c${i + 1}`, 12, y, c)).join("");
export const veLoXo = { outline: cham(1) + hai(2), "outline-duo": cham(1) + hai(1), fill: cham(1) + hai(2), "fill-duo": mo(0.4, cham(2)) + hai(1) };
export default {
  y: "Lò xo đệm: tấm ván trên nhấc lên rồi nện xuống, cột ba chấm bị nén oằn thành zíc zắc như lò xo, rồi duỗi phắt thẳng đội tấm ván bật nghiêng lên, ván rơi về nằm ngang trên ba chấm",
  spec: loXoDem(900, { van: { ty: "6S -1.1, 7L -1.1, 18S 7.3, 20L 7.3, 29S -1.4, 31L -1.4, 40S .9, 49S 0", r: "19L 0, 29S -5, 31L -5, 40S 1.5, 49S 0" }, san: { ty: "13L 0, 18S .8, 20L .8, 27S -.3, 36S 0" }, oan: "1L 1" }),
  ve: veLoXo,
};
