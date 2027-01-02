import { spec } from "./_td.mjs";
import { veHen, tichTac, tatDan } from "../ky/gauge-2.mjs";
const DI = {
  ty: "66.667S 0, 283.333S .8, 316.667O 0, 616.667L 0, 733.333O -4.4, 850F .5, 883.333L .5, 950O -1.7, 1016.667F .3, 1083.333S 0",
  tx: "66.667S 0, 616.667L 0, 850L -2.6, 883.333L -2.6, 1016.667L 0",
};
export default {
  y: "Hẹn giờ luộc trứng bản tự do: mặt số bị vặn xuôi gần nửa vòng, chạy ngược tích tắc năm nấc về tới nơi thì chuông reo, cả đồng hồ rung lắc nhảy bật lên sang trái, đáp xuống rồi nhảy thêm một bước nhỏ về chỗ",
  spec: spec(1100, {
    vo: { o: "12 12", ...DI },
    mat: { o: "12 12", r: `66.667S -12, 283.333S 150, ${tichTac(283.333, 150, 0, 5, 66.667)}`, r2: tatDan(616.667, -13, 50, 7, 0.82), ...DI },
  }),
  ve: veHen,
};
