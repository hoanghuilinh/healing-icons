import { spec } from "./_td.mjs";
import goc, { HINH } from "../ky/rect-arrow-down-left.mjs";
import { bang } from "../ky/rect-arrow-down.mjs";
import { tenManh } from "../ky/arrow-down-to-line.mjs";
const DUR = 1150;
export default {
  y: "Mũi tên trượt dồn vào góc dưới trái, bảng trĩu ngả mạnh quanh cái đinh ở góc trên phải, đinh tuột, cả tấm bảng rơi hẳn xuống một nấc đập thẳng lưng, mũi nẩy lên, rồi bảng được nhấc treo lại đúng chỗ",
  spec: spec(DUR, {
    root: { o: "18.5 6.8", r: "150S 3, 250L 3, 400S -17, 450L -17, 566.667F 3, 633.333L 3, 816.667S -3.5, 966.667S 1, 1066.667S 0", tx: "400L 0, 566.667F -1, 633.333L -1, 816.667S .2, 966.667S 0", ty: "450L 0, 566.667F 5, 633.333L 5, 816.667S -1.9, 966.667S .2, 1066.667S 0" },
    ...bang(DUR, HINH.bang),
    ...tenManh(DUR, HINH.ten, {
      mui: "150S -3.8, 183.333L -3.8, 283.333F 1.6, 566.667L 1.6, 683.333O -3, 833.333F .5, 966.667S -.2, 1066.667S 0", duoi: "150S -2, 183.333L -2, 283.333F 2.6, 350O 3.8, 450S 2, 566.667L 2, 683.333O -2.4, 833.333F 1, 966.667S -.2, 1066.667S 0",
    }),
  }, { tron: true }),
  ve: goc.ve,
};
