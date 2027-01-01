import { spec } from "./_td.mjs";
import goc, { keoRa, PHAI, TRAI } from "../ky/chevron-expand-x.mjs";
const DUR = 880, N = { vao: 2.2, ra: 6, choi: 0.45, t: [180, 430, 520, 800] };
export default {
  y: "Hai dấu áp ngọn vào nhau, đỉnh kéo ra hẳn ngoài khung trong khi ngọn còn dính ở giữa, cánh căng dài gấp đôi rồi tuột ra quất về theo đỉnh, cả hai trôi về chỗ",
  spec: spec(DUR, { ...keoRa(TRAI, 0, N, DUR), ...keoRa(PHAI, 30, N, DUR) }, { tron: true }),
  ve: goc.ve,
};
