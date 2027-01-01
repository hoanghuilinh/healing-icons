import { spec } from "./_td.mjs";
import { bepMui, hamMoc, tamGiac, vach } from "../ky/caret-down.mjs";
import goc, { T, VACH } from "../ky/caret-down-to-line.mjs";
const D = 980;
export default {
  y: "Tam giác nhấc vọt lên rồi bổ mũi xuống như mũi đục, mũi khựng lại và bẹp trên vạch, vạch võng thật sâu rồi bật ngược hất tung tam giác lên nghiêng người",
  spec: spec(D, {
    ...tamGiac(D, T, "t", { o: "12 14.843", r: "490L 0, 670S 10, 890G 0", ty: "200S -5.2, 335F 1.3, 383L 1.3, 495O 5, 520L 5, 715S -2.8, 940G 0" },
      bepMui({ sau: hamMoc("333L 0, 388O 2.3, 440L 2.3, 570S -.7, 720G 0", D), xoe: hamMoc("333L 0, 388O .8, 440L .8, 570S -.2, 720G 0", D) }), [332, 721]),
    ...vach(D, "v", VACH, 0, hamMoc("383L 0, 495O 3.8, 520L 3.8, 715S -1.9, 850S .4, 955G 0", D)),
  }, { tron: true }),
  ve: goc.ve,
};
