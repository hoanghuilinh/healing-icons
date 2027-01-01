import { spec, mo } from "./_dung.mjs";
import { doc } from "../ky-td/_td.mjs";
import { tenKeo, veTen } from "./arrow-diagonal-in.mjs";
import { nhe } from "./download-2.mjs";
import { lopDang } from "./import.mjs";
import { dangNe } from "./merge.mjs";
import { boGoc, gopTen } from "./merge-2.mjs";
// Khung lớn xẹp thật: góc trên trái chạy vào `xep` mỗi trục (âm là căng ra). Ô nhỏ phồng thật về phía phải và dưới, chỗ khung lớn không chiếm. Nét luôn dày 2.
const khungHo = ([x], dy) => { const a = 2.3333 + x, b = 3.6667 + dy + x; return boGoc([[7.6667 + 0.15 * x, 15.6667 + dy], [a, 15.6667 + dy], [a, b], [19, b], [19, 10.3333 + 0.3 * x]], [2.6667, 2.6667, 2.6667]); };
const tamKin = ([x]) => { const a = 2.3333 + x, b = 3.6667 + x; return boGoc([[a, 16.3333], [a, b], [19, b], [19, 16.3333]], [2.6667, 2.6667, 2.6667, 2.6667], 99, true); };
const T = (x, y, l) => ({ chop: [x, y], canh: [[x - 4, y], [x, y - 4]], duoi: [x - l, y - l] });
/** xep: khung lớn; phong: ô nhỏ (1 là to thêm `no` [ngang, dọc]); day: mốc ô nhỏ bị đẩy đi { tx, ty }; ten, tenD: mốc mũi tên, riêng cho Outline Duo (hình gốc Outline Duo nằm thấp hơn nên mũi gần ô hơn). */
export const bomO = (dur, { xep, phong, no, day, ten, tenD }) => {
  const fx = doc("tx", xep, dur), fp = doc("tx", phong, dur), F = dangNe(dur, "k", (t) => [fx(t)], [0.16]), O = dangNe(dur, "o", (t) => [fp(t)], [0.08], { o: "16.6667 17.3333", up: "om", tranh: Object.values(day) });
  const o = ([p]) => { const x = 21.6667 + no[0] * p, y = 20.3333 + no[1] * p, r = 2 + 0.9 * Math.max(0, p); return boGoc([[11.6667, 14.3333], [x, 14.3333], [x, y], [11.6667, y]], [r, r, r, r], 99, true); };
  const A = T(9.6667, 11, 4), D = T(9.6667, 12.3333, 4), [bA, { a1, a2 }] = gopTen(nhe(tenKeo(dur, A, ten)), { a1: veTen(A, 1), a2: veTen(A, 2) }), [bD, { d1 }] = gopTen(nhe(tenKeo(dur, D, tenD)), { d1: veTen(D, 1) }), rieng = Object.fromEntries(Object.entries(bD).map(([k, v]) => [k + "d", v]));
  const ho = (dy) => lopDang(F, (q) => khungHo(q, dy), "net"), vien = lopDang(O, o, "net"), dacO = lopDang(O, o, "dac");
  return {
    spec: spec(dur, { ...F.bp, ...O.bp, om: { o: "16.6667 17.3333", ...day }, ...bA, ...rieng }, { tron: true }),
    ve: { outline: ho(0) + vien + a2, "outline-duo": mo(0.3, lopDang(O, o, "mang", 2)) + ho(1.3333) + vien + d1.replace(/data-part="(\w+)"/g, 'data-part="$1d"'), fill: ho(0) + dacO + a2, "fill-duo": mo(0.4, lopDang(F, tamKin, "dac", 2)) + a1 + dacO },
  };
};
export default {
  y: "Mũi tên rút lên làm cửa sổ lớn căng ra như hít hơi, rồi đâm chéo xuống húc trúng ô nhỏ, cửa sổ lớn xẹp theo sau mũi tên, hơi dồn hết sang làm ô nhỏ phồng tròn to lên đẩy mũi tên ra, rồi hơi trả về, ô nhỏ xẹp lại, cửa sổ lớn căng ra",
  ...bomO(900, {
    xep: "185S -.8, 212L -.8, 300F .9, 375O 2, 490L 2, 690G -.25, 820G 0", phong: "300L 0, 332O -.25, 440O 1, 510L 1, 700G -.1, 830G 0", no: [0.7, 2.1],
    day: { tx: "300L 0, 345O .55, 510L .35, 700G 0", ty: "300L 0, 345O .5, 510L .3, 700G 0" },
    ten: { mui: "185S -1.7, 212L -1.7, 300F 2.35, 345O 3, 375L 3, 455S 1.85, 510L 1.85, 680G -.3, 820G 0", duoi: "185S -1.4, 215L -1.4, 310F 2.2, 375O 3.1, 385L 3.1, 460S 2.5, 510L 2.5, 690G -.3, 830G 0" },
    tenD: { mui: "185S -1.7, 212L -1.7, 300F 1.3, 345O 1.95, 375L 1.95, 455S 1.65, 510L 1.65, 680G -.3, 820G 0", duoi: "185S -1.4, 215L -1.4, 310F 1.6, 375O 2.4, 385L 2.4, 510L 2.4, 690G -.3, 830G 0" },
  }),
};
