import { spec } from "./_td.mjs";
import { bepMui, hamMoc, tamGiac, vach } from "../ky/caret-down.mjs";
import goc, { T, VACH } from "../ky/caret-down-from-line.mjs";
const D = 1000;
export default {
  y: "Tam giác treo dưới vạch văng mạnh như quả lắc, trĩu nặng kéo vạch võng sâu làm chính nó căng dài, rồi rứt ra rơi tõm xuống thật xa, vạch được thả bật vồng lên",
  spec: spec(D, {
    ...tamGiac(D, T, "t", { o: "12 3.667", r: "140S -9, 320S 13, 440S 3, 550S -6, 760S 1.5, 920G 0", tx: "140S 1, 320S -2, 440S -.8, 550S .8, 760S 0", ty: "140S .3, 320S 1.3, 430S 2.8, 455L 2.8, 560F 5.9, 605L 5.9, 820S -.7, 960G 0" },
      bepMui({ sau: hamMoc("455L 0, 560F 1.1, 600L 1.1, 740S 0", D), xoe: hamMoc("340L 0, 445S -.4, 455L -.4, 560F .5, 600L .5, 740S 0", D), mui: hamMoc("340L 0, 445S -1.3, 455L -1.3, 560F 0", D) }), [339, 741]),
    ...vach(D, "v", VACH, 0, hamMoc("200L 0, 442S 3, 455L 3, 575S -2.9, 735S .8, 880G 0", D)),
  }, { tron: true }),
  ve: goc.ve,
};
