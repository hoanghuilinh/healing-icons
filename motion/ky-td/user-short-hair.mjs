import { spec } from "./_td.mjs";
import goc, { mai } from "../ky/user-short-hair.mjs";
export default {
  y: "Cúi hít một hơi thật sâu, rồi ngửa nghiêng đầu thổi phù chéo lên, đầu nhấc bổng, cả mái tóc bay tung về một phía, lọn đỉnh đầu bốc theo sau lọn trán như sóng, hết hơi thì đầu rơi về, từng lọn sập xuống, rẽ ngôi gọn lại",
  spec: spec(980, {
    dau: { o: "12 14.6667", ty: "175G .7, 225L .7, 385O -2.2, 545L -2.2, 700G .5, 860G 0", sy: "175G .97, 225L .97, 385O 1.03, 545L 1.03, 700G .96, 860G 1", r: "175G 7, 225L 7, 385O -9, 545L -9, 710G 2, 860G 0", tx: "175G .6, 225L .6, 385O -.6, 545L -.6, 710G .1, 860G 0" },
    ...mai(980, {
      tran: { r: "195L 0, 385G -54, 440S -39, 495S -56, 545S -43, 700G .5, 810G -4, 900G 0", s: "195L 1, 385G 1.55, 545L 1.55, 700G 1" },
      dinh: { r: "240L 0, 425G -34, 480S -21, 530S -35, 575S -25, 706G 0, 820G -2, 910G 0", s: "240L 1, 425G 1.32, 575L 1.32, 706G 1" },
    }),
    vai: { o: "12 22.3333", sy: "175G .84, 225L .84, 395O 1.2, 545L 1.2, 725G .93, 870G 1", sx: "175G 1.04, 225L 1.04, 395O .95, 545L .95, 725G 1.02, 870G 1" },
  }, { tron: true }),
  ve: goc.ve,
};
