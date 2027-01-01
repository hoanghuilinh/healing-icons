import { spec } from "./_td.mjs";
import goc, { nguoiGoi } from "../ky/user-contact.mjs";
export default {
  y: "Thẻ danh bạ rung bần bật như có cuộc gọi đến, nảy tưng lên khỏi mặt bàn, người trong thẻ thụp xuống rồi trồi phắt lên màn hình, thẻ đáp xuống nhún nhẹ rồi yên",
  spec: spec(960, {
    root: { o: "12 12", r: "100O -6, 165S 14, 230S -15, 295S 15, 360S -14, 425S 11, 495S -7, 565S 3, 660S 0", ty: "110O .8, 380S -3.6, 440L -3.6, 600F 0, 660O .8, 830G 0" },
    ...nguoiGoi,
  }),
  ve: goc.ve,
};
