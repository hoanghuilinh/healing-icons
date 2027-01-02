import { spec } from "./_td.mjs";
import goc from "../ky/copies-5.mjs";
export default {
  y: "Lò xo xuống bậc thang: tờ trước nhảy hẳn ra khỏi góc dưới phải, tờ giữa rồi tờ cuối lộn nhào một phần tư vòng trên không rơi chồng theo sau, cả chồng lún bẹp rồi bung ngược trả từng tờ về bậc",
  spec: spec(1000, {
    truoc: { o: "16 22.6667", tx: "100L 0, 240S 3.2, 585L 3.2, 740S -.4, 880G 0", ty: "100L 0, 165O -1.5, 240F 2.8, 585L 2.8, 740S -.5, 880G 0", sy: "100S .86, 180O 1.04, 240L 1, 275O .86, 330L 1, 365L 1, 405O .87, 450L .93, 490L .93, 535O .8, 575L .8, 700S 1.05, 850G 1" },
    giua: { o: "12 12", deu: 90, tx: "170L 0, 355S 7.2, 585L 7.2, 745S -.6, 890G 0", ty: "170L 0, 255O -2.4, 355F 3.9, 405O 5.3, 450L 4.7, 490L 4.7, 535O 6.2, 575L 6.2, 745S -.6, 890G 0", r: "170L 0, 355S 90" },
    sau: { o: "8 8", deu: 90, tx: "270L 0, 490S 11.2, 545L 11.2, 715S -.7, 880G 0", ty: "270L 0, 375O -3.4, 490F 5.6, 535O 7.4, 550L 7.4, 715S -.7, 880G 0", r: "270L 0, 490S 90" },
  }),
  ve: goc.ve,
};
