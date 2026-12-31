import { spec } from "./_td.mjs";
import goc from "../ky/database-cloud.mjs";
import { songTru } from "../ky/database-check.mjs";
import { GIAN } from "./database-check.mjs";
const DUR = 1000, TOI = 370;
// Vành chỉ rút nhẹ lúc mây ép vào.
const rut = (d) => ({ d: `190L 0, ${TOI}G ${d}, ${TOI + 40}L ${d}, ${TOI + 200}G 0` });
export default {
  y: "Mây bẹp xuống dạt ra xa lấy đà, phồng lên trôi ngang thật dài ập vào trụ, ba tầng bị thổi giãn tung như đàn xếp rồi sập khít xuống lần lượt, mây dội ra, bồng bềnh trôi về chỗ",
  spec: spec(DUR, {
    dau: {
      o: "18 22.6667", tx: `170O 2, 190L 2, ${TOI}G -1.2, ${TOI + 40}L -1.2, 640G 1.4, 850G 0`, ty: `170O .6, 190L .6, ${TOI + 90}S -1.6, 655G 0`,
      k: `170O 7, 190L 7, 300G -8, ${TOI + 20}G 9, ${TOI + 40}L 9, 640G -5, 850G 0`, sx: `170O 1.08, 190L 1.08, ${TOI}G .97, ${TOI + 40}L .97, 640G 1.02, 850G 1`, sy: `170O .82, 190L .82, ${TOI + 90}S 1.08, 640G .96, 850G 1`,
    },
    ...songTru(DUR, 300, GIAN, { day: rut(0.15), giua: rut(0.12) }),
  }, { tron: true }),
  ve: goc.ve,
};
