import { spec } from "./_td.mjs";
import goc, { nhayQua } from "../ky/folder-replace.mjs";
const DUR = 1080;
export default {
  y: "Hai tấm bìa chơi nhảy cừu: tấm trên nhún thật sâu rồi tung mình vọt cao qua đầu tấm dưới, chúi người lao xuống, tấm dưới rạp bẹp chui sang trái rồi bật lên chỗ trống, tấm nhảy đáp bẹp một cái, hai vệt cung quét ra theo đường mỗi tấm vừa đi",
  spec: spec(DUR, nhayQua(DUR, {
    Ts: 375,
    a: { tx: "60L 0, 170O -.3, 215L -.3, 385S 4, 530S 10, 660S 7.3333", ty: "60L 0, 170O .9, 215L .9, 370O -4.1, 420L -3.9, 660F 9.3333", sy: "170O .8, 215L .8, 320O 1.08, 420G 1, 660L 1, 730O .82, 860G 1.05, 970G 1", sx: "170O 1.04, 215L 1.04, 320O .97, 420G 1, 660L 1, 730O 1.05, 860G 1", r: "215L 0, 350S -14, 500S 13, 660G 0" },
    b: { tx: "235L 0, 375S -3.4, 520S -10, 700S -7.3333", ty: "235L 0, 370S 1.6, 450L 1.5, 730S -10.6, 880G -9.3333", sy: "170L 1, 360S .8, 460L .8, 670S 1.1, 830G 1", sx: "170L 1, 360S 1.04, 460L 1.04, 670S .97, 830G 1", r: "400L 0, 530S -6, 730S 3, 880G 0" },
    c1: { d: "60L 0, 205G .6, 265F 1, 630L 1, 850O 0", op: "0L 1, 250L 1, 251L 0, 635L 0, 636L 1" },
    c2: { d: "60L 0, 205G .6, 265F 1, 655L 1, 870O 0", op: "0L 1, 250L 1, 251L 0, 660L 0, 661L 1" },
  }), { tron: true }),
  ve: goc.ve,
};
