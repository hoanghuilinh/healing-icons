import { spec } from "./_td.mjs";
import goc, { XUONG, LEN, thanNoi } from "../ky/arrows-filter.mjs";
import { haiMuiTen } from "../ky/arrows-expand-x.mjs";
const DUR = 1150;
export default {
  y: "Hai mũi tên chơi bập bênh: bên trái nhổm cao rồi giáng cộp xuống đất lún người, hất bên phải bắn tung khỏi ván bay quá khung, lơ lửng một nhịp, rơi phịch về thì tới lượt bên trái bị bẩy nẩy lên, rồi ván chao nhẹ và cân bằng",
  spec: spec(DUR, thanNoi(haiMuiTen(DUR, XUONG, LEN, {
    mui: "150S -3.4, 166.67L -3.4, 266.67F 4, 283.33L 4, 566.67L 4, 666.67G -2.6, 700O -3, 900S 1, 1083.33S 0", duoi: "150S -3, 166.67L -3, 266.67F 4, 316.67O 7, 400S 4, 566.67L 4, 683.33G -2.4, 716.67O -2.8, 900S 1, 1083.33S 0",
    nghieng: "150S 7, 166.67L 7, 266.67F -10, 283.33L -10, 566.67L -10, 683.33G 8, 716.67O 9, 900S -2.5, 1083.33S 0", cup: "166.67L 0, 250F 8, 300O -14, 420S 0",
  }, {
    mui: "150S -2.6, 183.33L -2.6, 283.33F 3.2, 366.67O 7.2, 433.33S 7, 583.33F -1.4, 633.33O -2.4, 866.67S .9, 1083.33S 0", duoi: "150S -3, 200L -3, 300F 3, 400O 7, 450S 6.8, 583.33F -2, 633.33O -4, 716.67S -2, 866.67S .9, 1083.33S 0",
    nghieng: "150S 7, 183.33L 7, 283.33F -8, 400O -14, 583.33S 0, 683.33S 6, 900S -2, 1083.33S 0", cup: "183.33L 0, 283.33F 12, 400O -9, 560F 6, 633.33O -8, 780S 0",
  }), ["a", "b"], XUONG.H.toi), { tron: true }),
  ve: goc.ve,
};
