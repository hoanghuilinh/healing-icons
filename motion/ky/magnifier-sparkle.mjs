import { spec, net, mang, khoet, den } from "./_dung.mjs";
import { CAN, CAND, NEN, MAT } from "./magnifier-check.mjs";
const DOM = "M10.3333 7L11 9.6667L13.6667 10.3333L11 11L10.3333 13.6667L9.6667 11L7 10.3333L9.6667 9.6667L10.3333 7Z";
const DOMT = "M10.3333 6C10.7922 6 11.1922 6.3123 11.3035 6.7575L11.8246 8.842L13.9092 9.3632C14.3544 9.4745 14.6667 9.8745 14.6667 10.3333C14.6667 10.7922 14.3544 11.1922 13.9092 11.3035L11.8246 11.8246L11.3035 13.9092C11.1922 14.3544 10.7922 14.6667 10.3333 14.6667C9.8745 14.6667 9.4745 14.3544 9.3632 13.9092L8.842 11.8246L6.7575 11.3035C6.3123 11.1922 6 10.7922 6 10.3333C6 9.8745 6.3123 9.4745 6.7575 9.3632L8.842 8.842L9.3632 6.7575C9.4745 6.3123 9.8745 6 10.3333 6Z";
const dom = (c) => net("dom", DOM, c).replace('fill="none"', c === 2 ? "" : 'fill="currentColor"').replace('style="', 'style="fill:var(--hi-c2,currentColor);');
export default {
  y: "Đốm sáng giữa kính thu nhỏ xoay ngược rồi bùng lên xoay một phần tư vòng như vừa soi thấy, mặt kính phồng lên theo ánh loé và cán vung theo chiều xoay",
  spec: spec(860, {
    // Cả kính xoay quanh tâm mặt kính: vành tròn đứng yên, chỉ cán vung.
    root: { o: "10.3333 10.3333", r: "285L 0, 435O 9.5, 465L 9.5, 630G -3, 770G 0" },
    kinh: { o: "15.52 15.52", s: "285L 1, 435O 1.09, 465L 1.09, 630G .985, 770G 1" },
    dom: { o: "10.3333 10.3333", up: "kinh", deu: 90, s: "160O .5, 190G .5, 325S 1.16, 455G 1.1, 600G .94, 730G 1", r: "160O -22, 190G -22, 390S 86, 440G 88, 600G 91, 730G 90" },
  }, { tron: true }),
  ve: {
    outline: net("can", CAN) + net("kinh", NEN) + dom(2),
    "outline-duo": mang("kinh", NEN, 2, 'opacity=".3"') + net("can", CAN) + net("kinh", NEN) + dom(1),
    fill: net("can", CAN, 2) + khoet(den("dom", DOMT), mang("kinh", MAT)),
    "fill-duo": mang("kinh", MAT, 2, 'opacity=".4"') + mang("can", CAND) + mang("dom", DOMT),
  },
};
