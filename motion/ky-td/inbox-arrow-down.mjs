import { spec } from "./_td.mjs";
import goc, { khayHop } from "../ky/inbox-arrow-down.mjs";
export default {
  y: "Mũi tên nhấc cao hẳn khỏi hộp, hai vách khay xoè rộng đón, rồi mũi tên rơi thẳng xuống đáy khay, miệng khay võng trĩu như tấm lưới kéo hai vách chụm sát, cả khay lún bẹp; miệng bật ngược lên tung mũi tên nẩy một nhịp rồi nằm yên",
  spec: spec(1000, {
    ten: { o: "12 11", ty: "190S -6.5, 235L -6.5, 375F 1.3, 465O 4.6, 505L 4.6, 650O -2, 675L -2, 800F .4, 920G 0", sx: "150S .86, 260L .86, 370F .96, 465O 1.04, 640G .97, 800G 1", sy: "190O .92, 235L .92, 365F 1.14, 465O .84, 505L .84, 640O 1.06, 800G .96, 920G 1" },
    ...khayHop({
      khay: { ty: "190O -.6, 330L -.6, 355F 0, 450O 2, 505L 2, 640O -1, 780F .3, 900G 0", sy: "355L 1, 450O .88, 505L .88, 640O 1.05, 780F .97, 900G 1", sx: "365L 1, 465O 1.05, 505L 1.05, 640O .98, 780F 1.01, 900G 1" }, mieng: "190O -.6, 365L -.6, 465O 2.6, 505L 2.6, 620O -1.6, 770G .6, 910G 0",
      vach: "130O -10, 360L -10, 475O 7, 510L 7, 640O -8, 785L -8, 900S 0",
    }),
  }, { tron: true }),
  ve: goc.ve,
};
