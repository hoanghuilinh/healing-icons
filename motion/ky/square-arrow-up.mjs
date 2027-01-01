import { spec, net, mo, khoet } from "./_dung.mjs";
import { netDen } from "./file.mjs";
import { tenKeo, veTen } from "./arrow-diagonal-in.mjs";
import { nhe } from "./download-2.mjs";
import { noi } from "./follow-obj-up.mjs";
import { lopDang } from "./import.mjs";
import { dangNe } from "./merge.mjs";
import { boGoc } from "./merge-2.mjs";
import { doc } from "../ky-td/_td.mjs";
// ===== Dùng chung cho square-arrow-up*: hộp nặng vẽ bằng một đường liền theo từng dáng (nét luôn dày 2), mũi tên là `tenKeo` =====
/** Hộp bốn góc đi riêng. goc: quãng dời [x, y] của góc trên trái, trên phải, dưới phải, dưới trái; bo: cung ăn vào mỗi cạnh ở từng góc. */
export const hop4 = (goc, bo = [2.6667, 2.6667, 2.6667, 2.6667]) => boGoc([[3.6667, 3.6667], [20.3333, 3.6667], [20.3333, 20.3333], [3.6667, 20.3333]].map(([x, y], i) => [x + goc[i][0], y + goc[i][1]]), bo, 99, true);
/** Mũi tên có thân là phần kéo dài của khung (màu 1), hai cánh màu 2 đè lên trên. */
export const veTenKhung = (T) => veTen(T, 1, (p, d, x) => (p.startsWith("canh") ? "" : net(p, d, 1, x))) + veTen(T, 2, (p, d, x) => (p.startsWith("canh") ? net(p, d, 2, x) : ""));
/** Bốn style của hộp kín có mũi tên. P: dáng của hộp (`dangNe`); net_: đường tim nét; nen: đường của nền Outline Duo và hai bản tô (mặc định như net_); lo: phần khoét thêm ở Fill; TD: mũi tên của Fill Duo. */
export const veHop = (P, T, { net_, nen = net_, nenDuo = nen, lo = "", TD = T, them = () => "" }) => ({
  outline: lopDang(P, net_, "net") + them(1) + veTen(T, 2),
  "outline-duo": mo(0.3, lopDang(P, nenDuo, "mang", 2)) + lopDang(P, net_, "net") + them(1) + veTen(T, 1),
  fill: khoet(lo + veTen(T, 1, (p, d, x) => netDen(p, d, 2, x)), lopDang(P, nen, "dac")),
  "fill-duo": mo(0.4, lopDang(P, nen, "dac", 2)) + veTen(TD, 1),
});
// ===== square-arrow-up: leo thang từng nấc =====
const T = { chop: [12, 7.6667], canh: [[8.6667, 11], [15.3333, 11]], duoi: [12, 16.3333] };
/** noc, day: nóc và đáy hộp lên bao nhiêu; nóc luôn bị mũi tên đội, cách mũi ít nhất `khe` (tính dư vài ms vì hộp đổi dáng theo khung hình); nac: nấc đổi dáng. ten: mốc mũi tên. */
export const leo = (dur, { noc, day, khe = 1, nac = 0.22 }, ten) => {
  const N = doc("tx", noc, dur), D = doc("tx", day, dur), M = doc("tx", ten.mui, dur), len = (t) => Math.max(N(t), ...[-8, 0, 6, 12].map((e) => M(t + e) - 2 + khe)), am = day.split(",").map((m) => { const [a, v] = m.trim().split(" "); return `${a} ${-v}`; }).join(", ");
  const P = dangNe(dur, "h", (t) => [len(t) - D(t)], [nac], { up: "hop", tranh: [day] }), net_ = ([d]) => { const w = -0.28 * d; return hop4([[-w, -d], [w, -d], [w, 0], [-w, 0]]); };
  return { spec: spec(dur, { ...P.bp, hop: { o: "12 12", ty: am }, ...nhe(tenKeo(dur, T, ten)) }, { tron: true }), ve: noi(veHop(P, T, { net_ }), T) };
};
export default {
  y: "Hộp nặng leo lên từng nấc: mũi tên khuỵu xuống trong hộp rồi đội nóc vọt lên, hộp bị kéo cao ra, đáy ì lại rồi mới giật lên theo, khựng ở nấc một, mũi tên đội phát nữa lên nấc hai, đáy theo lên, rồi cả hộp nặng rơi về chỗ lún một cái",
  ...leo(960, {
    noc: "140S -.8, 175L -.8, 255S 0, 275L 0, 300O .7, 400L .7, 535L 2.2, 575L 2.2, 680F 0, 740O -1, 845S .12, 905S 0",
    day: "270L 0, 335S .7, 440L .7, 515S 2.2, 575L 2.2, 680F 0",
  }, {
    mui: "140S -1.25, 175L -1.25, 285O 1.7, 375L 1.7, 470O 3.2, 570L 3.1, 680F .6, 750O -1.4, 855S .2, 910S 0", duoi: "140S -.7, 185L -.7, 315O 1, 390L 1, 505O 2.4, 570L 2.4, 680F .2, 750O -.8, 855S .1, 910S 0",
    cup: "140S -5, 185L -5, 270S 5, 340S 0, 385L 0, 455S 5, 540S 0, 685L 0, 750S -5, 865S 0",
  }),
};
