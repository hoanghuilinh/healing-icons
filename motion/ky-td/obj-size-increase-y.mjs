import { deo, Y } from "../ky/obj-size-increase-x.mjs";
export default {
  y: "Ổ bánh trong lò: bột xẹp lõm xuống, mũi trên lún theo, rồi mũ bánh vồng cao từ giữa tung mũi trên bay vọt ra ngoài khung, đáy bánh nở theo sau đẩy mũi dưới dạt xuống, hai vai dâng lên cuối cùng thành ổ dày gấp đôi, nguội thì xẹp về",
  ...deo(1050, {
    ...Y, chieu: -1, nac: [0.4, 0.3, 0.3, 0.4, 0.4, 0.4],
    khoi: {
      w: "165S .9, 195L .9, 430S -1.5, 610L -1.5, 820G .3, 960G 0", t: "165S -.6, 195L -.6, 350S 3, 490S 4, 610L 4, 820G -.4, 960G 0", k: "165S -.9, 195L -.9, 355S 1.6, 490S .6, 610L .6, 740S 0",
      h: "285L 0, 385S .4, 610L .4, 700S 0", b: "285L 0, 480S 2.8, 610L 2.8, 820G -.3, 960G 0", m: "285L 0, 400S .8, 490S .3, 610L .3, 740S 0",
    },
    mui: {
      0: { ra: "165S -2, 238L -2, 420O 4.3, 560S 4, 610S 3.3, 830G -.6, 985G 0", xoe: "165S -5, 238L -5, 390O 14, 600L 14, 810G -3, 960G 0" },
      2: { ra: "165S -.8, 350L -.8, 500O 2.6, 610L 2.6, 830G -.5, 985G 0", xoe: "350L 0, 480O 14, 600L 14, 810G -3, 960G 0" },
    },
  }),
};
