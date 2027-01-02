import { gon } from "../ky/window-expand-bottom-right.mjs";
import { echVo } from "../ky/window-expand-top-right.mjs";
export default {
  y: "Ếch vồ mồi: ô ngồi thụp xuống bẹp người, rồi phóng vọt chéo lên cao duỗi dài cả thân vồ theo mũi tên, mũi tên giật mình lủi đi húc góc phòng vểnh tung lên, ếch vồ hụt rơi bịch về chỗ cũ bẹp dí, cả căn phòng bị dộng lún xuống rồi nẩy lên",
  ...gon(echVo(1060, { khe: 0.9,
    w: [-1, -0.5], cao: "165S -1.8, 210L -1.8, 305S 1.5, 490L 1.5, 640S .5, 672L 0, 725O -1.8, 870S .5, 1000S 0",
    nhay: "220L 0, 430S 5.7, 475L 5.7, 672F 0", nga: "165S -8, 220L -8, 255S 2, 380S 38, 480L 38, 655S 0", nac: [0.45, 0.45],
    khung: "245L 0, 400O 4.7, 550L 4.7, 720S 0", xoayKhung: "245L 0, 400O 7, 550L 7, 715S -2, 820S 0",
    h: { ty: "672L 0, 745O 2.6, 880S -.9, 1010S 0" },
    ten: { mui: "165S -1, 190L -1, 385O 9.5, 540L 9.5, 720S -.6, 880S 0", duoi: "165S -.9, 195L -.9, 420S 5.5, 500L 5.5, 720S -.6, 890S 0", cup: "195L 0, 330O -7, 500L -7, 700S 3, 860S 0" },
  })),
};
