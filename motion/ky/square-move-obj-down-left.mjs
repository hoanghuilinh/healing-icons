import { spec, net, mang, mo, khoet } from "./_dung.mjs";
import { veTen } from "./arrow-diagonal-in.mjs";
import { nhe } from "./download-2.mjs";
import { netDen } from "./file.mjs";
import { lopDang } from "./import.mjs";
import { dangNe } from "./merge.mjs";
import { giuNac, tenNe } from "./open-external.mjs";
import { doc } from "../ky-td/_td.mjs";
// ===== Dùng chung cho square-move-obj-*: khung liền đứng yên trong khối, mũi tên ba cỡ =====
const s = (n) => `${+n.toFixed(2) + 0}`.replace(/^(-?)0\./, "$1.");
export const KHUNG = "M6.3333 3.6667H17.6667A2.6667 2.6667 0 0 1 20.3333 6.3333V17.6667A2.6667 2.6667 0 0 1 17.6667 20.3333H6.3333A2.6667 2.6667 0 0 1 3.6667 17.6667V6.3333A2.6667 2.6667 0 0 1 6.3333 3.6667Z";
export const KHUNG1 = "M6.3333 2.6667H17.6667A3.6667 3.6667 0 0 1 21.3333 6.3333V17.6667A3.6667 3.6667 0 0 1 17.6667 21.3333H6.3333A3.6667 3.6667 0 0 1 2.6667 17.6667V6.3333A3.6667 3.6667 0 0 1 6.3333 2.6667Z";
const dich = (x, y, k) => `<g data-lop="" transform="translate(${x} ${y})">${k}</g>`;
/** Mũi tên ba cỡ theo hướng mui [±1, 1] tính từ T của Outline: Fill lệch ra 1,3333 (màu đen để khoét), Fill Duo lệch ra 0,6667 với cánh 4, thân ngắn hơn một chút nhưng chạy chung mốc. */
export const tenO = (T, [a, b]) => {
  const T4 = { ...T, canh: T.canh.map(([x, y]) => [T.chop[0] + Math.sign(x - T.chop[0]) * 4, T.chop[1] + Math.sign(y - T.chop[1]) * 4].map((v) => +v.toFixed(4))), duoi: [T.chop[0] - a * 3.6667, T.chop[1] - b * 3.6667].map((v) => +v.toFixed(4)) };
  return { fill: dich(a * 1.3333, b * 1.3333, veTen(T, 1, (p, d, x) => netDen(p, d, 2, x))), duo: dich(a * 0.6667, b * 0.6667, veTen(T4, 1).replace(/(data-part="can"[^>]*L)[\d. -]+/, (m, d) => `${d}${s(T.chop[0] - a * 12.741)} ${s(T.chop[1] - b * 12.741)}`)) };
};
// ===== square-move-obj-down-left: cục thạch trượt ray =====
const T = { chop: [7.6667, 16.3333], canh: [[7.6667, 12], [12, 16.3333]], duoi: [11.6667, 12.3333] };
/** Ô vuông: x1, y2 góc dưới trái; x2, y1 góc trên phải; r, r2 (góc trên phải), r3 (hai góc còn lại). */
const o = (x1, y1, x2, y2, r, r2, r3) => `M${s(x1 + r3)} ${s(y1)}H${s(x2 - r2)}A${s(r2)} ${s(r2)} 0 0 1 ${s(x2)} ${s(y1 + r2)}V${s(y2 - r3)}A${s(r3)} ${s(r3)} 0 0 1 ${s(x2 - r3)} ${s(y2)}H${s(x1 + r)}A${s(r)} ${s(r)} 0 0 1 ${s(x1)} ${s(y2 - r)}V${s(y1 + r3)}A${s(r3)} ${s(r3)} 0 0 1 ${s(x1 + r3)} ${s(y1)}Z`;
const mem = (b, a0, a1) => a0 + (a1 - a0) * Math.min(1, b / 1.1), R = 1.3333;
/** q = [a, b]: góc dưới trái đi ra a, góc trên phải rời góc phòng b (mỗi trục). */
const vien = ([a, b]) => o(13.6667 - a, 3.6667 + b, 20.3333 - b, 10.3333 + a, R, mem(b, 2.6667, R), R);
const vienO = (q) => (q[0] || q[1] ? vien(q) : "M20.3333 9A1.3333 1.3333 0 0 1 19 10.3333H15A1.3333 1.3333 0 0 1 13.6667 9V5A1.3333 1.3333 0 0 1 15 3.6667");
const loO = ([a, b]) => o(12 - a, 5.3333 + b, 18.6667 - b, 12 + a, R, R, R);
const dacO = ([a, b]) => o(12 - a, 2.6667 + b, 21.3333 - b, 12 + a, 2.3333, mem(b, 3.6667, 2.3333), mem(b, 0.02, 2.3333));
/** Khe giữa viền ô và viền khung: mảnh hơn 0,7 thì ở cỡ nhỏ thành góc đen, nên nhảy thẳng từ còn chồng nhau sang hở hẳn. */
const neKhe = (b) => (b > 1.65 && b < 2.75 ? (b < 2.2 ? 1.65 : 2.75) : Math.max(0, b));
/** truoc, sau: mốc góc dưới trái và góc trên phải của ô; ten: mốc mũi tên (mui, duoi, cup), đuôi luôn cách ô ít nhất `khe`; h: cả khối. */
export const truotRay = (dur, { truoc, sau, ten, h, khe = 0.75, nac = [0.47, 0.43] }) => {
  const [A, B] = [truoc, sau].map((m) => doc("tx", m, dur)), g = giuNac(dur, (t) => [A(t), Math.max(0, B(t))], nac), F = dangNe(dur, "o", (t) => { const [a, b] = g(t); return [a, neKhe(b)]; }, [0.05, 0.05], { tranh: Object.values(h) }), M = tenO(T, [-1, 1]);
  return {
    spec: spec(dur, { root: { o: "12 12", ...h }, ...F.bp, ...nhe(tenNe(dur, T, ten, [{ P: F, ve: (q) => vien(q), dau: "duoi" }], khe).bp) }, { tron: true }),
    ve: {
      outline: net("khung", KHUNG) + lopDang(F, vienO, "net") + veTen(T, 2), "outline-duo": mo(0.3, khoet(lopDang(F, vien, "mang", "#000"), mang("khung", KHUNG, 2))) + net("khung", KHUNG) + lopDang(F, vienO, "net") + veTen(T, 1),
      fill: khoet(lopDang(F, loO, "mang", "#000") + M.fill, mang("khung", KHUNG1)), "fill-duo": mo(0.4, mang("khung", KHUNG1, 2)) + lopDang(F, dacO, "mang") + M.duo,
    },
  };
};
export default {
  y: "Cục thạch trên ray chéo: ô nép chặt vào góc phòng, mũi tên phóng trước tới góc dưới trái, mép trước của ô bị giằng dài theo, mép sau dính góc rồi mới tuột, cả ô trượt ào xuống dồn vào đuôi mũi tên làm căn phòng chúi theo, rồi ô co về dập lại đúng góc cũ",
  ...truotRay(900, {
    truoc: "145S -.75, 190L -.75, 345O 1.95, 440L 1.95, 625S -.5, 750S 0", sau: "255L 0, 395O 3.2, 430L 3.2, 585S 0",
    ten: { mui: "145S -.9, 170L -.9, 275O 1.3, 440L 1.3, 640S -.35, 790S 0", duoi: "145S -.5, 180L -.5, 330O 2.1, 430L 2.1, 640S -.35, 790S 0" },
    h: { tx: "300L 0, 410O -1.7, 460L -1.7, 580S -.2, 670S .55, 800S 0", ty: "300L 0, 410O 1.7, 460L 1.7, 580S .2, 670S -.5, 800S 0", r: "300L 0, 410O -4, 460L -4, 580S 0, 670S 1.5, 800S 0" },
  }),
};
