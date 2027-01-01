import { spec } from "./_td.mjs";
import goc, { DUOI, TREN } from "../ky/chevron-expand-y.mjs";
import { nhipGoc } from "../ky/chevron-down.mjs";
const DUR = 900;
export default {
  y: "Hai dấu bị ép vào nhau thành hai lá nhíp úp mặt, nén giữ một nhịp rồi bắn vọt ra khỏi khung, cánh khép nhọn như lao, rồi rơi về chỗ",
  spec: spec(DUR, {
    ...nhipGoc("t", TREN, { tien: "210S -4.05, 290L -4.2, 420O 5.6, 490L 5.6, 690G -.6, 850G 0", m: "210S 36, 290L 38, 415S -18, 510L -16, 710G 5, 860G 0", c: "210S -34, 290L -36, 430S 14, 550S -8, 720G 0" }, DUR),
    ...nhipGoc("d", DUOI, { tien: "210S -4.05, 325L -4.2, 455O 5.6, 520L 5.6, 715G -.6, 870G 0", m: "210S 36, 325L 38, 450S -18, 540L -16, 735G 5, 880G 0", c: "210S -34, 325L -36, 465S 14, 585S -8, 750G 0" }, DUR),
  }, { tron: true }),
  ve: goc.ve,
};
