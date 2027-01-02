import { spec, mo, khoet } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { doc } from "../ky-td/_td.mjs";
import { veTen } from "./arrow-diagonal-in.mjs";
import { nhe } from "./download-2.mjs";
import { noi } from "./follow-obj-up.mjs";
import { lopDang } from "./import.mjs";
import { dangNe } from "./merge.mjs";
import { giuNac, tenNe } from "./open-external.mjs";
// ===== Cửa sổ lùa: cửa sổ trước trượt ngang trên thanh ray là khung nền chữ L =====
// trai, phai: hai cạnh đứng của cửa sổ trước dời ngang (dương là sang phải), khep: hai mép hở của cạnh trái vươn lại gần nhau (4 là liền), nen: cả khung nền dời ngang, ray: chân ray dài thêm.
const s = (n) => +n.toFixed(2), TEN = (x) => ({ chop: [15.6667, 10], canh: [[12.3333, 6.6667], [12.3333, 13.3333]], duoi: [x, 10] }), T = TEN(7), TK = TEN(4), TD = TEN(9);
// Cửa sổ vẽ theo cạnh phải đứng yên rồi dời cả khối theo phai, để giữa hai khung hình cạnh phải không lố ra ngoài.
const cua = ([w, k]) => { const x = s(7 - w), g = s(9.67 - w), kin = k > 2.8; return `M${x} ${s(kin ? 10 : 6 + k)}V5.67A2.67 2.67 0 0 1 ${g} 3H18.33A2.67 2.67 0 0 1 21 5.67V14.33A2.67 2.67 0 0 1 18.33 17H${g}A2.67 2.67 0 0 1 ${x} 14.33${kin ? "Z" : `V${s(14 - k)}`}`; };
const tam = ([w]) => cua([w, 4]), chan = ([f]) => `M3 5V18.33A2.67 2.67 0 0 0 5.67 21H${s(19 + f)}`;
export const lua = (dur, { trai, phai, khep, nen, ray }, ten) => {
  const [X, Y, K, F] = [trai, phai, khep, ray].map((m) => doc("tx", m, dur)), P = dangNe(dur, "c", giuNac(dur, (t) => [Y(t) - X(t), K(t)], [0.15, 0.5]), [0.01, 0.01], { up: "cua", tranh: [phai] }), Q = dangNe(dur, "k", giuNac(dur, (t) => [Y(t) - X(t)], [0.15]), [0.01], { up: "cua", tranh: [phai] }), R = dangNe(dur, "r", giuNac(dur, (t) => [F(t)], [0.2]), [0.01], { up: "nen", tranh: [nen] });
  const K1 = tenNe(dur, T, ten, [{ P, ve: cua, dich: (t) => [Y(t), 0], moc: phai, loc: ([x]) => x > 18 }]), U = K1.duoi;
  // Bản Fill: thân tên khoét thông ra mép trái cửa sổ; đuôi vào hẳn bên trong thì vết khoét rụt khỏi mép cho cạnh trái liền lại.
  const cat = (t) => { const u = U(t), g = 1 + u - X(t); return u + 3 * Math.min(1, Math.max(0, (g - 1.5) / 1.1)); }, cank = K1.than(11.6667, cat);
  const L = (c) => lopDang(R, chan, "net", c), vien = L(1) + lopDang(P, cua, "net"), dac = (c) => lopDang(Q, tam, "dac", c);
  const fd = veTen(TD, 1).replace(/(data-part="can"[^>]*L)[\d. -]+/, `$1${s(15.6667 - (6.6667 / 8.6667) * 22.6667)} 10`);
  return {
    spec: spec(dur, { ...P.bp, ...Q.bp, ...R.bp, cua: { o: "12 12", tx: phai }, nen: { o: "12 12", tx: nen }, ...nhe({ ...K1.bp, cank }) }, { tron: true }),
    ve: { ...noi({ outline: vien + veTen(T, 2), "outline-duo": mo(0.3, lopDang(Q, tam, "mang", 2)) + vien + veTen(T, 1) }, T), fill: L(2) + khoet(noi({ k: veTen(TK, 1, (p, d, x) => netDen(p, d, 2, x)) }, TK).k.replace('"can"', '"cank"'), dac(1), "f"), "fill-duo": mo(0.4, dac(2)) + L(1) + fd },
  };
};
export default {
  y: "Cửa sổ lùa: mũi tên rút lùi kéo cửa sổ trước trượt khép sát vào khung nền, rồi lao sang húc cạnh phải, đẩy cửa sổ lùa phắt ra, chân khung nền vươn theo làm ray, cạnh trái khép kín sau đuôi mũi tên thành một cửa sổ mới trọn vẹn, khung nền giật lùi, rồi cửa sổ lùa về cụng nhẹ khung nền và hé cạnh trái cho đuôi thò ra",
  ...lua(940, {
    trai: "170S -1.3, 318L -1.3, 430O 1.7, 505L 1.7, 705G -.9, 850S 0", phai: "170S -1.3, 283.3L -1.3, 395O 1.75, 505L 1.75, 705G -.9, 850S 0", khep: "335L 0, 415O 4, 485L 4, 605G 0",
    nen: "283.3L 0, 390O -1.6, 500L -1.5, 660S 0, 740O -.5, 870S 0", ray: "290L 0, 410O 3, 505L 3, 700G 0",
  }, {
    mui: "170S -2.6, 212L -2.6, 283.3F 1.63, 400O 4.42, 470L 4.42, 705G -.8, 850S 0", duoi: "170S -1.1, 215L -1.1, 318F 1.8, 425O 4.7, 490L 4.6, 705G -.7, 855S 0", cup: "215L 0, 283.3F 6, 390O -4, 450L -4, 640G 0",
  }),
};
