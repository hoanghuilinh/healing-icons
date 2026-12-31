import { spec } from "./_td.mjs";
import goc, { chuyenBi } from "../ky/connected-dots-5.mjs";
const DUR = 1020;
export default {
  y: "Ba chấm ngoài lùi hẳn ra lấy đà rồi lần lượt lao vào hích, chấm giữa bắn vọt qua khe đối diện ra tận ngoài rìa, bật về lại bị chấm kế hích sang khe khác, đủ ba cú thì cả bốn lắng về chỗ",
  spec: spec(DUR, chuyenBi(DUR, {
    T: [190, 375, 560], noi: 3.3, hich: [1.7, 1.4, 1.0], xa: 9.5, di: 108, ve: 88, lui: [5, 110], qua: 0.9, lay: "S",
  }), { tron: true }),
  ve: goc.ve,
};
