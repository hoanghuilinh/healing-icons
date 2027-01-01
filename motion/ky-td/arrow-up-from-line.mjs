import { spec } from "./_td.mjs";
import goc, { HINH } from "../ky/arrow-up-from-line.mjs";
import { tenManh, vachVong } from "../ky/arrow-down-to-line.mjs";
const DUR = 1150, NOI = 9;
// Thân nghiêng mà khung bao ôm sát nét thẳng đứng thì Chromium vẽ mép thành bậc thang, cắt phẳng hông đuôi. Nối thêm một đoạn ngang dài NOI ở cuối nét (không bao giờ vẽ tới), quy lại kênh d theo chiều dài mới.
const T = HINH.toi, TI = T / (T + NOI), noiD = (moc) => moc.replace(/(-?[\d.]+)(?=\s*(,|$))/g, (x) => +((1 - TI) / 1.01 + x * TI).toFixed(4));
const { tl, ...ten } = tenManh(DUR, HINH, {
  mui: "150S -4, 165L -4, 280F 4.4, 335O 5.6, 400L 5.6, 620F -1.2, 700O -2.6, 860S .6, 1020S 0", duoi: "150S -1.15, 180L -1.15, 265F -4.1, 350F 1.6, 410O 2.3, 470L 2.3, 620F -1, 690O -2.3, 860S .3, 1020S 0",
  cup: "150S -8, 165L -8, 270F 14, 340O -10, 420S -3, 600F 6, 690O -9, 860S 2, 1020S 0", nghieng: "280L 0, 410S -7, 600F 1, 720S 0",
}, HINH.dai);
export default {
  y: "Mũi tên ngồi thụp, duỗi chân đạp vạch lún sâu xuống dưới khung, vọt lên quá khung ngả người trên không, vạch rung chao, rồi mũi tên rơi về giẫm trúng vạch lần nữa, vạch lún đỡ lấy và đẩy nhẹ nó đứng yên",
  spec: spec(DUR, {
    ...ten, tl: { ...tl, d: noiD(tl.d) },
    ...vachVong(DUR, HINH.vach, { di: "175L 0, 265F -1.5, 285L -1.5, 385S .9, 480L .9, 600F 0, 620L 0, 700O -.6, 860S .1, 980S 0", vong: "175L 0, 265F -1.5, 285L -1.5, 385S 1.3, 455S -.45, 525S .6, 590S -.3, 625S 0, 700O -.8, 800S .5, 880S -.3, 970S 0", lac: "285L 0, 375S -4, 465S 3, 555S -1.5, 625S 0" }),
  }, { tron: true }),
  ve: Object.fromEntries(Object.entries(goc.ve).map(([k, v]) => [k, v.replace(/(data-part="tl"[^>]* d="[^"]+)/, "$1h3h-6")])),
};
