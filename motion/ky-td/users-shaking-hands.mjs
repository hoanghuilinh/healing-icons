import goc, { batTay } from "../ky/users-shaking-hands.mjs";
export default {
  y: "Hai người bắt tay mừng rỡ: hai bàn tay vung lên cao ngang mặt, người bật nảy lên, rồi giật mạnh xuống tận dưới, hai người chúi thụp theo, vung trả lên một cái nữa rồi đứng yên",
  spec: batTay({
    tay: "175O -4.9, 220L -4.9, 400S 3.25, 570S -4, 725S .9, 870G 0", sat: "150O .15, 850L .15, 960G 0",
    nga: "180O -3.5, 225L -3.5, 410S 4.5, 580S -3.5, 745S 1.5, 900G 0", nhun: "180O -3.4, 225L -3.4, 405S 3.2, 575S -2.7, 735S .5, 900G 0",
    dauX: "220L 0, 460S .3, 640S -.3, 800G 0", dauY: "195O -.6, 245L -.6, 460S .45, 640S -.4, 800G 0",
  }),
  ve: goc.ve,
};
