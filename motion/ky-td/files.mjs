import { spec } from "./_td.mjs";
import goc from "../ky/files.mjs";
export default {
  y: "Tờ sau thụt sâu vào sau tờ trước lấy đà, rồi xoè rộng ra bên trái như rút hẳn một tờ khỏi xấp, đập phập trở lại xô tờ trước chao nghiêng sang phải rồi đứng thẳng",
  spec: spec(960, {
    sau: { o: "13 16", tx: "135O .5, 410O -1.2, 470L -1.2, 625F .4, 710O .9, 870G 0", ty: "135O .7, 410O -.6, 470L -.6, 625F 0", r: "135O 2, 410O -25, 470L -25, 625F 2, 700O 5, 870G 0" },
    truoc: { o: "9 21.6667", tx: "135O -.2, 410O .8, 610L .8, 700O 2.2, 870G 0", ty: "610L 0, 700O -.6, 870G 0", r: "135O -1, 410O 4, 610L 4, 700O 9, 840G -1.5, 930G 0" },
  }, { tron: true }),
  ve: goc.ve,
};
