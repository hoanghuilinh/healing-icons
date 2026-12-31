import { spec } from "./_td.mjs";
import goc from "../ky/people.mjs";
export default {
  y: "Người bên trái ngả hẳn sang ghé đầu thì thầm, người bên phải nghiêng tai lại nghe, hai cái đầu chụm vào nhau rúc rích một nhịp rồi cùng bật ngả ra ngoài và đứng thẳng",
  spec: spec(960, {
    than1: { o: "5.4933 23", r: "130O -4, 340G 12, 560L 12, 710O -5, 880G 0", tx: "130O 0, 340G -2.6, 560L -2.6, 710O 0" },
    dau1: { o: "5.4933 7", up: "than1", tx: "130O -.6, 350G 1, 420S .5, 490S 1, 560L 1, 710O -.9, 890G 0", ty: "350G .2, 560L .2, 710G 0" },
    than2: { o: "17.8747 23", r: "175O 4, 390G -11, 570L -11, 725O 5, 890G 0", tx: "175O 0, 390G 2.4, 570L 2.4, 725O 0" },
    dau2: { o: "17.8747 7", up: "than2", tx: "175O .6, 400G -.9, 570L -.9, 725O .9, 900G 0", ty: "175O 0, 400G .35, 455S -.15, 520S .35, 570L .35, 725G 0" },
  }),
  ve: goc.ve,
};
