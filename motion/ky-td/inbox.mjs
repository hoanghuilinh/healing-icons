import { spec } from "./_td.mjs";
import goc from "../ky/inbox.mjs";
export default {
  y: "Khay như cái cân được chất thư: lá đầu rơi bên trái làm khay chúi sang trái, lá sau rơi bên phải làm khay nghiêng hẳn sang phải, lá cuối rơi giữa dằn cả khay lún sâu qua đáy khung, miệng võng, lưng thụt theo, rồi khay bật lên thăng bằng",
  spec: spec(980, {
    khay: { o: "12 21.3333", ty: "80S -.6, 185S 1.3, 245S .7, 360S 3, 420S 2.1, 530F 5.8, 570S 6.1, 730G -1.1, 850G .2, 940G 0", r: "80S 1, 185S -8, 245S -6, 360S 13, 420S 11, 530F 0, 640G -1.5, 780G 0", sx: "420L 1, 530F 1.03, 590S 1.025, 730G .985, 860G 1" },
    mieng: { o: "12 14.6667", up: "khay", ty: "80L 0, 185O .5, 245S .2, 355O .8, 430S .5, 545O 1.35, 600S 1.2, 740G -.2, 860G 0" },
    lung: { o: "12 13", up: "khay", ty: "80L 0, 195O .7, 255S .4, 365O 1.1, 435S .8, 560O 1.8, 620S 1.6, 770G -.35, 890G 0" },
  }, { tron: true }),
  ve: goc.ve,
};
