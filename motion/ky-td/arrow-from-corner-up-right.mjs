import { spec } from "./_td.mjs";
import goc, { HINH } from "../ky/arrow-from-corner-up-right.mjs";
import { tenRoiGoc } from "../ky/arrow-from-corner-bottom-left.mjs";
const DUR = 950;
export default {
  y: "Mũi tên vọt tuốt ra ngoài góc trên phải, khoảng trống hút cả góc khung nhảy chồm theo, hai cạnh đớp hai cái như hàm cá mà hụt, mũi tên lao về hích góc khung văng lùi, hai cạnh toạc rộng rồi khép lại",
  spec: spec(DUR, tenRoiGoc(DUR, HINH, {
    ten: { mui: "110S -2.4, 130L -2.4, 255O 8, 490L 8, 680S -1.4, 810S .4, 930S 0", duoi: "110S -1.2, 140L -1.2, 350O 3.2, 490L 3.2, 680S -1.6, 810S .4, 930S 0", cup: "110S -5, 130L -5, 230O 13, 400S 0, 600S 5, 760S 0" },
    goc: { khep: "145L 0, 345F 20, 410O 9, 480F 19, 515L 19, 690S -11, 810S 4, 930S 0", di: "145L 0, 345F 4.6, 515L 4.6, 690S -2.6, 810S .8, 930S 0" },
  }), { tron: true }),
  ve: goc.ve,
};
