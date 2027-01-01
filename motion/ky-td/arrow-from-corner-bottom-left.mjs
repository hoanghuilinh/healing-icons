import { spec } from "./_td.mjs";
import goc, { HINH, tenRoiGoc } from "../ky/arrow-from-corner-bottom-left.mjs";
const DUR = 1000;
export default {
  y: "Góc khung bóp thử một cái, mũi tên trượt nhẹ ra, góc dồn tới kẹp thật mạnh, mũi tên dồn ngắn giãy qua giãy lại trong kẽ, rồi tuột bắn vọt ra ngoài khung, góc khung bị bật ngửa ra sau, lắc về",
  spec: spec(DUR, tenRoiGoc(DUR, HINH, {
    tam: 7,
    ten: { mui: "130S -1.7, 200S -.6, 320S -3.4, 395L -3.5, 500O 7.4, 600L 7.4, 800S -1, 960S 0", duoi: "130S -.9, 200S -.4, 320S -.6, 395L -.6, 550O 1.7, 610L 1.7, 800S -.8, 960S 0", nghieng: "200L 0, 270S 5, 335S -4, 395S 2, 440O 0", cup: "320S 3, 395L 3, 440O 13, 590S -4, 800S 2, 960S 0" },
    goc: { di: "130S 1.8, 200S .6, 320S 3.2, 405L 3.5, 520O -1.6, 670S 1.2, 810S -.5, 950S 0", khep: "130S 8, 200S 2, 320S 10, 405L 11, 520O -10, 660S 8, 800S -3, 940S 0", xoay: "405L 0, 520O 7, 670S -4, 810S 1.5, 940S 0" },
  }), { tron: true }),
  ve: goc.ve,
};
