import { spec } from "./_dung.mjs";
import { nguoiToc } from "./user-long-hair.mjs";
export default {
  y: "Nghiêng đầu cho lọn tóc rủ xuống trước vai, rồi hất đầu sang trái một cái, lọn tóc trễ lại rồi quất vụt lên cao qua vai, đầu dừng thì tóc mới rơi về nảy một cái",
  spec: spec(920, {
    dau: { o: "12 14.6667", r: "165O 9, 200L 9, 390G -17, 520L -17, 725G 2.5, 840G 0", tx: "165O .5, 200L .5, 390G -2, 520L -2, 725G .2, 840G 0", ty: "165O 0, 390G -.3, 500L -.3, 700G 0" },
    mai: { o: "12 8.6667", up: "dau", tx: "165O 1.4, 200L 1.4, 390G -2.4, 500L -2.4, 700G .3, 840G 0" },
    phai: { o: "19 12.3333", up: "dau", r: "175O 20, 235L 24, 475S -92, 540L -92, 745S 20, 850G -5, 912G 0", s: "235L 1, 475S 1.15, 540L 1.15, 640G 1", tx: "540L 0, 640G -.7, 690L -.7, 790G 0" },
    vai: { o: "12 22.3333", r: "200L 0, 410G -3.5, 520L -3.5, 710G 1, 840G 0" },
  }, { tron: true }),
  ve: nguoiToc(["phai"]),
};
