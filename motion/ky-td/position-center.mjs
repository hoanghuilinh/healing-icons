import { caNoc } from "../ky/position-center.mjs";
import { roi } from "../ky/position-bottom.mjs";
export default {
  y: "Cá nóc giữa vòng vây: ô ở chính giữa hóp nhỏ mình lại, rồi phồng phắt lên tròn căng, hích cả bốn hàng chấm vây quanh bắn cong ra hẳn ngoài khung đều bốn phía, trừng một nhịp, rồi xì hơi xẹp về đúng giữa, chấm khép lại thành hàng",
  ...caNoc(1040, { co: `150S -.18, 190L -.18, ${roi(190, -.18, 370, 1)}, 470L 1, 710S -.08, 880S 0`, nua: 7.8, phong: 24, bo: 3.4, xoay: "150S -14, 190L -14, 300S 0, 590L 0, 740S 6, 900S 0", loXo: { w: 0.0075, z: 0.55, hat: 0.16 } }),
};
