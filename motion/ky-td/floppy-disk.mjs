import { spec } from "./_td.mjs";
import goc from "../ky/floppy-disk.mjs";
export default {
  y: "Đĩa mềm ngả về trái, nắp kim loại lướt ngang mở hết, đĩa rướn lên giữ một nhịp, rồi nắp sập về hất cả đĩa nảy khỏi mặt bàn chao sang phải, nhãn nẩy theo, đĩa rơi xuống lún nhẹ",
  spec: spec(1040, {
    root: { o: "12 22", tx: "170O .5, 210L .5, 375G -1.6, 460L -1.6, 560F -1.2, 700O 1.8, 860F 0", ty: "560L 0, 700O -3.4, 725L -3.4, 860F 0", r: "170O 2.5, 210L 2.5, 375G -5, 460L -5, 560F -3, 700O 8, 725L 8, 860F 0, 925O -1.2, 1010G 0", sy: "170O .93, 210L .93, 375G 1.03, 560L 1, 860L 1, 925O .91, 1010G 1", sx: "170O 1.03, 375G .99, 560L 1, 860L 1, 925O 1.04, 1010G 1" },
    than: { o: "12 12" },
    nap: { o: "12 5", tx: "170O 1.6, 210L 1.6, 380G -4.6, 460L -4.6, 560F 0, 625O .6, 760G 0" },
    nhan: { o: "12 17", ty: "170O .8, 375G -.3, 550L 0, 670O -1.8, 760L -1.7, 865F .6, 930O 1.3, 1020G 0" },
  }, { tron: true }),
  ve: goc.ve,
};
