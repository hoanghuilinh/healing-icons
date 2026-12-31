import { spec } from "./_td.mjs";
import goc, { treChu } from "../ky/notes.mjs";
export default {
  y: "Tờ sau vọt cao khỏi tờ trước và lệch nghiêng, tờ trước tụt xuống nghiêng bên kia, rồi tờ sau rơi sập xuống, cả xấp nảy lên gõ lại cho bằng mép",
  spec: spec(1000, {
    sau: { o: "12 2.3333", ty: "145O .5, 370O -4.1, 440L -4, 600F 3.3, 630O 3, 780G -1.6, 960G 0", r: "145O 1, 370O -8, 440L -7.7, 600F 0", sx: "145O .92, 370O 1.14, 440L 1.14, 600F .96, 820G 1.02, 960G 1" },
    truoc: { o: "12 22", ty: "145O -.2, 370O 2.6, 600L 2.6, 820G -1.4, 960G 0", r: "145O -1, 370O 4, 440L 3.8, 600F 0", sy: "145O 1, 600L 1, 665O .91, 820G 1.02, 960G 1", sx: "600L 1, 665O 1.03, 820G 1" },
    ...treChu(1.3),
  }, { tron: true }),
  ve: goc.ve,
};
