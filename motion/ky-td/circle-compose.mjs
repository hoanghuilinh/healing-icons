import { spec } from "./_td.mjs";
import goc, { khoanh } from "../ky/circle-compose.mjs";
const DUR = 1000;
export default {
  y: "Ngòi bút lướt sang trái làm nét vòng rút lại nửa đường, rồi khoanh một nhát rộng xuống dưới sang phải, nét vòng chạy theo tay tới sát miệng, xong thì bút nhấc bật ra khỏi miệng vòng, giữ một nhịp rồi cắm về chỗ cũ làm cả vòng lún xuống",
  spec: spec(DUR, khoanh(DUR, { cx: 10.4, cy: 13.6, r: 4, T0: 190, T1: 490, T2: 960, day: 0.9, dayDia: 1.4, lo: 7, bat: { xa: 4.9, len: 610, giu: 650, dap: 760, lun: 1.3 } }), { tron: true }),
  ve: goc.ve,
};
