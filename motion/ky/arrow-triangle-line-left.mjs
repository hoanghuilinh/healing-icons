import { spec } from "./_dung.mjs";
import { tamGiac, veTamGiac, DUNG } from "./arrow-triangle-line-down.mjs";
import { doc } from "../ky-td/_td.mjs";
import { gonMoc } from "./arrow-trend-down.mjs";
export const HINH = { goc: [10.3333, 12], huong: [-1, 0], dai: 10.6667, toi: 18, ...DUNG };
// Nối liền góc quay của miếng đỉnh (không nhảy giữa 180 và -180 độ khi đầu đảo tâm).
export const lienGoc = (o) => { for (const k in o) if (o[k].r) { let cu; o[k].r = o[k].r.replace(/([\d.]+[A-Z]) (-?[\d.]+)/g, (_, t, v) => { cu = cu === undefined ? +v : +v + 360 * Math.round((cu - v) / 360); return `${t} ${+cu.toFixed(2)}`; }); } return o; };
/**
 * Mũi khoan: tam giác quay quanh trục thân, nhìn ngang thì bề rộng khép vào rồi mở ra. quay: số nửa vòng đã quay (số nguyên là nhìn thẳng mặt).
 * Trả ba dãy mốc phinh, bep, lac: hẹp nhất còn khoảng HEP bề rộng để lòng tam giác không tắt; bep bù cho góc bo để đỉnh không tụt.
 * lac: đầu đảo tâm DAO độ, lệch một phần tư vòng với nhịp khép mở (hẹp nhất thì mũi chếch nhiều nhất, lần lượt lên rồi xuống), nên mũi vẽ vòng chứ không phập phồng.
 */
const HEP = 0.42, DAO = 7;
export const khoan = (dur, quay, them = "") => {
  const Q = doc("tx", quay, dur), B = them ? doc("tx", them, dur) : () => 0, w = (t) => HINH.rong * (HEP + (1 - HEP) * Math.sqrt(0.02 + 0.98 * Math.cos(Math.PI * Q(t)) ** 2)), dinh = (r) => HINH.bo / Math.sin(Math.atan2(r, HINH.cao));
  return { phinh: gonMoc((t) => w(t) - HINH.rong, dur, 0.03), bep: gonMoc((t) => dinh(HINH.rong) - dinh(w(t)) + B(t), dur, 0.03), lac: gonMoc((t) => DAO * Math.sin(Math.PI * Q(t)), dur, 0.25) };
};
export const VE = {
  dau: "m3.2707 12.552 6.0213 4.0773c.4427.3 1.04-.0173 1.04-.552V7.9227c0-.5347-.5973-.852-1.04-.552l-6.0213 4.0773c-.3907.264-.3907.84 0 1.104Z",
  fill: [[2, "M21 13H10.3333c-.552 0-1-.448-1-1s.448-1 1-1H21c.552 0 1 .448 1 1s-.448 1-1 1Z"], [1, "M10.448 6.4507c-.5467-.2893-1.204-.256-1.716.092L2.7107 10.62c-.4587.3107-.732.8267-.732 1.38s.2747 1.0693.732 1.38l6.0227 4.0773c.2813.1907.608.2867.9333.2867.268 0 .536-.0653.7813-.1947.5467-.2893.8853-.8547.8853-1.472V7.9227c0-.6173-.3387-1.1827-.8853-1.472Z"]],
  duo: [[2, "M21 13H10.3333C9.7813 13 9.3333 12.552 9.3333 12 9.3333 11.448 9.7813 11 10.3333 11H21C21.552 11 22 11.448 22 12 22 12.552 21.552 13 21 13Z"], [1, "M10.448 6.4507C9.9013 6.1613 9.244 6.1947 8.732 6.5427L2.7107 10.62C2.252 10.9307 1.9787 11.4467 1.9787 12 1.9787 12.5533 2.2533 13.0693 2.7107 13.38L8.7333 17.4573C9.0147 17.648 9.3413 17.744 9.6667 17.744 9.9347 17.744 10.2027 17.6787 10.448 17.5493 10.9947 17.26 11.3333 16.6947 11.3333 16.0773V7.9226C11.3333 7.3053 10.9947 6.74 10.448 6.4507Z"]],
};
const DUR = 950;
export default {
  y: "Đầu tam giác quay quanh thân như mũi khoan, vừa quay vừa lùi lại, càng lúc càng nhanh, rồi lao phập sang trái, xoáy thêm một vòng cho ăn sâu và dừng",
  spec: spec(DUR, lienGoc(tamGiac(DUR, HINH, {
    mui: "200S -3, 225L -3, 320F 1.7, 480L 1.8, 690S -.5, 860S 0", duoi: "200S -.7, 238L -.7, 360F 2.3, 490O 2.6, 700S -.4, 865S 0",
    ...khoan(DUR, "85S .5, 165L 1.5, 242L 2.5, 320L 3.5, 490L 5.5, 600O 6"),
  })), { tron: true }),
  ve: veTamGiac([{ H: HINH, mau: [2, 1], bep: true, ...VE }]),
};
