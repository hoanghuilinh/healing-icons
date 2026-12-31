import { spec } from "./_td.mjs";
import goc, { datTru } from "../ky/database-cloud.mjs";
const DUR = 1000;
// Vành chỉ rút lúc mây ập tới, trụ dạt đi rồi thì vươn ra lại.
const rut = (d) => ({ d: `200L 0, 345S ${d}, 400L ${d}, 480G ${d / 3}, 660G 0` });
export default {
  y: "Mây bẹp xuống dạt ra xa lấy đà, lướt ngang thật dài ập vào trụ, cả trụ bị xô trượt hẳn sang trái, mặt đĩa trên đi trễ một chút, trụ trượt về quá một chút rồi đứng yên, mây dội ra bồng bềnh trôi về chỗ",
  spec: spec(DUR, {
    dau: {
      o: "18 22.6667", tx: "165O 2, 190L 2, 370S -2.8, 455L -2.8, 670G 1.2, 860G 0", ty: "165O .4, 190L .4, 370S -1, 455L -1, 670G -.4, 860G 0",
      k: "165O -6, 190L -6, 370S 3, 455L 3, 670G -4, 860G 0", sx: "165O 1.08, 190L 1.08, 370S 1.05, 455L 1.05, 670G 1.02, 860G 1", sy: "165O .84, 190L .84, 370S 1, 455L 1, 670G .97, 860G 1",
    },
    ...datTru(DUR, "325L 0, 460S -2.8, 505L -2.8, 700G .8, 860G 0", "345L 0, 480S -3, 525L -3, 725G .9333, 880G 0", { day: rut(0.24), giua: rut(0.28) }),
  }, { tron: true }),
  ve: goc.ve,
};
