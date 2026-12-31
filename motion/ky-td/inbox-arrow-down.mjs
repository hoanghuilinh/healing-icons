import { spec } from "./_td.mjs";
import goc, { khayHop } from "../ky/inbox-arrow-down.mjs";
export default {
  y: "Cả hộp khuỵu xuống rồi nhún bật khỏi chỗ, tung mũi tên lên cao, miệng khay nhướn theo và hai vách xoè rộng đón; hộp rơi xuống trước, mũi tên lao theo cắm vào khay làm miệng võng, hai vách chụm lại, cả khay lún bẹp; miệng bật ngược lên hất mũi tên nẩy một nhịp rồi nằm yên",
  spec: spec(1000, {
    ten: { o: "12 11", ty: "90S 1, 225O -4.9, 265L -4.9, 380F 1, 465O 4.2, 505L 4.2, 650O -1.9, 675L -1.9, 800F .4, 920G 0", sx: "90S 1, 215O .88, 265L .88, 375F .96, 465O 1.04, 640G .97, 800G 1", sy: "90S .92, 215O 1.04, 265L 1, 375F 1.12, 465O .86, 505L .86, 640O 1.06, 800G .96, 920G 1" },
    ...khayHop({
      khay: { ty: "90S .5, 210O -2.2, 235L -2.2, 355F .3, 460O 1.8, 505L 1.8, 640O -1, 780F .3, 900G 0", sy: "90S .88, 210O 1.07, 260L 1.05, 375F 1, 460O .86, 505L .86, 640O 1.06, 780F .97, 900G 1", sx: "90S 1.04, 210O .97, 365L .98, 465O 1.06, 505L 1.06, 640O .98, 780F 1.01, 900G 1" }, mieng: "90S .3, 225O -.9, 365L -.9, 465O 1.7, 505L 1.7, 620O -1.4, 770G .5, 910G 0",
      vach: "90S -3, 215O -10, 385L -10, 480O 6, 510L 6, 640O -8, 785L -8, 900S 0",
    }),
  }, { tron: true }),
  ve: goc.ve,
};
