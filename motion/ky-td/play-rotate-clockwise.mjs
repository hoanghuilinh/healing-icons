import { spec } from "./_td.mjs";
import goc, { vongNganh, quay, daoNut, MUI } from "../ky/play-rotate-clockwise.mjs";
// Cào đĩa: nút dính chặt mặt đĩa nên cùng mốc với vòng tới lúc buông tay (466,667 ms).
const DUR = 1200, TAY = "166.667S -19, 300S 15, 433.333S -19, 466.667L -19", CAO = [[0, 166.667, 0, -19, 50, 50], [166.667, 300, -19, 15, 50, 50], [300, 433.333, 15, -19, 50, 50]];
export default {
  y: "Cào đĩa: cả vòng và nút bị tay kéo giật lùi, đẩy tới, rồi kéo lùi lần nữa, buông ra thì vòng quay vù trọn một vòng và văng nở rộng ra ngoài, nút bị cuốn theo rồi trượt lại, vòng thu về khít chỗ",
  spec: spec(DUR, {
    ...vongNganh(DUR, {
      vong: { r: quay(DUR, [...CAO, [466.667, 866.667, -19, 364, 50, 83], [866.667, 983.333, 364, 360, 50, 50]]), s: "466.667L 1, 633.333S 1.14, 766.667L 1.14, 950S .985, 1066.667S 1" },
      cung: { ca: { mui: MUI, rut: "466.667L 0, 566.667S .1, 700L .1, 866.667S 0" } },
    }),
    phat: { o: "12 12", r: `${TAY}, 633.333S 18, 716.667L 18, 900S -12, 1033.333S 4, 1133.333S 0`, s: "466.667L 1, 633.333S 1.12, 766.667L 1.12, 950S .97, 1066.667S 1", ...daoNut(DUR, 516.667, 850, 2.6) },
  }, { tron: true }),
  ve: goc.ve,
};
