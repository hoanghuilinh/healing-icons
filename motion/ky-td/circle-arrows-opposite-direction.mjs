import goc, { pitTong } from "../ky/circle-arrows-opposite-direction.mjs";
export default {
  y: "Như máy hai xi lanh chạy không tải: pít tông trái đóng xuống làm vòng lăn hẳn sang trái, pít tông phải đóng lên hất vòng lăn vọt sang phải, pít tông trái đóng thêm một nhịp kéo vòng về, lắc rồi đứng yên",
  spec: pitTong(1100, {
    trai: "160S -2.3, 175L -2.3, 310S 1.35, 490L 1.35, 625S -2.4, 640L -2.4, 775S 1.35, 820L 1.35, 1040S 0",
    phai: "160S 1.15, 295L 1.15, 430S -2.4, 445L -2.4, 580S 1.35, 820L 1.35, 1060S 0",
    lan: "160S .8, 275L .8, 440S -4.4, 545L -4.4, 750S 4.4, 765L 4.4, 980S -.7, 1080G 0",
    goc: "160S 3, 275L 3, 440S -17, 545L -17, 750S 16, 765L 16, 980S -2.5, 1080G 0",
  }),
  ve: goc.ve,
};
