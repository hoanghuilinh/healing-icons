import { spec } from "./_td.mjs";
import goc from "../ky/rows-offset-left.mjs";
const DUR = 1100;
export default {
  y: "Mũi tên ngoạm đầu dòng giữa rút tuột ra gần nửa như hộc tủ kéo hết cỡ, rồi húc trả nó vào đóng sầm, tủ rung mạnh làm hộc trên rồi hộc dưới lần lượt bật văng ra đẩy mũi tên lùi lại, cả hai tự trượt vào",
  spec: spec(DUR, {
    mui: { o: "2.3333 12", tx: "150S 2, 183.333L 2, 383.333G -4.4, 466.667L -4.4, 566.667F .2, 600S .6, 700O -3.4, 766.667L -3.4, 950S .5, 1050S 0" },
    h2: { o: "15.6667 12", tx: "183.333L 0, 383.333G -5.9, 433.333O -6.1, 466.667L -6.1, 583.333F 2.3, 716.667S -.6, 850S 0" },
    h1: { o: "15.6667 4.3333", tx: "200L 0, 383.333S .6, 566.667L .6, 600O 1.2, 700O -4.4, 750L -4.4, 900S .8, 1016.667S 0" },
    h3: { o: "15.6667 19.6667", tx: "233.333L 0, 416.667S .6, 583.333L .6, 616.667O 1.2, 766.667O -4.4, 816.667L -4.4, 966.667S .8, 1066.667S 0" },
  }),
  ve: goc.ve,
};
