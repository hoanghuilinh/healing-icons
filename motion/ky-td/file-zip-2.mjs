import { spec } from "./_td.mjs";
import goc, { rangChay } from "../ky/file-zip-2.mjs";
import { gap } from "../ky/file.mjs";
export default {
  y: "Tờ giấy lùn xuống rồi vươn cao, bốn răng cài so le chạy vọt lên dọc trang, rồi rơi xuống cài khớp lần lượt từ dưới lên, mỗi răng khớp là giấy bị siết hẹp và nhổm cao thêm một nấc, khoá xong thì giấy rơi về phồng ra",
  spec: spec(1020, {
    than: {
      o: "12 22.6667", ty: "300L 0, 445L 0, 490O -.5, 510L -.5, 555O -1, 575L -1, 620O -1.5, 640L -1.5, 690O -2, 720L -2, 820F 0",
      sy: "115S .9, 330O 1.06, 440L 1.06, 690G 1.08, 720L 1.08, 820F 1, 875O .93, 985G 1", sx: "115S 1.06, 330O .97, 445L .97, 490O .93, 510L .93, 555O .89, 575L .89, 620O .85, 640L .85, 690O .81, 720L .81, 820F 1, 875O 1.07, 985G 1",
    },
    ...gap(1020, "115S 1.15, 330O .8, 640L .8, 700O .62, 830G 1.12, 990G 1"),
    ...rangChay([
      { di: [105, 330], cao: 8.6, sap: [440, 640], nay: 0.7 }, { di: [140, 345], cao: 6.5, sap: [415, 575], nay: 0.6 },
      { di: [175, 360], cao: 4.4, sap: [395, 510], nay: 0.5 }, { di: [210, 365], cao: 2.2, sap: [380, 445], nay: 0 },
    ]),
  }, { tron: true }),
  ve: goc.ve,
};
