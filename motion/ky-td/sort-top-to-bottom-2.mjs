import { omCua, veCua } from "../ky/sort-top-to-bottom-2.mjs";
const B = omCua(1100, {
  s: "11S -13.5, 13L -13.5, 22S 3.6, 27L 3.6, 38S -1.4, 43L -1.4, 58S 0", phinh: "10S -1.8, 13L -1.8, 21S 3.7, 27L 3.7, 38S -1.2, 48S .3, 58S 0", cho: "10S 0, 13L 0, 21S 1, 38L 1, 48S 0", canh: "1L 0, 54L 0",
  giua: "1L 0, 8S -2.8, 15L -2.8, 24S 3.6, 28L 3.6, 39S -1.4, 49S .5, 59S 0", gach: { tx: "19.5L 0, 24O -4.2, 32L -4.2, 45S .4, 56S 0" },
}, 0.6, 0.2);
export default {
  y: "Xe mất phanh: mũi lùi cao rồi lao hết tốc lực qua cua, vách văng phình hẳn ra ngoài khung kéo dòng giữa vọt theo, mũi húc thẳng mẩu gạch trượt văng ra mép trái, vách quật ngược vào trong lôi mũi lùi lại, gạch lăn về chỗ",
  spec: B.spec, ve: veCua(B.nac),
};
