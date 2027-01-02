import { cuaMeo } from "../ky/scale-from-bottom-right-2.mjs";
export default {
  y: "Cửa mèo: ô ở góc dưới phải co mình nấp, hai đầu khung hở là hai cánh cửa khép vào trước mặt, rồi mèo phóng vọt chéo lên trái, to hơn gấp rưỡi, xô hai cánh cửa bật toang, húc cả khung văng ra ngoài phía trên trái, thò đầu nhìn một nhịp rồi rút về góc, hai cánh vẫy lại một cái rồi yên",
  ...cuaMeo(1000, {
    meo: "150S -1.8, 195L -1.8, 395G 6, 550L 6, 770S -.6, 910S 0", cua: "160S -26, 225L -26, 415S 76, 465S 66, 565L 66, 790S -18, 890S 6, 970S 0",
    dai: "160S .5, 225L .5, 415S 2.2, 565L 2.2, 790S 0", lui: "245L 0, 410S 5, 550L 5, 770S -.5, 900S 0", xoe: 76, nac: [0.5, 4, 0.5, 0.4],
  }),
};
