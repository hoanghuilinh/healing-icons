import { xien } from "../ky/duplicate.mjs";
import { VE } from "../ky/duplicate-plus-2.mjs";
export default {
  y: "Vặn ốc quá tay: cả tờ trước là con ốc bị vặn phập ba khấc trọn một phần tư vòng, mỗi khấc góc ốc hích tờ sau bật ra rồi sập vào, khấc cuối nhả ren thì con ốc bắn khỏi góc trên trái còn tờ sau văng ra góc dưới phải, rồi cả hai rơi về khớp lại",
  spec: xien(1000, true, [3, 8, 43, 53], {
    cong: { o: "10 10", up: "truoc", s: "1L 1" },
    truoc: { deu: 90, r: "6S -4, 7L -4, 12S 30, 16L 30, 21S 60, 25L 60, 31S 98, 40S 88, 48S 90", tx: "29L 0, 35O -4.2, 37L -4.2, 45F .5, 53S 0", ty: "29L 0, 35O -4.4, 37L -4.4, 45F .5, 53S 0" },
    sau: { tx: "6S .5, 11S 2.5, 15S 1.6, 17L 1.6, 20S 2.6, 24S 1.6, 26L 1.6, 29S 1.3, 36O 3.9, 38L 3.9, 46F -.4, 54S 0", ty: "6S .4, 11S 2.1, 15S 1.4, 17L 1.4, 20S 2.2, 24S 1.4, 26L 1.4, 29S 1.1, 36O 3.4, 38L 3.4, 46F -.4, 54S 0", r: "6S 2, 11S -6, 15S 3, 17L 3, 20S -5, 24S 7, 26L 7, 36O -12, 38L -12, 47S 3, 54S 0" },
  }),
  ve: VE,
};
