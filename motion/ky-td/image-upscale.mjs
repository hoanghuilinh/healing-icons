import goc, { noAnh } from "../ky/image-upscale.mjs";
import { spec } from "./_td.mjs";
const DUR = 1060;
export default {
  y: "Tấm ảnh co rúm về góc rồi phồng bật lên gần gấp rưỡi, tông mũi tên bắn vọt ra ngoài góc, khung nét đứt vỡ bung, từng mảnh văng xoay ra xa, núi và mặt trời nẩy tung trong ảnh lớn, tấm ảnh nhấc chân theo đà rồi rơi phịch về, khung khép lại quanh nó",
  spec: spec(DUR, noAnh(DUR, {
    no: "165S -2, 180L -2, 365O 4.7, 480L 4.4, 720G -.5, 890G 0", ten: "165S -.4, 205L -.4, 385O 5.6, 490L 5.6, 750G -.3, 920G 0",
    nui: "170S -.16, 225L -.16, 420O .28, 500S .14, 720G -.1, 910G 0", nang: "170S -.6, 235L -.6, 430O 1.7, 690S -.3, 880G 0", xoay: "205L 0, 385O 24, 490L 24, 750G 0", tre: 34,
    anh: { ty: "180L 0, 390O -.9, 470L -.9, 690F 0", r: "180L 0, 390O -3, 470L -3, 690F 0" },
  }), { tron: true }),
  ve: goc.ve,
};
