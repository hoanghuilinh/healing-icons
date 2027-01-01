import { spec } from "./_td.mjs";
import goc, { muiDam, dauHo } from "../ky/arrows-bold-opposite-direction.mjs";
import { yenNghi } from "../ky/arrow-trend-down.mjs";
const DUR = 1100, MUI_S = "200S -3.2, 265L -3.2, 385F 3.6, 430O 4, 520L 4, 700S -.7, 870S .2, 990S 0";
export default {
  y: "Hai mũi trườn lùi, né nhau mỗi mũi một làn, rồi sáp lại lướt sát vụt qua nhau, mũi trước đè mũi sau, tách hẳn ra ngoài khung hai phía, hở trọn cả mũi sau, chúi đầu hãm lại rồi trượt về, mũi trước lại đè lên mũi sau",
  spec: spec(DUR, {
    yen: yenNghi(DUR),
    ...muiDam(DUR, "f", {
      mui: "200S -5, 220L -5, 345F 3.6, 390O 4, 490L 4, 670S -.8, 840S .2, 970S 0", duoi: "200S -2.2, 260L -2.2, 385F 4.6, 430O 5.2, 500S 4.6, 690S -.7, 860S .2, 980S 0",
      lech: "200S -2, 230L -2, 345S .5, 430S 0", nghieng: "200S -7, 220L -7, 345S 0, 410O 6, 490L 6, 670S -2, 840S 0",
    }),
    ...muiDam(DUR, "s", {
      mui: MUI_S, duoi: "200S -2.8, 300L -2.8, 425F 4.6, 470O 5.2, 535S 4.6, 720S -.6, 890S .2, 1000S 0",
      lech: "200S -2, 270L -2, 385S .5, 470S 0", nghieng: "200S 5, 265L 5, 385S 0, 450O 6, 520L 6, 700S -2, 870S 0",
    }), ...dauHo(DUR, MUI_S, "90S 1, 760L 1, 950S 0", [90, 760]),
  }, { tron: true }),
  ve: goc.ve,
};
