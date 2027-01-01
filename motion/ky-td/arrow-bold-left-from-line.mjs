import { spec } from "./_td.mjs";
import goc, { HINH } from "../ky/arrow-bold-left-from-line.mjs";
import { nuaVong, theo } from "../ky/arrow-bold-left.mjs";
import { tenDam, vachCong } from "../ky/arrow-bold-right-from-line.mjs";
const DUR = 980;
export default {
  y: "Vạch lùi hẳn ra ngoài khung ngả ngửa như cái vợt giơ cao, mũi tên rụt đầu chờ đòn, vợt vung một cú vào đuôi đánh mũi tên bay khỏi khung chao đảo, vạch vung quá đà chạy theo rồi lắc lư về đứng thẳng",
  spec: spec(DUR, {
    ...nuaVong({
      ...theo(tenDam(DUR, HINH, {
        mui: "230S -2.8, 325L -2.8, 375F -.4, 475O 4, 545L 3.9, 800S -.6, 930S 0", duoi: "330L 0, 390O 2.4, 490S 4.9, 545L 4.5, 800S -.6, 930S 0", cup: "350L 0, 420S 1.6, 570S -.4, 740S 0", xoe: "230S .7, 350L .7, 440S -.4, 620S 0",
      }), "ca", { o: "12 12", r: "230S 3, 330L 3, 445S -13, 570S 8, 700S -4, 820S 0" }),
      ...vachCong(DUR, HINH, { di: "220S -2.7, 255L -2.7, 330F 2.65, 385O 3, 490S 3.5, 540L 3.5, 770S -.5, 860S 0", vong: "255L 0, 318S -.3, 390S .4, 500S 0", lac: "220S 43, 250L 43, 335F 0, 470S -32, 510L -31, 670S 12, 800S -5, 910S 0" }),
    }),
  }, { tron: true }),
  ve: goc.ve,
};
