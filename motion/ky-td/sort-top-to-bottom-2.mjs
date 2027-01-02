import { omCua, veCua } from "../ky/sort-top-to-bottom-2.mjs";
const B = omCua(1100, {
  s: "3L 0, 14S -13.5, 16L -13.5, 29S 3.6, 32L 3.6, 42S -1.4, 47L -1.4, 61S 0", phinh: "3L 0, 13S -1.8, 16L -1.8, 27S 3.7, 32L 3.7, 42S -1.2, 51S .3, 61S 0", cho: "12S 0, 15L 0, 25S 1, 41L 1, 51S 0", cua: "3L 0, 8S 2.9, 27L 2.9, 38S 0", canh: "1L 0",
  giua: "1L 0, 9S -2.8, 18L -2.8, 28S 3.6, 31L 3.6, 42S -1.4, 52S .5, 62S 0", gach: { tx: "26L 0, 31O -4.2, 36L -4.2, 48S .4, 59S 0" },
}, 0.6, 0.2);
export default {
  y: "Xe mất phanh: mũi lùi cao rồi lao hết tốc lực qua cua, vách văng phình hẳn ra ngoài khung kéo dòng giữa vọt theo, mũi húc thẳng mẩu gạch trượt văng ra mép trái, vách quật ngược vào trong lôi mũi lùi lại, gạch lăn về chỗ",
  spec: B.spec, ve: veCua(B.nac),
};
