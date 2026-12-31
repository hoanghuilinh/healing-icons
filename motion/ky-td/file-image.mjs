import { spec } from "./_td.mjs";
import goc, { canh } from "../ky/file-image.mjs";
import { gap } from "../ky/file.mjs";
export default {
  y: "Tờ giấy thở ra tóp lại, núi thụt sâu, mặt trời lặn mất sau sườn núi, rồi núi trồi vọt lên và mặt trời bật to theo cung cao, tờ giấy hít căng phồng nổi bổng lên khỏi mặt bàn, chao nhẹ rồi xẹp êm về chỗ",
  spec: spec(1080, {
    than: { o: "12 12.6667", sx: "230S .87, 355L .87, 600O 1.16, 660L 1.16, 835G .975, 980G 1", sy: "230S .89, 355L .89, 600O 1.14, 660L 1.14, 835G .98, 980G 1", ty: "230S 1.2, 355L 1.2, 610O -1.9, 670L -1.9, 850G .3, 990G 0", r: "355L 0, 600O 3.5, 660L 3.5, 850G -1, 990G 0" },
    ...gap(1080, "230S 1.15, 355L 1.15, 630O .4, 690L .4, 870G 1.12, 1010G 1"),
    ...canh(1080, { nui: { ty: "165O 2.6, 205L 2.6, 410O -2, 470L -2, 700G .5, 900G 0" }, troi: "150F -18, 225L -50, 300L -50, 590O 22, 660L 22, 850G -4, 1000G 0", s: "410L 1, 600O 1.25, 660L 1.25, 830G .97, 960G 1" }),
  }, { tron: true }),
  ve: goc.ve,
};
