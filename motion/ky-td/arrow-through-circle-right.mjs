import { spec } from "./_td.mjs";
import goc, { HINH, vongTheo } from "../ky/arrow-through-circle-right.mjs";
import { tenManh } from "../ky/arrow-down-to-line.mjs";
const DUR = 1150;
export default {
  y: "Mũi tên rút hẳn ra khỏi vòng lùi xa về bên trái, lao vút xuyên qua, vòng giãn căng cho đầu chui lọt rồi mắc lại ở đuôi, bị lôi tuột theo ra bên phải, rồi trượt ngược dọc thân về quá chỗ, dồn bẹp một cái và yên",
  spec: spec(DUR, {
    ...vongTheo(DUR, { tx: "92L 0, 185O 2.4, 390L 2.4, 530O 4.6, 620L 4.6, 860S -2, 1030S 0", sx: "335L 1, 385O 1.08, 470S .92, 560S 1.06, 700S 1, 800L 1, 880S .9, 1000S 1", sy: "335L 1, 385O 1.2, 480S .93, 570S 1.04, 700S 1, 800L 1, 880S 1.1, 1000S 1" }, "0L 1, 1L 1, 121L 1, 121.6L 0, 397L 0, 397.6L 1", tenManh(DUR, HINH, {
      mui: "240S -19.1, 285L -19.1, 420F 1.6, 470O 3.6, 590L 3.6, 830S -.8, 1000S 0", duoi: "240S -3.3, 300L -3.3, 450F 4, 510O 6, 600L 6, 840S -.8, 1010S 0", cup: "60L 0, 240S 5, 285L 5, 370F 14, 440O -6, 680S 0",
    })),
  }, { tron: true }),
  ve: goc.ve,
};
