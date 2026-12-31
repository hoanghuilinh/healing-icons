import { spec } from "./_td.mjs";
import goc, { nhayQua } from "../ky/folder-replace.mjs";
const DUR = 1080;
export default {
  y: "Hai tấm bìa chơi nhảy cừu: tấm trên nhún thật sâu rồi tung mình vọt cao qua đầu tấm dưới, chúi người lao xuống, tấm dưới rạp bẹp chui sang trái rồi bật lên chỗ trống, tấm nhảy đáp bẹp một cái, hai vệt cung quét ra theo đường mỗi tấm vừa đi",
  spec: spec(DUR, nhayQua(DUR, {
    Ts: 375, sat: [210, 280, 440, 505],
    a: { tx: "60L 0, 170O -.3, 215L -.3, 385S 3.4, 515S 8.4, 630S 7.3333", ty: "60L 0, 170O .9, 215L .9, 360O -3.2, 400L -3, 625F 9.3333", sy: "170O .8, 215L .8, 320O 1.08, 420G 1, 625L 1, 695O .82, 825G 1.05, 935G 1", sx: "170O 1.04, 215L 1.04, 320O .97, 420G 1, 625L 1, 695O 1.05, 825G 1", r: "215L 0, 350S -14, 500S 13, 660G 0" },
    b: { tx: "235L 0, 375S -3, 515S -8.6, 660S -7.3333", ty: "235L 0, 370S 1, 410L .9, 660S -10.6, 820G -9.3333", sy: "170L 1, 360S .8, 420L .8, 620S 1.1, 780G 1", sx: "170L 1, 360S 1.04, 420L 1.04, 620S .97, 780G 1", r: "400L 0, 530S -6, 730S 3, 880G 0" },
    c1: { d: "60L 0, 215G .6, 285F 1, 540L 1, 790O 0", op: "0L 1, 270L 1, 271L 0, 545L 0, 546L 1" },
    c2: { d: "60L 0, 220G .6, 298F 1, 602L 1, 830O 0", op: "0L 1, 298L 1, 299L 0, 607L 0, 608L 1" },
  }), { tron: true }),
  ve: goc.ve,
};
