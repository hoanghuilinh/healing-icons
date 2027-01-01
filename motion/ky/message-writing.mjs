import { spec, net, mang, khoet } from "./_dung.mjs";
import { baCham } from "./chat-bubble-writing.mjs";
import { KHOI, KHOID, NET } from "./message.mjs";
const X = [7.3333, 12, 16.6667], Y = 10.3333, CHAM = baCham(Y);
/** Ba chấm lăn như ba viên bi trong khay. di: dãy mốc dời ngang của từng chấm; s: chấm nhỏ đi lúc dồn (từ .9) để đứng sát hơn mà khe vẫn từ 0,9; than: bong bóng nghiêng quanh tâm. */
export const baBi = (di, than, s) => ({ than: { o: "12 10.3333", ...than }, ...Object.fromEntries(di.flatMap((tx, i) => ["c", "l"].map((k) => [`${k}${i + 1}`, { o: `${X[i]} ${Y}`, up: "than", tx, s }]))) });
export default {
  y: "Bong bóng chao như cái khay, ba chấm là ba viên bi dồn sang trái, rồi đuổi nhau lăn vút sang phải thành một hàng, viên đầu tới vách thì hai viên sau dồn lại sát lưng, khay nghiêng trả và cả hàng lăn về chỗ",
  spec: spec(920, baBi([
    "120S -1.6, 245L -1.6, 460S 4.55, 520L 4.55, 715S -.5, 850G 0",
    "10L 0, 150S -2.95, 205L -2.95, 420S 3.23, 535L 3.23, 750S -.4, 870G 0",
    "15L 0, 172S -4.25, 185L -4.25, 385S 1.9, 550L 1.9, 780S -.3, 890G 0",
  ], { r: "130S -5, 165L -5, 400S 8.5, 500L 8.5, 720S -2.5, 880G 0" }, "120S .9, 200L .9, 310S 1, 380S .9, 550L .9, 750S 1")),
  ve: {
    outline: net("than", NET) + CHAM.phu(2),
    "outline-duo": mang("than", NET, 2, 'opacity=".3"') + net("than", NET) + CHAM.phu(1),
    fill: khoet(CHAM.lo, mang("than", KHOI)),
    "fill-duo": mang("than", KHOID, 2, 'opacity=".4"') + CHAM.phu(1),
  },
};
