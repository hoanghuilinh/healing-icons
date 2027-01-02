import { spec } from "./_td.mjs";
import { HINH, TO } from "../ky/rect-arrow-down-right.mjs";
import { bangNac } from "../ky/rect-arrow-up.mjs";
import { tenManh } from "../ky/arrow-down-to-line.mjs";
const DUR = 1100;
const B = bangNac(DUR, HINH.bang, { phai: "133.333S -2.4, 166.667L -2.4, 366.667S 4.6, 416.667L 4.6, 500L 4.6, 550O 4.9, 600L 4.9, 833.333S -.6, 1000S 0", day: "133.333S -2.2, 166.667L -2.2, 366.667S 5, 416.667L 5, 500L 5, 550O 5.3, 600L 5.3, 833.333S -.6, 1000S 0", trai: "400L 0, 500F 7.4, 600L 7.4, 800S -.3, 950S 0", tren: "400L 0, 500F 7, 600L 7, 800S -.3, 950S 0" }, { sai: 0.36 });
export default {
  y: "Mũi tên nắm góc dưới phải kéo cửa sổ dài mãi ra ngoài, tới lúc căng quá thì góc trên trái bật khỏi đinh, cả cửa sổ co rúm phóng dồn theo vào lưng mũi tên như con sâu đo, rồi duỗi ra trôi về chỗ",
  spec: spec(DUR, {
    ...B.bp,
    ...tenManh(DUR, HINH.ten, {
      mui: "133.333S -3.2, 166.667L -3.2, 350S 6.6, 500L 6.6, 550O 7.2, 600L 7.2, 833.333S -.7, 1000S 0",
      duoi: "133.333S -1.2, 166.667L -1.2, 366.667S 3.6, 416.667L 3.6, 516.667F 7.6, 600L 7.6, 833.333S -.6, 1000S 0",
    }),
  }, { tron: true }),
  ve: B.ve(HINH, TO),
};
