import { datO, roi } from "./position-bottom.mjs";
export const H = { hop: [3.6667, 13, 11, 20.3333], cham: ["c00", "c10", "c20", "c30", "c34", "c40", "c41", "c01", "c42", "c43", "c44"] };
export default {
  y: "Chó về ổ: ô nhổm dậy khỏi góc dưới trái, vừa xoay nửa vòng vừa lượn một vòng quanh ổ, dụi vào chấm phía trên, sượt chấm bên phải, rồi ngồi phịch xuống đúng góc, bẹp ra, phồng lại và nằm yên",
  ...datO(960, H, {
    o: { deu: 90, r: "125S -7, 155L -7, 535S 190, 590S 180", tx: `125S -.3, 155L -.3, 265S 0, 415S 5, 510S 2.3, ${roi(510, 2.3, 590, -1.1)}, 650L -1.1, 780S .3, 890S 0`, ty: `125S .3, 155L .3, 290S -4.8, 430S -1, 510S -2, ${roi(510, -2.2, 590, 1.1)}, 650L 1.1, 780S -.3, 890S 0` },
    dang: { b: "585L 0, 625O 1.6, 655L 1.6, 780S -.3, 880S 0", l: "585L 0, 625O -.8, 655L -.8, 780S 0", r: "585L 0, 625O -.8, 655L -.8, 780S 0" },
  }),
};
