import { spec } from "./_td.mjs";
import goc, { lanSong } from "../ky/crowd.mjs";
export default {
  y: "Làn sóng khán đài chạy từ trái sang phải: từng người thụp xuống rồi nhảy bật cao khỏi chỗ, người giữa vọt qua đầu hai người trước, rồi lần lượt ngồi phịch xuống",
  spec: spec(1000, lanSong({ len: 4.4, ne: 2.3, som: 0.5, gian: 1.16, dau: 0.85 }, { len: 3, gian: 1.12, co: 0.92, dau: 0.65 })),
  ve: goc.ve,
};
