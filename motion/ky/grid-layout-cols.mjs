import { spec, mang, mo, khoet, den } from "./_dung.mjs";
import { k60 } from "./repeat-2.mjs";
import { nhan, oBo } from "./grid-empty-obj-bottom-left.mjs";
import { vachKhoet } from "./grid-layout-3.mjs";
// Hai cánh cửa soi gương: cả cánh trượt (a, b), mép trong ép vào (ma, mb) nên cánh hẹp lại mà nét vẫn dày 2.
// Bản viền và Fill bo ngoài 3, Fill Duo bo 2,3333 (đúng hình gốc) nên không dùng thẳng vanh, tam của grid-layout-2.
const A = { n: "a", khoi: [2.6667, 2.6667, 16, 21.3333], p: "ma", mep: 10.6667, phia: 1 }, B = { n: "b", khoi: [8, 2.6667, 21.3333, 21.3333], p: "mb", mep: 13.3333, phia: -1 };
const thu = ([x0, y0, x1, y1], d) => [x0 + d, y0 + d, x1 - d, y1 - d];
/** Phần bị xén ở mép trong của cánh, khi cánh thu vào d mỗi phía. */
const xen = ({ khoi, p, mep, phia }, d, bo) => vachKhoet(p, thu(khoi, d), mep + phia * (1 - d), { doc: true, bo: bo - d })[phia > 0 ? 0 : 1];
const tam = (x, c, bo = 3) => khoet(xen(x, 0, bo), mang(x.n, oBo(x.khoi, bo), c), x.n), nen = (x) => khoet(xen(x, 1, 3), mang(x.n, oBo(thu(x.khoi, 1), 2), 2), "n" + x.n);
const vanh = (x, c) => khoet(den(x.n, oBo(thu(x.khoi, 2), 1)) + xen(x, 2, 3).replace('fill="#000"', 'fill="#fff"') + xen(x, 0, 3), mang(x.n, oBo(x.khoi, 3), c), x.n);
export const VE = {
  outline: vanh(B, 2) + vanh(A), "outline-duo": mo(0.3, nen(B), nen(A)) + vanh(B) + vanh(A),
  fill: tam(B, 2) + tam(A), "fill-duo": mo(0.4, tam(B, 2, 2.3333)) + tam(A, 1, 2.3333),
};
/** di: cánh trái trượt (âm là mở ra), ep: mép trong cánh trái lùi vào (âm là cánh hẹp lại); cánh phải soi lại. root: cả thang. Mốc đếm bằng khung 60 Hz. */
export const cuaThang = (dur, di, ep, root = {}) => spec(dur, {
  root: Object.fromEntries(Object.entries({ o: "12 21.3333", ...root }).map(([k, m]) => [k, k === "o" ? m : k60(m)])),
  a: { o: "6.6667 12", tx: k60(di) }, b: { o: "17.3333 12", tx: k60(nhan(-1, di)) }, ma: { o: "12 12", up: "a", tx: k60(ep) }, mb: { o: "12 12", up: "b", tx: k60(nhan(-1, ep)) },
}, { tron: true });
export default {
  y: "Cửa thang máy: hai cánh nhích vào rồi trượt mở ép hẹp sát hai bên, chờ một nhịp cho người vào, rồi khép lại đánh cộp, nẩy hở ra và khép êm",
  spec: cuaThang(950, "4S .4, 5L .4, 16G -2.1, 24L -2.1, 32F .85, 35L .85, 41S -.9, 49S .15, 55S 0", "5L 0, 17G -2.1, 24L -2.1, 32F 0", { sy: "31L 1, 33O .96, 36L .96, 42S 1.02, 50S 1" }), ve: VE,
};
