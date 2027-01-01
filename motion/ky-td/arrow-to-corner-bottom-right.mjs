import { spec } from "./_td.mjs";
import goc, { HINH } from "../ky/arrow-to-corner-bottom-right.mjs";
import { tenVaoGoc } from "../ky/arrow-to-corner-bottom-left.mjs";
const DUR = 1200;
// Lúc ôm: mũi tên và góc xoay quanh cùng đỉnh góc (tam âm là tâm xoay nằm trước mũi), cùng mốc, nên khe giữa hai bên không đổi.
const DU = "380L 0, 480S 10, 605S -10, 700S 3, 770S 0";
export default {
  y: "Mũi tên nhào vào lòng góc khung, hai cạnh góc vòng lại ôm chặt rồi bế mũi tên đung đưa qua lại như ru, xong mở tung vòng tay thả mũi tên bay ra ngoài, mũi tên trượt về chỗ, hai cạnh khép về góc vuông",
  spec: spec(DUR, tenVaoGoc(DUR, HINH, {
    tam: (-20 / 3) * Math.SQRT2,
    ten: { mui: "140S -2.6, 165L -2.6, 320G 2.6, 725L 2.6, 850O -1.6, 900L -1.6, 1060S .4, 1170S 0", duoi: "140S -1.4, 170L -1.4, 350G 3.6, 725L 3.6, 865O -4.6, 905L -4.6, 1070S .4, 1170S 0", nghieng: DU, cup: "290L 0, 410S 12, 720L 12, 805O -8, 1000S 0" },
    goc: { xoay: DU, khep: "245L 0, 415S 17.5, 705L 17.5, 815O -8, 965S 4, 1110S 0", di: "245L 0, 415S -.8, 705L -.8, 815O .4, 970S -.3, 1110S 0" },
  }), { tron: true }),
  ve: goc.ve,
};
