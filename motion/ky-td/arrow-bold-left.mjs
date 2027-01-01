import { spec } from "./_td.mjs";
import goc, { HINH, CO, nuaVong, quayDuoi } from "../ky/arrow-bold-left.mjs";
import { tenDam } from "../ky/arrow-bold-right-from-line.mjs";
const DUR = 1000;
const MUI = "190S -3.4, 215L -3.4, 400S 4.2, 520L 4, 810S -.6, 950S 0";
export default {
  y: "Mũi tên bơi như con cá: lùi lại vểnh đuôi lên cao, quẫy đuôi quật mạnh xuống phóng ra khỏi khung, quẫy ngược lên lượn thành đường sóng, rồi uốn mình trôi ngược về chỗ",
  spec: spec(DUR, {
    root: { o: "7 12", r: "190S -13, 215L -13, 370S 17, 530S -13, 690S 6, 830S 0", ty: "190S 1.6, 215L 1.6, 370S -2.2, 530S 2, 690S -.7, 830S 0" },
    ...quayDuoi(DUR, nuaVong(tenDam(DUR, HINH, {
      mui: MUI, duoi: "190S -1.2, 215L -1.2, 330S .6, 470S 5, 620S 3.2, 810S -.6, 950S 0", cup: "215L 0, 335S 1.5, 490S -.6, 690S 0",
    })), CO, "210S -13, 240L -13, 410S 14, 575S -13, 735S 7, 880S 0", MUI),
  }, { tron: true }),
  ve: goc.ve,
};
