import { spec } from "./_td.mjs";
import goc, { matCat } from "../ky/gem-sparkle.mjs";
export default {
  y: "Viên ngọc nghiêng sang trái cho chấm sáng bên trái loé, rồi được nhấc lên ngả hẳn sang phải, nếp cắt trượt theo, đốm lớn bên phải bị đẩy dạt ra loé bùng xoay một phần tư vòng, ngọc lắc về hạ xuống đứng yên",
  spec: spec(1000, {
    than: { o: "12 17", r: "195O -9, 255L -9, 465S 17, 540L 17, 745G -4, 910G 0", ty: "195O .5, 255L .5, 465S -1.8, 540L -1.8, 755G .4, 910G 0" },
    ...matCat("195O -1.3, 255L -1.3, 475S 2.2, 550L 2.2, 755G -.5, 910G 0", 0.39),
    cham: { o: "2.3333 3", s: "120O .65, 245O 1.7, 295L 1.7, 460G .8, 700G 1", tx: "120L 0, 245O -.6, 295L -.6, 480G 0" },
    lon: { o: "19.0437 3.6039", deu: 90, s: "195O .55, 345L .55, 530S 1.3, 590L 1.3, 770G .93, 910G 1", r: "195O -30, 335L -30, 580S 96, 770G 89, 910G 90", tx: "255L 0, 465S 4.2, 600L 4.2, 800G 0", ty: "255L 0, 465S -1.6, 600L -1.6, 800G 0" },
  }, { tron: true }),
  ve: goc.ve,
};
