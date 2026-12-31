import { spec } from "./_td.mjs";
import goc, { vongChu } from "../ky/language.mjs";
const DUR = 1000;
export default {
  y: "Chữ Hán và chữ A thu lại lùi ra lấy đà rồi văng rộng chạy trọn một vòng quanh nhau như trên đu quay, ngả người theo đà, chữ nào xuống phía trước thì phóng to hẳn, chữ nào vòng ra sau thì nhỏ lại, rồi lướt về đúng chỗ",
  spec: spec(DUR, vongChu(DUR, { phi: "120S -20, 700S 370, 870G 360", hoa: "150S 1, 670L 1, 900G 0", s: [0.84, 1.2], y: [7.9, 6.7], x: [8.2, 9], nga: 10 }), { tron: true }),
  ve: goc.ve,
};
