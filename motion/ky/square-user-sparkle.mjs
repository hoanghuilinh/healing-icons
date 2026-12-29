import { spec, net, mang, khoet, den } from "./_dung.mjs";
import { o, ngoaiO } from "./square-user-plus.mjs";
// Đốm sáng chính là cái đầu của người trong khung, nên vai ("than") phản ứng theo nó.
const DOM = "M11.59 7.16L10.075 6.654L9.57 5.139C9.406 4.649 8.595 4.649 8.431 5.139L7.926 6.654L6.411 7.16C6.166 7.241 6.001 7.471 6.001 7.729C6.001 7.987 6.166 8.217 6.411 8.298L7.926 8.804L8.431 10.319C8.513 10.564 8.743 10.729 9.001 10.729C9.259 10.729 9.488 10.564 9.571 10.319L10.076 8.804L11.591 8.298C11.836 8.217 12.001 7.987 12.001 7.729C12.001 7.471 11.835 7.241 11.59 7.16Z";
const THAN = "M3.65 21L5.126 15.25C5.57 13.525 7.136 12.25 9 12.25C10.864 12.25 12.43 13.525 12.874 15.25L14.35 21";
const THANT = "M2.91 21L4.4 15.063C4.94 12.965 6.832 11.5 9 11.5C11.168 11.5 13.06 12.965 13.6 15.063L15.09 21Z", THAND = "M2.96 21L4.4004 15.5604C4.9285 13.5135 6.7864 12 9 12C11.2136 12 13.0715 13.5134 13.5996 15.5603L15.04 21Z";
const nguoi = (c) => khoet(ngoaiO(6.25), net("than", THAN, c), "a"), DUR = 880, T = 330;
export default {
  y: "Đốm sáng làm đầu người thu nhỏ xoay ngược lấy đà, bùng to xoay một phần tư vòng, hai vai bị ép hụp xuống, khung vuông nảy lên rồi tất cả lắng về",
  spec: spec(DUR, {
    dom: { o: "9 7.729", up: "o", deu: 90, r: "165O -20, 195L -20, 430S 97, 590G 88.5, 740G 90", s: `165O .5, 195L .5, ${T}F 1, 425O 1.2, 470L 1.2, 635G .94, 780G 1`, ty: `165O .5, 195L .5, ${T}F 0, 425O .05, 470L .05, 640G 0` },
    than: { o: "9 15", up: "o", ty: `${T}L 0, 445O .95, 485L .95, 665G -.2, 800G 0` },
    o: { o: "9 9", ty: `${T}L 0, 440O -1.3, 480L -1.3, 650F .25, 790O 0` },
  }, { tron: true }),
  ve: {
    outline: nguoi(2) + net("o", o(6.25)) + mang("dom", DOM, 2),
    "outline-duo": khoet(den("than", THAN), mang("o", o(6.25), 2, 'opacity=".3"'), "n") + nguoi(1) + net("o", o(6.25)) + mang("dom", DOM),
    fill: khoet(ngoaiO(6.9), mang("than", THANT, 2), "a") + net("o", o(6.25)) + mang("dom", DOM, 2),
    "fill-duo": mang("o", o(7), 2, 'opacity=".4"') + khoet(ngoaiO(7), mang("than", THAND), "a") + mang("dom", DOM),
  },
};
