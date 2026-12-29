import { spec, net, mang, khoet, den } from "./_dung.mjs";
import { THAN, THANT, dia, ngoai } from "./circle-user-check.mjs";
// Đốm sáng ở đây chính là cái đầu của người, không phải dấu ở góc.
const DOM = "M11.59 7.16L10.075 6.654L9.57 5.139C9.406 4.649 8.595 4.649 8.431 5.139L7.926 6.654L6.411 7.16C6.166 7.241 6.001 7.471 6.001 7.729C6.001 7.987 6.166 8.217 6.411 8.298L7.926 8.804L8.431 10.319C8.513 10.564 8.743 10.729 9.001 10.729C9.259 10.729 9.488 10.564 9.571 10.319L10.076 8.804L11.591 8.298C11.836 8.217 12.001 7.987 12.001 7.729C12.001 7.471 11.835 7.242 11.59 7.16Z";
const VONG = "M9 16.25C13.0041 16.25 16.25 13.0041 16.25 9C16.25 4.99594 13.0041 1.75 9 1.75C4.99594 1.75 1.75 4.99594 1.75 9C1.75 13.0041 4.99594 16.25 9 16.25Z", VANH = "M1 9C1 4.5818 4.5817 1 9 1C13.4183 1 17 4.5818 17 9C17 13.4182 13.4183 17 9 17C4.5817 17 1 13.4182 1 9ZM9 2.5C5.4101 2.5 2.5 5.4102 2.5 9C2.5 12.5898 5.4101 15.5 9 15.5C12.5899 15.5 15.5 12.5898 15.5 9C15.5 5.4102 12.5899 2.5 9 2.5Z";
const THAN12 = "M2.9 21L4.40332 15.5488C4.93545 13.5078 6.79053 12 9 12C11.2094 12 13.0645 13.5078 13.5966 15.5489L15.1 21Z";
const DUR = 880, T = 325;
const nguoi = (c) => khoet(ngoai(7.25), net("than", THAN, c), "a") + mang("dom", DOM, c);
export default {
  y: "Đốm sáng làm đầu thu nhỏ xoay ngược sà xuống vai lấy đà, rồi bùng to xoay một phần tư vòng bay lên, dội cho vai lún xuống và vòng tròn nảy theo, tất cả bật về chỗ",
  spec: spec(DUR, {
    dom: { o: "9.001 7.7295", deu: 90, r: "160O -20, 195L -20, 430S 97, 590G 88.5, 740G 90", s: "160O .58, 200L .58, 335F 1, 430O 1.2, 485L 1.2, 645G .95, 790G 1", ty: "160O .9, 200L .9, 335F 0, 430O -.45, 485L -.45, 645G -.05, 790G 0" },
    than: { o: "9 17", ty: `${T}L 0, 435O 1.15, 485L 1.15, 660G -.12, 800G 0` },
    vong: { o: "9 9", ty: `${T + 30}L 0, 460O .55, 500L .55, 670G -.15, 800G 0` },
  }, { tron: true }),
  ve: {
    outline: nguoi(2) + net("vong", VONG),
    "outline-duo": khoet(den("than", THAN), mang("vong", VONG, 2, 'opacity=".3"')) + nguoi(1) + net("vong", VONG),
    fill: khoet(ngoai(7.9), mang("than", THANT, 2), "a") + mang("dom", DOM, 2) + mang("vong", VANH, 1, 'fill-rule="evenodd"'),
    "fill-duo": mang("vong", dia(8), 2, 'opacity=".4"') + khoet(ngoai(8), mang("than", THAN12), "a") + mang("dom", DOM),
  },
};
