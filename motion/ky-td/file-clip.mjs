import { spec } from "./_td.mjs";
import goc, { kepCan } from "../ky/file-clip.mjs";
import { gap } from "../ky/file.mjs";
const DUR = 1040;
export default {
  y: "Kẹp giấy tuột chéo ra khỏi góc trang cho góc giấy liền lại, vòng đầu chùng xuống, rồi lao ngược lên ngoạm sâu vào trang, cả tờ giấy oằn xéo vồng lên như bị cắn một miếng, bật ngược lại một nhịp rồi nằm phẳng",
  spec: spec(DUR, {
    ...kepCan(DUR, {
      g: { tx: "175O 1.4, 225L 1.4, 385F -1.4, 455O -2, 510L -2, 715G .3, 860G 0", ty: "175O 2, 225L 2, 385F -2.3, 455O -3.1, 510L -3.1, 715G .4, 860G 0", r: "175O 7, 225L 7, 450O -11, 510L -11, 715G 3, 860G 0" },
      co: "175O 1.2, 225L 1.2, 355F -1.1, 465O .7, 620G -.3, 780G 0",
      than: { o: "4 22.6667", r: "325L 0, 480O -8, 535L -8, 745G 2.2, 910G 0", k: "325L 0, 480O -13, 535L -13, 745G 4, 910G 0", sy: "325L 1, 480O .93, 535L .93, 745G 1.02, 910G 1" },
    }),
    ...gap(DUR, "350L 1, 525O .4, 570L .4, 775G 1.12, 930G 1"),
  }, { tron: true }),
  ve: goc.ve,
};
