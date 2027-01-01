import { spec } from "./_dung.mjs";
import { tenKeo } from "./arrow-diagonal-in.mjs";
import { nhe } from "./download-2.mjs";
import { hinhTheo, vatTheo, veTheo } from "./follow-obj-down.mjs";
export const H = hinhTheo([-1, -1]);
export const bo = (dur, ten, vat) => spec(dur, { ...nhe(tenKeo(dur, H.ten, ten)), ...vatTheo(dur, H, vat) }, { tron: true });
const DUR = 1020;
export default {
  y: "Ô vuông nghiêng tới trêu mũi tên rồi lạch bạch lùi từng bước lên góc, mũi tên bò theo như con sâu đo, vươn đầu tới rồi mới rút đuôi lên, bước cuối rướn dài chạm được vào ô đang kẹt ở góc, ô giật nẩy húc mũi tên trượt về chỗ",
  spec: bo(DUR, {
    mui: "130S -1.5, 235L -1.5, 300O 1.5, 375L 1.5, 440O 3.1, 505L 3.1, 585F 5.25, 625L 5.25, 790G -.6, 910G 0", duoi: "130S -.3, 300L -.3, 365O 2.9, 440L 2.9, 505O 4.5, 590L 4.5, 800G -.6, 920G 0",
    cup: "130S -6, 235L -6, 300O 8, 370O -7, 440O 8, 510O -7, 590F 9, 625L 9, 760G 0",
  }, { doc: "130S -1.2, 160L -1.2, 235O 1.1, 300L 1.1, 370O 2.35, 435L 2.35, 500O 3.15, 585L 3.15, 612O 3.35, 640L 3.35, 790G -.35, 890G 0", r: "130S 8, 160L 8, 235O -10, 300L -10, 370O 10, 435L 10, 500O 0, 585L 0, 625O -4, 640L -4, 780G 2, 890G 0" }),
  ve: veTheo(H),
};
