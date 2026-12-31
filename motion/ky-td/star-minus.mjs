import { spec } from "./_td.mjs";
import goc, { goSao } from "../ky/star-minus.mjs";
const DUR = 950, G = 300, { bp } = goSao(DUR,
  { r: `${G}L 0, ${G + 45}L 18, ${G + 105}L 49, ${G + 165}L 71, ${G + 235}O 84, ${G + 375}G 68, ${G + 490}G 73, ${G + 580}G 72`, tx: `${G}L 0, ${G + 130}O -2.4, ${G + 170}L -2.4, ${G + 340}G .35, ${G + 460}G 0`, ty: `${G}L 0, ${G + 130}O -1.6, ${G + 170}L -1.6, ${G + 330}F .3, ${G + 460}G 0` },
  [[0, "L", 14.3333, 21], [170, "S", 19.8, 26], [205, "L", 19.8, 26], [G, "F", 11.6, 18.6], [G + 25, "L", 11.6, 18.6], [G + 165, "O", 18.6, 25], [G + 260, "L", 18.6, 25], [G + 450, "G", 14, 20.7], [G + 550, "G", 14.3333, 21]]);
export default {
  y: "Dấu trừ lùi hẳn ra ngoài lấy đà rồi phóng ngang gõ mạnh vào chân ngôi sao, sao bật tung lên quay đúng một nấc như bánh cóc rồi rơi về khựng vào khớp, dấu trừ dội văng lại rồi thong thả về chỗ",
  // Sao bật ra xa dấu trừ nên không cần cắt cụt chân.
  spec: spec(DUR, { ...bp, mui: { o: "18 18", tx: `1L 20, ${DUR - 1}L 20, ${DUR}L 0` } }, { tron: true }),
  ve: goc.ve,
};
