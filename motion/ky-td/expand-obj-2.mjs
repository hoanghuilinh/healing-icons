import { spec } from "./_td.mjs";
import { doiGac, veGac } from "../ky/expand-obj-2.mjs";
export default {
  y: "Đổi gác kiểu văng vòng: hai góc khung ép sát ô lấy đà, rồi bị quăng vọt một mạch nửa vòng rộng ra ngoài, mỗi góc tự lộn theo đà, ô vuông ở giữa bị cuốn xoay tít, rồi hai góc sập khít vào chỗ của nhau làm ô nẩy",
  spec: doiGac(1000, {
    di: "9S -24, 11L -24, 36S 184, 46S 180", gan: "9S 1.4, 11L 1.4, 22O -1.3, 28L -1.3, 37F .5, 46S 0", nga: "9S 0, 11L 0, 22S -28, 36S 4, 45S 0",
    o: { r: "9S -12, 11L -12, 37S 280, 47S 270", s: "9S .9, 11L .9, 22O 1.12, 30S 1.1, 38F .88, 46S 1.03, 54S 1" },
  }),
  ve: veGac,
};
