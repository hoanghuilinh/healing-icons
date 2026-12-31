import { spec } from "./_td.mjs";
import goc from "../ky/window-heart.mjs";
import { chamNhay } from "../ky/window-download.mjs";
const DUR = 900, T = 215;
export default {
  y: "Tim lùi ra bóp nhỏ rồi đập thình thịch hai nhịp bung lớn, nhịp mạnh dội cả cửa sổ văng thụt về góc trên bên trái và làm chấm trái nháy, cửa sổ bật ra lại, nhịp nhẹ dội thêm một cái và làm chấm phải nháy",
  spec: spec(DUR, {
    khung: { o: "2.3333 3.6667", s: `${T}L 1, ${T + 110}O .87, ${T + 250}G 1.03, ${T + 285}L 1.03, ${T + 385}O .93, ${T + 550}G 1`, r: `${T}L 0, ${T + 110}O -4.5, ${T + 250}G 1.2, ${T + 285}L 1.2, ${T + 385}O -2, ${T + 550}G 0`, tx: `${T}L 0, ${T + 110}O -1.6, ${T + 250}G .3, ${T + 285}L .3, ${T + 385}O -.9, ${T + 550}G 0`, ty: `${T}L 0, ${T + 110}O -1.3, ${T + 250}G .3, ${T + 285}L .3, ${T + 385}O -.8, ${T + 550}G 0` },
    ...chamNhay(T + 10, T + 295),
    dau: {
      o: "18.6667 19.1333", sx: `155S .86, 185L .86, ${T + 110}O 1.24, ${T + 250}G .92, ${T + 280}L .92, ${T + 380}O 1.14, ${T + 545}G 1`, sy: `155S .8, 185L .8, ${T + 110}O 1.24, ${T + 250}G .89, ${T + 280}L .89, ${T + 380}O 1.14, ${T + 545}G 1`,
      r: `155S -14, 185L -14, ${T + 110}O 8, ${T + 250}G -3, ${T + 380}O 3, ${T + 545}G 0`, tx: `155S 1.2, 185L 1.2, ${T + 110}O -.3, ${T + 250}G .3, ${T + 380}O 0`, ty: `155S 1, 185L 1, ${T + 110}O -.4, ${T + 250}G .3, ${T + 380}O 0`,
    },
  }, { tron: true }),
  ve: goc.ve,
};
