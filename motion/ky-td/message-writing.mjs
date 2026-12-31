import { spec } from "./_td.mjs";
import goc, { baBi } from "../ky/message-writing.mjs";
export default {
  y: "Bong bóng chao mạnh như cái khay bị hất, ba chấm là ba viên bi dồn sang trái, rồi đuổi nhau lăn vút xuống góc phải, viên đầu tới vách thì hai viên sau dồn lại sát lưng, khay nghiêng trả và cả hàng lăn về chỗ",
  spec: spec(960, baBi([
    "130S -1.6, 265L -1.6, 485S 3.95, 550L 3.95, 750S -.6, 890G 0",
    "10L 0, 160S -2.6, 220L -2.6, 440S 2.93, 565L 2.93, 785S -.5, 910G 0",
    "15L 0, 182S -3.6, 195L -3.6, 400S 1.9, 580L 1.9, 815S -.4, 930G 0",
  ], { r: "140S -9, 175L -9, 420S 17, 530L 17, 755S -6, 925G 0", tx: "140S -.6, 175L -.6, 420S 1.2, 530L 1.2, 755S -.3, 925G 0", ty: "175L 0, 420S -1, 530L -1, 755S 0" })),
  ve: goc.ve,
};
