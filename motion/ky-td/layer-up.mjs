import { H } from "../ky/layer-up.mjs";
import { lopTen } from "../ky/layer-back.mjs";
import { noi } from "../ky/follow-obj-up.mjs";
const K = lopTen(1000, H, {
  a: { ty: "150S 2.6, 185L 2.6, 330S -1.8, 485S -6, 555S -6.7, 610L -6.7, 810S .6, 940S 0", r: "160L 0, 315S -19, 470S 10.5, 585S 0", tx: "160L 0, 315S -.7, 470S .7, 585S 0" },
  ten: { mui: "150S -2.4, 185L -2.4, 305S 3.8, 610L 3.8, 810S -.5, 940S 0", duoi: "150S -2.7, 185L -2.7, 330S 1.8, 485S 6, 555S 6.7, 610L 6.7, 810S -.6, 940S 0" },
  nga: { r: "160L 0, 315S 7, 470S -6, 610S 0" }, me: "12 2.3333",
});
export default {
  y: "Mũi tên phóng lên bám lấy bậc trên, tấm nhún xuống rồi trèo theo như người leo thang: bên phải bước lên trước, bên trái với cao vượt qua, đặt phẳng trên tầng mới cao hẳn rồi tụt êm về chỗ",
  spec: K.spec, ve: noi(K.ve, H.ten),
};
