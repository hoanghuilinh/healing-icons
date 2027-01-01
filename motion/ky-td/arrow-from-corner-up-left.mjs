import { spec } from "./_td.mjs";
import { hinhGoc, tenRoiGoc, veRoiGoc } from "../ky/arrow-from-corner-bottom-left.mjs";
import { TAY, VE } from "../ky/arrow-from-corner-up-left.mjs";
const HINH = hinhGoc(-1, -1, { toi: 19, khuc: 4 }), DUR = 1000;
export default {
  y: "Góc khung như cánh tay ném lao: ngả hẳn người ra sau mang theo mũi tên, rồi bước tới vung mạnh, mũi tên rời tay bay vút ra ngoài khung, thân rung bần bật như cây lao, cạnh đứng quật theo hết đà rồi cả góc ngả về",
  spec: spec(DUR, tenRoiGoc(DUR, HINH, {
    tam: TAY,
    ten: { mui: "230S -3.4, 270L -3.4, 350F .4, 460O 7.4, 590L 7.4, 800S -1, 960S 0", duoi: "230S -3.4, 270L -3.4, 355F -.4, 490O 3.8, 600L 3.8, 800S -1, 960S 0", nghieng: "230S 13, 270L 13, 366.667F .6, 480O -2, 590L -2, 790S 1, 950S 0", uon: "366.667L 0, 433.333S 10, 500S -11, 566.667S 9, 633.333S -6, 700S 0", cup: "350F 8, 480O 0" },
    goc: { xoay: "230S 13, 270L 13, 380F -9, 480O -14, 570L -11, 740S 4, 860S -1.5, 970S 0", docKhep: "230S -5, 280L -5, 380S -9, 490O 7, 690S -5, 820S 2, 960S 0", ngangKhep: "230S 5, 280L 5, 470S -4, 680S 0", di: "230S -.8, 270L -.8, 460O 3, 680S -.5, 860S 0" },
  }), { tron: true }),
  ve: veRoiGoc(HINH, VE),
};
