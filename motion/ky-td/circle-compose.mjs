import { spec } from "./_td.mjs";
import goc, { khoanh } from "../ky/circle-compose.mjs";
const DUR = 960;
export default {
  y: "Ngòi bút lướt hẳn sang trái làm nét vòng rút lại nửa đường, rồi khoanh một nhát rộng sát lòng vòng, xuống dưới, sang phải, thân bút vung ra ngoài miệng, nét vòng chạy đúng theo tay tới sát miệng, lố một chút, bút nhấc về chỗ",
  spec: spec(DUR, khoanh(DUR, { cx: 10.9, cy: 13.1, r: 4.8, T0: 205, T1: 575, T2: 840, day: 1.1, lo: 7 }), { tron: true }),
  ve: goc.ve,
};
