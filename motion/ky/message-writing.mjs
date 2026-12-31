import { spec, net, mang, khoet } from "./_dung.mjs";
import { baCham } from "./chat-bubble-writing.mjs";
import { KHOI, KHOID, NET } from "./message.mjs";
const X = [7.3333, 12, 16.6667], Y = 10.3333, CHAM = baCham(Y);
/** Ba chấm lăn như ba viên bi trong khay. di: dãy mốc dời ngang của từng chấm; than: bong bóng nghiêng quanh tâm. */
export const baBi = (di, than) => ({ than: { o: "12 10.3333", ...than }, ...Object.fromEntries(di.flatMap((tx, i) => ["c", "l"].map((k) => [`${k}${i + 1}`, { o: `${X[i]} ${Y}`, up: "than", tx }]))) });
export default {
  y: "Bong bóng chao như cái khay, ba chấm là ba viên bi dồn sang trái, rồi đuổi nhau lăn vút sang phải thành một hàng, viên đầu tới vách thì hai viên sau dồn lại sát lưng, khay nghiêng trả và cả hàng lăn về chỗ",
  spec: spec(920, baBi([
    "120S -1.6, 245L -1.6, 460S 3.95, 520L 3.95, 715S -.5, 850G 0",
    "10L 0, 150S -2.6, 205L -2.6, 420S 2.93, 535L 2.93, 750S -.4, 870G 0",
    "15L 0, 172S -3.6, 185L -3.6, 385S 1.9, 550L 1.9, 780S -.3, 890G 0",
  ], { r: "130S -5, 165L -5, 400S 8.5, 500L 8.5, 720S -2.5, 880G 0" })),
  ve: {
    outline: net("than", NET) + CHAM.phu(2),
    "outline-duo": mang("than", NET, 2, 'opacity=".3"') + net("than", NET) + CHAM.phu(1),
    fill: khoet(CHAM.lo, mang("than", KHOI)),
    "fill-duo": mang("than", KHOID, 2, 'opacity=".4"') + CHAM.phu(1),
  },
};
