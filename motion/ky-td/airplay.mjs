import { spec } from "./_td.mjs";
import goc from "../ky/airplay.mjs";
export default {
  y: "Tam giác tụt sâu xuống lấy đà rồi phóng vọt qua khe lên giữa màn hình, xoay ngang thành nút phát, húc cả màn hình nhảy bổng lên ngả đi, rồi tam giác xoay về rơi lại chân màn hình",
  spec: spec(960, {
    tam: { o: "12 19.1", ty: "150S 2.6, 175L 2.6, 400O -11, 520L -11, 700F 0", r: "210L 0, 400S 98, 455S 90, 520L 90, 680S 0", s: "150L 1, 310S .84, 420O .95, 520L .88, 690S 1", sy: "150S .88, 175L .88, 280O 1.05, 360S 1, 695L 1, 745O .85, 880G 1" },
    man: { o: "12 11", ty: "150S -.5, 300S -.5, 435O -5.4, 520L -5.2, 705S 1.2, 860S 0", r: "300L 0, 435O -5, 520L -4.5, 705S 1, 860S 0", s: "300L 1, 435O 1.03, 520L 1.02, 705S 1" },
  }, { tron: true }),
  ve: goc.ve,
};
