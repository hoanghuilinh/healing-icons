import { spec } from "./_td.mjs";
import goc, { treChu } from "../ky/notes.mjs";
export default {
  y: "Tờ sau nhô cao khỏi tờ trước và lệch nghiêng, tờ trước tụt nhẹ nghiêng bên kia, rồi tờ sau rơi sập xuống, cả xấp nảy lên gõ lại cho bằng mép",
  spec: spec(1000, {
    sau: { o: "12 2.3333", ty: "145O .5, 370O -2.4, 440L -2.35, 600F 1.9, 630O 1.6, 780G -2.1, 960G 0", r: "145O 1, 370O -5, 440L -4.8, 600F 0", sx: "145O .92, 370O 1.14, 440L 1.14, 600F .96, 820G 1.02, 960G 1" },
    truoc: { o: "12 22", ty: "145O -.2, 370O 1.1, 600L 1.1, 820G -1.9, 960G 0", r: "145O -1, 370O 2.5, 440L 2.4, 600F 0", sy: "145O 1, 600L 1, 665O .91, 820G 1.02, 960G 1", sx: "600L 1, 665O 1.03, 820G 1" },
    ...treChu(1.3),
  }, { tron: true }),
  ve: goc.ve,
};
