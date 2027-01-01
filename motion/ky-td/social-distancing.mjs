import goc, { giuCach } from "../ky/social-distancing.mjs";
export default {
  y: "Mũi tên hai đầu co ngắn lại, hai người nghiêng sát vào nhau, rồi mũi tên duỗi phắt thật dài ra hai bên xô hai người văng hẳn ra xa",
  spec: giuCach({
    ten: "160O 2.4, 220L 2.4, 440G -5, 520L -5, 700G .6, 840G 0",
    vai: { r: "160O 3.5, 265L 3.5, 450O -12, 530L -12, 720G 2.5, 860G 0", tx: "160O .2, 265L .2, 450O -3, 530L -3, 720G .3, 860G 0", ty: "160O -.35, 265L -.35, 420O -1.8, 530L -1.8, 720G 0" },
    dau: { tx: "160O 1.1, 265L 1.1, 460O -5, 530L -5, 720G .7, 860G 0", ty: "160O -.1, 265L -.1, 430O -2.3, 530L -2.3, 720G .1, 860G 0" },
    vaiDac: { k: "160O -6, 265L -6, 450O 14, 530L 14, 720G -3, 860G 0", tx: "160O .2, 265L .2, 450O -3, 530L -3, 720G .3, 860G 0" },
    dauDac: { tx: "160O 1.1, 265L 1.1, 460O -5, 530L -5, 720G .7, 860G 0", ty: "160O .3, 265L .3, 460O 0, 720G 0" },
  }),
  ve: goc.ve,
};
