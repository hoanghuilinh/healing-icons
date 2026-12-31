import { spec } from "./_td.mjs";
import goc, { PHAI, DAY, tungCanh, gon, tatNep } from "../ky/map-refresh.mjs";
import { giay } from "../ky/map-check.mjs";
import { quayLai } from "../ky/file-refresh.mjs";
const DUR = 1000, T = 590;
export default {
  y: "Mũi tên vòng lùi sâu lấy đà rồi văng to ra quay trọn một vòng cuốn theo gió, gợn sóng cao đuổi nhau từ mép trái qua hai nếp gấp tới mép phải theo chiều quay, cả tờ bản đồ bốc lên từng khúc rồi phẳng ra khi mũi tên khớp lại",
  spec: spec(DUR, {
    ...tatNep(giay(DUR, { ...tungCanh(DUR, (i, t) => [0.85, 1, 1.1, 0.75][i] * gon((t - 165 - i * 82) / 410, 0.24)), keo: [-0.35, -4.2], phai: PHAI, day: DAY }), DUR),
    lai: { ...quayLai(DUR, 18.6667, 18.6667, T, { da: 45, dau: 165 }), s: `150O .82, 175L .82, 390S 1.16, 500L 1.16, ${T + 95}S .97, ${T + 215}G 1`, tx: `150O .3, 390S 1.1, 500L 1.1, ${T + 95}S -.2, ${T + 215}G 0`, ty: `150O .3, 390S .9, 500L .9, ${T + 95}S -.1, ${T + 215}G 0` },
  }, { tron: true }),
  ve: goc.ve,
};
