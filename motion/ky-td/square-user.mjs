import { spec } from "./_td.mjs";
import goc from "../ky/square-user.mjs";
export default {
  y: "Khung ảnh tuột một bên đinh, sập nghiêng hẳn quanh góc trên phải còn treo và đu một cái, người trong ảnh trượt chân về phía thấp mà vẫn cố đứng thẳng giữ thăng bằng, rồi khung được nâng chỉnh ngay ngắn, người lảo đảo theo rồi đứng yên",
  spec: spec(940, {
    vong: { o: "19.4 4.6", r: "100O 4, 120L 4, 290F -27, 365O -20, 435G -24, 590S 5, 735G -1.3, 860G 0" },
    than: { o: "12 21.3333", up: "vong", tx: "140L 0, 325S -1.6, 445L -1.6, 620S .8, 765G 0", k: "140L 0, 325S -24, 445L -24, 630S 10, 775G -2, 890G 0" },
    vai: { o: "12 21.3333", up: "vong", tx: "140L 0, 325S -1.6, 445L -1.6, 620S .8, 765G 0", r: "140L 0, 325S 23, 445L 23, 630S -10, 775G 2, 890G 0" },
    dau: { o: "12 10", up: "vong", tx: "140L 0, 340S 3, 450L 3, 645S -2.1, 790G .4, 900G 0", ty: "140L 0, 340S .3, 450L .3, 645S 0" },
  }, { tron: true }),
  ve: goc.ve,
};
