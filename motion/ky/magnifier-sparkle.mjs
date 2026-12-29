import { spec, net, mang, khoet, den } from "./_dung.mjs";
import { CAN, CAND, NEN, MAT } from "./magnifier-check.mjs";
const DOM = "M7.75 5.25L8.25 7.25L10.25 7.75L8.25 8.25L7.75 10.25L7.25 8.25L5.25 7.75L7.25 7.25L7.75 5.25Z";
const DOMT = "M7.75 4.5C8.09415 4.5 8.39414 4.73422 8.47761 5.0681L8.86847 6.63153L10.4319 7.02239C10.7658 7.10586 11 7.40585 11 7.75C11 8.09415 10.7658 8.39414 10.4319 8.47761L8.86847 8.86847L8.47761 10.4319C8.39414 10.7658 8.09415 11 7.75 11C7.40585 11 7.10586 10.7658 7.02239 10.4319L6.63153 8.86847L5.0681 8.47761C4.73422 8.39414 4.5 8.09415 4.5 7.75C4.5 7.40585 4.73422 7.10586 5.0681 7.02239L6.63153 6.63153L7.02239 5.0681C7.10586 4.73422 7.40585 4.5 7.75 4.5Z";
const dom = (c) => net("dom", DOM, c).replace('fill="none"', c === 2 ? "" : 'fill="currentColor"').replace('style="', 'style="fill:var(--hi-c2,currentColor);');
export default {
  y: "Đốm sáng giữa kính thu nhỏ xoay ngược rồi bùng lên xoay một phần tư vòng như vừa soi thấy, mặt kính phồng lên theo ánh loé và cán vung theo chiều xoay",
  spec: spec(860, {
    // Cả kính xoay quanh tâm mặt kính: vành tròn đứng yên, chỉ cán vung.
    root: { o: "7.75 7.75", r: "285L 0, 435O 9.5, 465L 9.5, 630G -3, 770G 0" },
    kinh: { o: "11.64 11.64", s: "285L 1, 435O 1.09, 465L 1.09, 630G .985, 770G 1" },
    dom: { o: "7.75 7.75", up: "kinh", deu: 90, s: "160O .5, 190G .5, 325S 1.16, 455G 1.1, 600G .94, 730G 1", r: "160O -22, 190G -22, 390S 86, 440G 88, 600G 91, 730G 90" },
  }, { tron: true }),
  ve: {
    outline: net("can", CAN) + net("kinh", NEN) + dom(2),
    "outline-duo": mang("kinh", NEN, 2, 'opacity=".3"') + net("can", CAN) + net("kinh", NEN) + dom(1),
    fill: net("can", CAN, 2) + khoet(den("dom", DOMT), mang("kinh", MAT)),
    "fill-duo": mang("kinh", MAT, 2, 'opacity=".4"') + mang("can", CAND) + mang("dom", DOMT),
  },
};
