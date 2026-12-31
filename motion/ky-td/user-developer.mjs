import { spec } from "./_td.mjs";
import goc, { go, KINH, DAU_, RUT } from "../ky/user-developer.mjs";
export default {
  y: "Gõ máy hai nhịp, mỗi nhịp kính tụt một nấc xuống mũi, rồi kính được đẩy phắt lên, hai dấu ngoặc bắn vọt ra hai bên, dấu chấm nhảy lên như vừa tìm ra lời giải, máy nảy khỏi bàn",
  spec: spec(960, {
    ...go(1.6),
    lap: { o: "15.6667 22.6667", ty: "60O -.6, 110F .7, 175O -.6, 235F .8, 330G .4, 385L .4, 505O -1.1, 535L -1.1, 650F 0, 700O .4, 830G 0", r: "60O -1.2, 110F 0, 175O -1.5, 235F 0, 385L 0, 505O 3, 535L 3, 650F 0" },
    kinh: { up: "dau", ...KINH },
    dau: { ...DAU_, r: "108L 0, 290G 6, 335L 6, 470O -9, 530L -9, 700G 2, 860G 0" }, ...RUT,
    trai: { o: "1.8333 12", s: "270G .75, 385L .75, 510O 1.2, 560L 1.2, 730G .97, 870G 1", tx: "270G 1.2, 385L 1.2, 510O -3, 560L -3, 730G .3, 870G 0", ty: "270G .3, 385L .3, 510O 0", r: "385L 0, 510O -10, 560L -10, 730G 2, 870G 0" },
    phai: { o: "21.8333 10", s: "270G .75, 385L .75, 510O 1.2, 560L 1.2, 730G .97, 870G 1", tx: "270G .5, 385L .5, 510O 2.9, 560L 2.9, 730G -.3, 870G 0", ty: "270G .5, 385L .5, 510O -.8, 560L -.8, 730G 0", r: "385L 0, 510O -10, 560L -10, 730G 2, 870G 0" },
    cham: { o: "19 3", ty: "270G .4, 400L .4, 520O -3.8, 560L -3.8, 740F 0", s: "270G .8, 400L .8, 520O 1.5, 560L 1.5, 740G 1", tx: "400L 0, 520O 1.4, 560L 1.4, 740G 0" },
  }, { tron: true }),
  ve: goc.ve,
};
