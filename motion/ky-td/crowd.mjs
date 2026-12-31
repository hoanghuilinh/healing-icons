import { spec } from "./_td.mjs";
import goc, { nhom } from "../ky/crowd.mjs";
const [vai1, dau1] = nhom(0, 5.6667, 23.6667, 14, { ngoi: 1.2, len: 4.4, ne: -2.2, gian: 1.18 }), [vai2, dau2] = nhom(140, 12, 13, 3.3333, { ngoi: 1.2, len: 3.1, gian: 1.15, co: 0.92 }), [vai3, dau3] = nhom(280, 18.3333, 23.6667, 14, { ngoi: 1.2, len: 4.4, ne: 2.2, gian: 1.18 });
export default {
  y: "Làn sóng khán đài chạy từ trái sang phải: từng người thụp xuống rồi nhảy bật cao khỏi chỗ, người giữa vọt qua đầu hai người trước, rồi lần lượt ngồi phịch xuống",
  spec: spec(1000, { vai1, dau1, vai2, dau2, vai3, dau3 }),
  ve: goc.ve,
};
