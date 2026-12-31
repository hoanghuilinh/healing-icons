import { spec } from "./_td.mjs";
import goc, { canBia } from "../ky/folder-clip.mjs";
const DUR = 1080;
export default {
  y: "Kẹp giấy tuột lùi khỏi góc bìa, há miệng ngả ra sau, chồm lên ngoạm sâu vào mép bìa làm bìa giật nảy, rồi ghì lôi cả tấm bìa cứng bật nghiêng khỏi mặt bàn, buông ra cho bìa rơi về đứng yên",
  spec: spec(DUR, canBia(DUR, {
    kep: { tx: "175O 2.8, 220L 2.8, 375F -3, 425L -3, 580S 1.6, 635L 1.6, 800G -.2, 930G 0", ty: "175O 2.9, 220L 2.9, 375F -3.4, 425L -3.4, 580S 1.8, 635L 1.8, 800G -.3, 930G 0", r: "175O 12, 220L 12, 375F -14, 425L -14, 580S 16, 635L 16, 800G -2, 930G 0" },
    ha: "175O 1.8, 230L 1.8, 370F -.9, 425L -.9, 635L -.5, 780G 0",
    bia: { r: "360L 0, 410O -4, 435L -4, 590S 11, 640L 11, 790F -1.5, 900G 0", tx: "360L 0, 410O -1.2, 435L -1.2, 590S .9, 640L .9, 790F 0", ty: "435L 0, 590S -2.6, 640L -2.6, 790F 0" },
  }), { tron: true }),
  ve: goc.ve,
};
