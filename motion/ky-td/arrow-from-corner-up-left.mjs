import { spec } from "./_td.mjs";
import { hinhGoc, tenRoiGoc, veRoiGoc } from "../ky/arrow-from-corner-bottom-left.mjs";
import { TAY, VE } from "../ky/arrow-from-corner-up-left.mjs";
const HINH = hinhGoc(-1, -1, { toi: 19, khuc: 4 }), DUR = 1050;
export default {
  y: "Góc khung như cánh tay ném lao: ngả hẳn người ra sau mang theo mũi tên, rồi bước tới vung mạnh, mũi tên rời tay bay vút ra ngoài khung, thân rung như cây lao, góc khung xoè hai cạnh chờ sẵn, mũi tên rơi ngược về và bị hai cạnh chụp lấy, cả cụm giật lùi rồi mới yên",
  spec: spec(DUR, tenRoiGoc(DUR, HINH, {
    tam: TAY,
    ten: { mui: "210S -3.4, 245L -3.4, 325F .4, 430O 7.2, 520L 7.2, 660F -.4, 740O -2.8, 890S .5, 1000S 0", duoi: "210S -3.4, 245L -3.4, 330F -.4, 460O 2.5, 520L 2.5, 665F -.4, 740O -2.3, 890S .5, 1000S 0", nghieng: "210S 13, 245L 13, 341.667F .6, 450O -2, 530L -2, 660S 0", uon: "350L 0, 416.667S 8, 483.333S -5, 550S 5, 616.667S 0", cup: "325F 8, 450O 0, 660L 0, 740O 9, 890S -2, 1000S 0" },
    goc: { xoay: "210S 13, 245L 13, 355F -9, 450O -10, 640S 0", docKhep: "210S -5, 255L -5, 355S -9, 450O -5, 640S 0", khep: "450L 0, 640S -8, 655L -8, 740O 13, 890S -4, 1010S 0", ngangKhep: "210S 5, 255L 5, 440S -4, 640S 0", di: "210S -.8, 245L -.8, 430O 1.4, 640S .4, 655L .4, 750O -2.2, 900S .5, 1010S 0" },
  }), { tron: true }),
  ve: veRoiGoc(HINH, VE),
};
