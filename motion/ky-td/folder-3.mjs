import { spec } from "./_td.mjs";
import goc, { truot } from "../ky/folder-3.mjs";
const DUR = 1060;
export default {
  y: "Bìa nén xuống rồi bung dài ra như ống lò xo, lưng nhô cao, mặt trước tụt sâu, người bìa nghiêng theo, rồi giật sập lại làm cả bìa nảy khỏi mặt bàn và đáp xuống bẹp nhẹ",
  spec: spec(DUR, {
    root: { o: "12 21.3333", r: "215L 0, 420G -7, 495L -7, 610F 0, 700O 3, 820F 0", ty: "610L 0, 700O -3, 820F 0", sy: "170O .84, 215L .84, 350O 1, 610L 1, 700O 1.04, 820F 1, 885O .88, 990G 1", sx: "170O 1.07, 215L 1.07, 350O 1, 610L 1, 700O .97, 820F 1, 885O 1.05, 990G 1" },
    ...truot(DUR, { len: "170O -.3, 215L -.3, 430G 5, 495L 5, 610F 0, 670O -.3, 820G 0", xuong: "170O -.3, 215L -.3, 420G 2.9, 495L 2.9, 610F 0, 670O -.3, 820G 0" }),
  }, { tron: true }),
  ve: goc.ve,
};
