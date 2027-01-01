import goc, { K } from "../ky/aspect-ratio-horizontal.mjs";
// Hai góc ngắm kéo lần lượt: góc dưới kéo đầu phải trước, góc trên kéo đầu trái sau.
export default {
  y: "Khung bóp lại cao và hẹp, góc ngắm dưới lôi đầu phải vọt ra trước, góc ngắm trên giật đầu trái ra sau, khung dẹt dài quá khổ như màn ảnh rộng rồi hai đầu bật về",
  spec: K.spec(1020, {
    canh: {
      trai: "200S 4, 375L 4, 565S -4, 625L -4, 810S .6, 960G 0", phai: "200S -4, 255L -4, 455S 4, 625L 4, 810S -.6, 960G 0",
      tren: "200S -3.6, 255L -3.6, 455S 0, 565S 3.1, 625L 3.1, 810S -.6, 960G 0", duoi: "200S 3.6, 255L 3.6, 455S 0, 565S -3.1, 625L -3.1, 810S .6, 960G 0",
    },
    ga: { tx: "200S 4, 367L 4, 557S -4.8, 605L -4.8, 795S .8, 960G 0", ty: "200S -3.6, 255L -3.6, 455S -.2, 555S 2.3, 610L 2.3, 800S -.6, 960G 0" },
    gb: { tx: "200S -4, 247L -4, 447S 4.8, 605L 4.8, 795S -.8, 960G 0", ty: "200S 3.6, 255L 3.6, 455S .2, 555S -2.3, 610L -2.3, 800S .6, 960G 0" },
  }),
  ve: goc.ve,
};
