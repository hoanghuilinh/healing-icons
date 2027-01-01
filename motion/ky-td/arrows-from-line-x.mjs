import { spec } from "./_td.mjs";
import { TRAI, PHAI, TO, VACH as V, veQuanh, veVach } from "../ky/arrows-from-line-x.mjs";
import { haiMuiTen } from "../ky/arrows-expand-x.mjs";
import { vachVong } from "../ky/arrow-down-to-line.mjs";
// Cong sâu hơn bản trong khung nên chia nhiều khúc hơn cho khỏi lộ góc gãy.
const DUR = 1150, VACH = { ...V, khuc: 8 };
export default {
  y: "Vạch như dây đàn bị gảy: kéo oằn hẳn sang trái ép mũi trái lại, buông ra thì quật sang phải bắn mũi phải vọt khỏi khung, dội về trái bắn nốt mũi trái, cả dây chao nghiêng ngân mãi rồi hai mũi trôi về",
  spec: spec(DUR, {
    ...haiMuiTen(DUR, TRAI, PHAI, {
      mui: "166.67S -.5, 200L -.5, 283.33S -1.6, 300L -1.6, 400F 3.6, 466.67O 4.7, 583.33L 4.7, 866.67S -.7, 1083.33S 0", duoi: "166.67S 1.55, 183.33L 1.55, 250S .2, 300F .5, 383.33F 1.3, 466.67O 2, 600L 2, 866.67S -.5, 1083.33S 0",
      cup: "166.67S -8, 300L -6, 400F 13, 483.33O -10, 650S -2, 866.67S 3, 1083.33S 0",
    }, {
      mui: "166.67S -2.4, 183.33L -2.4, 283.33F 3.4, 350O 4.7, 483.33L 4.7, 800S -.7, 1033.33S 0", duoi: "166.67S -.8, 183.33L -.8, 250S 1, 333.33S 1.1, 450S 1.75, 500L 1.75, 800S -.5, 1033.33S 0",
      cup: "166.67S -6, 183.33L -6, 300F 13, 383.33O -10, 550S -2, 800S 3, 1033.33S 0",
    }),
    ...vachVong(DUR, VACH, { vong: "166.67S 2.3, 183.33L 2.3, 250S -1.8, 316.67S 1.15, 383.33S -.65, 450S .5, 516.67S -.25, 583.33S .25, 650S -.15, 716.67S .1, 783.33S 0", lac: "183.33L 0, 266.67S 4, 383.33S -4, 500S 3, 616.67S -2, 733.33S 1, 850S 0" }),
  }, { tron: true }),
  ve: veQuanh(TRAI, PHAI, (c) => veVach(VACH, c), TO),
};
