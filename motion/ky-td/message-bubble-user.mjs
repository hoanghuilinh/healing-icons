import { spec } from "./_td.mjs";
import goc, { danhDau } from "../ky/message-bubble-user.mjs";
const DUR = 980;
export default {
  y: "Bong bóng nhấc lên cao trong lúc người nhún xuống ngước chờ, nó rơi nghiêng xuống đụng đầu bẹp lại, người bật dậy đánh đầu hất nó bay vọt lên như đánh quả bóng, bong bóng rơi về dập dềnh rồi yên",
  spec: spec(DUR, danhDau(DUR, {
    bong: { tx: "150O .2, 320F -1.9, 365L -1.9, 540O 2.2, 580L 2.2, 760F -.4, 880G 0", ty: "150O -1.2, 175L -1.2, 320F 3.4, 365L 3.8, 540O -2.2, 590L -2.2, 750F .7, 870G 0", r: "150O -4, 320F 10, 365L 10, 540O -11, 590L -11, 750F 4, 880G 0" },
    f: { T: "320L 0, 365O 1, 480G 0", L: "320L 0, 365O .45, 480G 0" },
    dau: { o: "6.068 11.6667", tx: "185G -.4, 320L -.4, 365O -1, 520O .4, 590L .4, 750G 0", ty: "185G 1.3, 320L 1.3, 365O 2, 520O -2.1, 590L -2.1, 750G .5, 890G 0" },
    vai: { o: "6.068 22.3333", sy: "185G .82, 320L .82, 365O .705, 520O 1.17, 590L 1.17, 750G .96, 890G 1", sx: "185G 1.03, 320L 1.03, 365O 1.05, 520O .97, 590L .97, 750G 1" },
  }), { tron: true }),
  ve: goc.ve,
};
