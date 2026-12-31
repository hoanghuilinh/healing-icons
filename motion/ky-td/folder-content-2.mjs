import { spec } from "./_td.mjs";
import goc, { loGiay } from "../ky/folder-content-2.mjs";
const DUR = 1080;
export default {
  y: "Bìa hít căng cho giấy thụt xuống, tờ giấy ló đầu ngó sang trái, rụt lại rồi rướn vọt lên thật cao ngó hẳn sang phải như kính tiềm vọng, bìa phồng miệng bẹp hẳn xuống đẩy giấy lên, rồi giấy lặn vào và bìa rướn trả",
  spec: spec(DUR, loGiay(DUR, {
    giay: { ty: "110O .5, 290G -2.8, 390G -.2, 610G -5, 710L -5, 890G .3, 1000G 0", r: "110L 0, 290G -8, 390G -1.5, 610G 10, 710L 10, 890G 0", tx: "110L 0, 290G -.4, 390G 0, 610G .5, 710L .5, 890G 0" },
    bia: { sy: "110O 1.05, 290G .93, 390G 1.02, 610G .84, 710L .84, 890G 1.05, 1000G 1", sx: "110L 1, 290G 1.04, 390G 1, 610G 1.1, 710L 1.1, 890G 1" },
  }), { tron: true }),
  ve: goc.ve,
};
