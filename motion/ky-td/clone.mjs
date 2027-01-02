import { spec } from "./_td.mjs";
import goc from "../ky/clone.mjs";
export default {
  y: "Bắt chước: tờ trước nhún sâu rồi nhảy vọt lên đáp gọn, tờ sau rướn nhìn theo rồi cũng nhảy cao nhưng lộn nhào trên không một phần tư vòng, đáp cắm một góc, lật bật mới ngồi yên",
  spec: spec(1000, {
    truoc: { o: "9.6667 17.3333", ty: "110L 0, 255O -5, 285L -5, 400F 0", sy: "110S .82, 210G 1.04, 300G 1, 400L 1, 450O .88, 580G 1", sx: "110S 1.05, 210G 1, 400L 1, 450O 1.04, 580G 1" },
    sau: { o: "14.3333 14.3333", deu: 90, ty: "110L 0, 260O -.7, 330L -.7, 430G 1.1, 585O -7, 610L -7, 730F -.9, 840G -.2, 960G 0", tx: "110L 0, 260O .5, 430G 0, 585O 3.6, 730F 1.6, 850G .3, 960G 0", sy: "330L 1, 430G .86, 520G 1", r: "110L 0, 260O -5, 430G -9, 730S 102, 830G 85, 920G 91.5, 985G 90" },
  }),
  ve: goc.ve,
};
