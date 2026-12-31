import { spec } from "./_td.mjs";
import goc, { chi } from "../ky/child.mjs";
const T1 = "150O -34, 185L -34, 350S 30, 465G 2, 585O 28, 780G -5, 930G 0";
export default {
  y: "Em bé đòi bế: khuỵu xuống hai tay buông thấp, rồi nhảy bật khỏi đất, tay vung thẳng lên trời, hai chân giãy đạp so le trên không, rơi xuống chùng gối và đứng yên",
  spec: spec(1000, {
    root: { o: "12 22.6667", ty: "150O 1.1, 200L 1.1, 390O -3.6, 520L -3.4, 680F .3, 740O .8, 880G 0" },
    than: { o: "12 13", r: "200L 0, 355O 9, 395L 9, 540S -9, 580L -9, 760G 1.5, 900G 0" },
    ...chi(T1, "150O 8, 200L 8, 350O 46, 395L 46, 540G -8, 680L 0, 745O 9, 890G 0", "150O 8, 200L 8, 330G -8, 390L -8, 535O 46, 575L 46, 690G 0, 750O 9, 890G 0"),
    dau: { o: "12 3.6667", up: "than", tx: "200L 0, 365O -.3, 405L -.3, 550S .3, 590L .3, 770G 0", ty: "150O .4, 200L .4, 360O -.6, 520L -.6, 680G 0, 760O .5, 900G 0" },
  }, { tron: true }),
  ve: goc.ve,
};
