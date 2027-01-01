import goc, { pitTong } from "../ky/circle-arrows-opposite-direction.mjs";
export default {
  y: "Như máy hai xi lanh chạy khoẻ: pít tông trái đóng xuống, vòng bị chống dài ra và chao sang trái, pít tông phải đóng lên chống vòng lần nữa và hích nó sang phải, pít tông trái đóng thêm một nhịp, rồi cả hai rút về",
  spec: pitTong(1100, {
    trai: "160S -2.4, 175L -2.4, 315S 1.75, 355L 1.75, 455S 1.4, 490L 1.4, 625S -2.8, 640L -2.8, 785S 1.75, 815L 1.75, 1060S 0",
    phai: "160S 1.2, 295L 1.2, 430S -2.6, 445L -2.6, 590S 1.75, 815L 1.75, 1060S 0",
    lan: "160S .4, 275L .4, 430S -2.6, 545L -2.6, 740S 2.6, 765L 2.6, 980S -.4, 1080G 0",
    cao: "245L 0, 320S .08, 365L .08, 475S 0, 515L 0, 590S .08, 850L .08, 1030S -.012, 1085G 0",
    hep: "245L 0, 320S -.015, 365L -.015, 475S 0, 515L 0, 590S -.015, 850L -.015, 1030S .006, 1085G 0",
    goc: "160S 1.5, 275L 1.5, 430S -7, 545L -7, 740S 7, 765L 7, 980S -1, 1080G 0",
  }),
  ve: goc.ve,
};
