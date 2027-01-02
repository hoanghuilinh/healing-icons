import { cuaMeo } from "../ky/scale-from-bottom-right-2.mjs";
export default {
  y: "Cửa mèo: ô ở góc dưới phải co mình nấp, hai đầu khung hở là hai cánh cửa khép vào trước mặt, rồi mèo phóng vọt chéo lên trái, to hơn gấp rưỡi, xô hai cánh cửa bật toang, húc cả khung văng ra ngoài phía trên trái, thò đầu nhìn một nhịp rồi rút về góc, hai cánh vẫy lại một cái rồi yên",
  ...cuaMeo(1000, {
    meo: "150S -1.8, 190L -1.8, 395G 6, 550L 6, 770S -.6, 910S 0", cua: "150S -20, 195L -20, 320S 45, 565L 45, 790S -13, 890S 5, 970S 0",
    mo: [0.5, -0.2], lui: "715L 0, 790S -.5, 910S 0", nac: [0.35, 4],
  }),
};
