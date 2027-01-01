import { spec } from "./_td.mjs";
import goc, { DUOI, rutThuoc, TREN } from "../ky/chevron-minimize-diagonal.mjs";
const DUR = 900, N = { keo: 6.6, dai: 2, rut: 2.5, giat: 0.2, t: [195, 215, 360, 800] };
export default {
  y: "Như thước dây: hai góc bị kéo căng hẳn ra ngoài khung, thả tay thì từng cạnh rút tọt vào đỉnh, ngọn vẩy một cái, góc giật khít vào giữa, rồi cạnh ló ra lại",
  spec: spec(DUR, { ...rutThuoc("t", TREN, 0, N, DUR), ...rutThuoc("d", DUOI, 30, N, DUR) }, { tron: true }),
  ve: goc.ve,
};
