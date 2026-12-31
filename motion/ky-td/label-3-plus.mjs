import { spec } from "./_td.mjs";
import goc, { hatDuoi } from "../ky/label-3-plus.mjs";
const DUR = 960;
export default {
  y: "Dấu cộng vặn ngược thu nhỏ làm đuôi tấm nhãn trĩu xuống, rồi bật to xoay nửa vòng hất đuôi nhãn tung bổng lên, cả tấm nhãn cắm đầu xuống theo mũi nhọn, đuôi rơi lại quá chỗ, nảy nhẹ rồi nằm ngang yên",
  spec: spec(DUR, hatDuoi(DUR, "22 12",
    { r: "150O -5, 215L -5, 410O 21, 470L 21, 645G -6, 785G 2, 900G 0", tx: "215L 0, 410O .8, 470L .8, 645G 0", ty: "215L 0, 410O .6, 470L .6, 645G 0" },
    { r: "150O -40, 200L -40, 500S 189, 670G 178, 810G 180", s: "150O .8, 200L .8, 410O 1.2, 495L 1.2, 660G .94, 810G 1", tx: "200L 0, 410O -.6, 495L -.6, 660G 0", ty: "200L 0, 410O -.6, 495L -.6, 660G 0" },
  ), { tron: true }),
  ve: goc.ve,
};
