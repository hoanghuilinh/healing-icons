import { spec } from "./_td.mjs";
import goc, { mietDay } from "../ky/pen-writing-5.mjs";
const DUR = 1040;
export default {
  y: "Bút nhấc cao rồi nhảy xuống dòng kẻ làm nó võng sâu như dây đàn, miết một mạch sang phải kéo chỗ võng chạy theo, tới đầu kia thì buông: dây bật ngược hất bút tung lên không, cả hai dây rung bần bật, bút rơi về chỗ",
  spec: spec(DUR, mietDay(DUR, {
    x: "125S .6, 220F -.6, 320S -.4, 555S 6.8, 640L 6.8, 840G -.4, 980G 0", y: "125S -2.6, 220F 2.05, 555L 5.55, 655O -2, 860G .3, 980G 0", r: "125S 9, 220S -4, 320S -14, 555S -52, 655O -30, 850G 5, 980G 0",
    thut: "555L 0, 640S -.5, 750G 0",
    ti: [220, 330, 555], sau: 3.5, duoi: [0.9, 2.7], nay: 2.5, nay2: 1.7, T: 160, tat: 150, gon: { ty: "592L 0, 655O -1.4, 790G .2, 910G 0" },
  }), { tron: true }),
  ve: goc.ve,
};
