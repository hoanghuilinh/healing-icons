import { spec } from "./_td.mjs";
import goc, { lanTen } from "../ky/msg-forward.mjs";
const DUR = 960;
export default {
  y: "Bong bóng lăn lùi hẳn sang trái kéo mũi tên rụt lại, rồi lăn vút sang phải như bánh xe, mũi tên vẫn nằm ngang phóng dài ra trước, cán uốn theo vành lăn, phanh lại rồi lăn về chỗ",
  spec: spec(DUR, lanTen(DUR, {
    than: { r: "190S -14, 215L -14, 450S 27, 510L 27, 710G -8, 890G 0", tx: "190S -3, 215L -3, 450S 3.5, 510L 3.5, 710G -.9, 890G 0" },
    mui: "205S -4, 230L -4, 470S 7.2, 525L 7.2, 725G -1.5, 900G 0",
  }), { tron: true }),
  ve: goc.ve,
};
