import { spec } from "./_td.mjs";
import goc from "../ky/people-roof-2.mjs";
export default {
  y: "Người lớn chồm hẳn sang ôm người bé, người bé rúc sâu xuống tựa vào, mái nhà ngả rộng theo che cho cả hai, ống khói nhún trễ, rồi tất cả thẳng lại",
  spec: spec(980, {
    dau1: { o: "7.6667 11.6667", tx: "130O -1.4, 390G 2.5, 590L 2.5, 800G -.4, 920G 0", ty: "130O 0, 390G 0, 590L 0, 800G 0" },
    vai1: { o: "2.4267 22.6667", ty: "130L 0, 390G 1.2, 590L 1.2, 800G 0", sx: "130O .94, 390G 1.16, 590L 1.16, 800G .98, 920G 1", k: "130O 4, 390G -13, 590L -13, 800G 1.5, 920G 0" },
    dau2: { o: "17.3333 12.6667", tx: "170L 0, 270O .8, 460G .2, 600L .2, 820G .2, 940G 0", ty: "170L 0, 270O .1, 460G 2, 600L 2, 820G -.4, 940G 0" },
    vai2: { o: "17.3333 22.6667", ty: "130L 0, 390G 1.2, 590L 1.2, 800G 0", sy: "170L 1, 460G .84, 600L .84, 820G 1.04, 940G 1", k: "170L 0, 460G 6, 600L 6, 820G 0" },
    mai: { o: "12 7.3333", r: "130O -4, 440G 11, 600L 11, 820G -1.5, 940G 0", ty: "130O -.4, 440G .4, 600L .4, 820G 0" },
    khoi: { o: "18.3333 5", up: "mai", ty: "130O .35, 300G -.9, 470G .4, 600G 0, 730G .4, 900G 0" },
  }),
  ve: goc.ve,
};
