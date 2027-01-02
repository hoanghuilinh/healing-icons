import { caNoc } from "../ky/position-center.mjs";
import { roi } from "../ky/position-bottom.mjs";
export default {
  y: "Cá nóc giữa vòng vây: ô ở chính giữa hóp nhỏ mình lại, rồi phồng phắt lên tròn căng, hích cả bốn hàng chấm vây quanh bắn cong ra hẳn ngoài khung đều bốn phía, trừng một nhịp, rồi xì hơi xẹp về đúng giữa, chấm khép lại thành hàng",
  ...caNoc(1040, { co: `150S -.18, 190L -.18, ${roi(190, -.18, 355, 1)}, 470L 1, 690S 0`, nua: 7, phong: 24, bo: 3.4, xoay: "150S -14, 190L -14, 300S 0, 590L 0, 740S 6, 900S 0", nac: 0.1, loXo: { w: 0.0072, z: 0.5, hat: 0.16, sai: 0.09 } }),
};
