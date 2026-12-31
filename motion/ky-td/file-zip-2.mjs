import { spec } from "./_td.mjs";
import goc, { rangChay } from "../ky/file-zip-2.mjs";
import { gap } from "../ky/file.mjs";
export default {
  y: "Tờ giấy lùn xuống rồi vươn cao, bốn răng cài so le chạy vọt lên dọc trang, rồi rơi xuống cài khớp lần lượt từ dưới lên, mỗi răng khớp là giấy bị siết hẹp và nhổm cao thêm một nấc, khoá xong thì giấy rơi về phồng ra",
  spec: spec(940, {
    than: {
      o: "12 22.6667", ty: "300L 0, 445L 0, 480O -.5, 487L -.5, 515O -1, 522L -1, 550O -1.5, 560L -1.5, 610O -2, 640L -2, 740F 0",
      sy: "115S .9, 330O 1.06, 440L 1.06, 610G 1.08, 640L 1.08, 740F 1, 795O .93, 905G 1", sx: "115S 1.06, 330O .97, 445L .97, 480O .945, 487L .945, 515O .915, 522L .915, 550O .89, 560L .89, 610O .86, 640L .86, 740F 1, 795O 1.07, 905G 1",
    },
    ...gap(940, "115S 1.15, 330O .8, 560L .8, 620O .62, 750G 1.12, 910G 1"),
    ...rangChay([
      { di: [105, 325], cao: 8.3, sap: [325, 536], nay: 0.7 }, { di: [130, 335], cao: 6.5, sap: [335, 512], nay: 0.6 },
      { di: [160, 350], cao: 4.4, sap: [350, 480], nay: 0.5 }, { di: [195, 360], cao: 2.2, sap: [370, 445], nay: 0 },
    ]),
  }, { tron: true }),
  ve: goc.ve,
};
