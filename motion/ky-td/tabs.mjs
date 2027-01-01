import { spec } from "./_td.mjs";
import goc from "../ky/tabs.mjs";
import { the } from "../ky/tabs-plus.mjs";
const DUR = 960;
export default {
  y: "Thẻ giữa rồi thẻ phải bị nhấn thụt sau cửa sổ và bật vọt lên cao lần lượt như hai phím đàn, cửa sổ dập nghiêng theo từng phím",
  spec: spec(DUR, {
    than: { o: "6 20.3333", ty: "150O 1.2, 240G .2, 350O 2.2, 385L 2.2, 560O -1, 760G .25, 910G 0", r: "150O 1.8, 240G .4, 350O 5.5, 385L 5.5, 560O -2.5, 760G .6, 910G 0" },
    ...the(DUR, "150O 1.6, 185L 1.6, 345O -3.8, 395L -3.8, 590G .6, 760G 0", "190L 0, 350O 1.6, 385L 1.6, 555O -4.2, 605L -4.2, 780G .6, 920G 0"),
  }, { tron: true }),
  ve: goc.ve,
};
