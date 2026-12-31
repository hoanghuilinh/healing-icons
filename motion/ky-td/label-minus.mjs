import { spec } from "./_td.mjs";
import goc, { rutThanh } from "../ky/label-minus.mjs";
const DUR = 980, { bp } = rutThanh(DUR,
  { r: "145O 6.5, 190L 6.5, 420S -28, 465L -28, 630G 11, 785G -3.5, 910G 0" },
  [[0, "L", 15.6667, 22.3333], [145, "O", 12.9, 20.6], [190, "L", 12.9, 20.6], [330, "O", 21.6, 26.4], [450, "L", 21.6, 26.4], [595, "O", 13.4, 21], [770, "G", 15.6667, 22.3333]]);
export default {
  y: "Dấu trừ là thanh gài chặn sườn tấm nhãn treo, thanh ấn vào rồi rút phắt hẳn ra ngoài, nhãn mất chỗ tựa văng bổng theo quanh lỗ xỏ dây, thanh thọc mạnh trở lại hất nhãn bật ngược về bên kia, đu thêm nửa nhịp rồi đứng yên",
  spec: spec(DUR, bp, { tron: true }),
  ve: goc.ve,
};
