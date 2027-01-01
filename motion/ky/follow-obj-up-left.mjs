import { spec } from "./_dung.mjs";
import { tenKeo } from "./arrow-diagonal-in.mjs";
import { nhe } from "./download-2.mjs";
import { hinhTheo, vatTheo, veTheo } from "./follow-obj-down.mjs";
export const H = hinhTheo([-1, -1]);
export const bo = (dur, ten, vat) => spec(dur, { ...nhe(tenKeo(dur, H.ten, ten)), ...vatTheo(dur, H, vat) }, { tron: true });
const DUR = 1020;
export default {
  y: "Ô vuông nghiêng tới trêu mũi tên rồi lạch bạch lùi từng bước lên góc, mũi tên bò theo như con sâu đo, vươn đầu tới rồi mới rút đuôi lên, bước cuối rướn dài nhất chọc trúng ô đang kẹt ở góc, ô dội vào góc rồi bật ngược ra húc mũi tên văng lùi về chỗ",
  spec: bo(DUR, {
    mui: "130S -1.5, 225L -1.5, 290O 1.3, 360L 1.3, 425O 2.9, 490L 2.9, 568F 5, 637L 5, 690L 2.9, 790O -1.1, 930S 0", duoi: "130S -.5, 285L -.5, 350O 2.2, 425L 2.2, 490O 3, 568L 3, 637L 3.3, 690L 2.6, 790O -1, 935S 0",
    cup: "130S -6, 225L -6, 290O 8, 355O -7, 425O 8, 495O -7, 575F 9, 637L 9, 690O -6, 830S 0",
  }, { doc: "130S -1.2, 155L -1.2, 225O 1.1, 290L 1.1, 355O 2.35, 420L 2.35, 485O 2.95, 565L 2.95, 600O 3.3, 637F 2.95, 690L .8, 770O -.35, 900S 0", r: "130S 8, 155L 8, 225O -10, 290L -10, 355O 10, 420L 10, 485O 0, 565L 0, 600O -5, 645S 0, 700O 8, 800S -2, 910S 0" }),
  ve: veTheo(H),
};
