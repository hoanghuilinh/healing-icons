import { spec } from "./_td.mjs";
import goc, { HINH } from "../ky/arrow-to-corner-bottom-right.mjs";
import { tenVaoGoc } from "../ky/arrow-to-corner-bottom-left.mjs";
const DUR = 1250;
// Lúc ôm: mũi tên và góc xoay quanh cùng đỉnh góc (tam âm là tâm xoay nằm trước mũi), cùng mốc, nên khe giữa hai bên không đổi.
const DU = "400L 0, 515S 10, 655S -10, 770S 3, 850S 0";
export default {
  y: "Mũi tên nhào vào lòng góc khung, hai cạnh góc vòng lại ôm chặt rồi bế mũi tên đung đưa qua lại như ru, xong mở tung vòng tay thả mũi tên bay ra ngoài, mũi tên trượt về chỗ, hai cạnh khép về góc vuông",
  spec: spec(DUR, tenVaoGoc(DUR, HINH, {
    tam: (-20 / 3) * Math.SQRT2,
    ten: { mui: "140S -3.4, 165L -3.4, 320G 2.6, 800L 2.6, 930O -2.8, 980L -2.8, 1120S .4, 1220S 0", duoi: "140S -1.4, 170L -1.4, 350G 3.6, 800L 3.6, 950O -5.4, 990L -5.4, 1130S .4, 1220S 0", nghieng: DU, cup: "290L 0, 420S 12, 795L 12, 880O -8, 1060S 0" },
    goc: { xoay: DU, khep: "245L 0, 415S 17.5, 780L 17.5, 890O -12, 1030S 5, 1160S 0", di: "245L 0, 415S -.8, 780L -.8, 890O .6, 1040S -.4, 1160S 0" },
  }), { tron: true }),
  ve: goc.ve,
};
