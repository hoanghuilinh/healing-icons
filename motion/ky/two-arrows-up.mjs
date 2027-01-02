import { capTen, veCap } from "./two-arrows-down.mjs";
export const CAC = { d: { chop: [8.3333, 3.6667], canh: [[4.3333, 7.6667], [12.3333, 7.6667]], duoi: [8.3333, 20.3333] }, n: { chop: [16.3333, 9.6667], canh: [[20.3333, 13.6667], [12.3333, 13.6667]], duoi: [16.3333, 20.3333] } };
export default {
  y: "Cha con đo chiều cao: con nhún xuống rồi rướn dài người, kiễng chân lên cho bằng cha, run run một nhịp, cha thấy thế cũng vươn cao thêm một khúc, con hụt hơi xẹp xuống, cha cũng thả người về",
  spec: capTen(960, CAC, {
    n: { mui: "115S -1.5, 130L -1.5, 330G 5.4, 385S 4.9, 430S 5.6, 480S 5.5, 660S -.7, 800S .15, 890S 0", duoi: "215L 0, 335S 1.6, 480L 1.6, 600F 0", cup: "115S -6, 240S 18, 500L 18, 650S -7, 800S 0", nghieng: "330L 0, 385S 1.5, 430S -1.5, 480S 0" },
    d: { mui: "230L 0, 340S -.7, 355L -.7, 480G 2.3, 540O 2.5, 600L 2.5, 800S -.25, 900S 0", duoi: "360L 0, 500S 1, 610L 1, 760S 0", cup: "170L 0, 265S 18, 600L 18, 790S -3, 890S 0" },
  }),
  ve: veCap(CAC),
};
