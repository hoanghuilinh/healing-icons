import { spec } from "./_td.mjs";
import goc, { baBi } from "../ky/message-writing.mjs";
export default {
  y: "Bong bóng chao mạnh như cái khay bị hất, ba chấm là ba viên bi dồn sang trái, rồi đuổi nhau lăn vút xuống góc phải, viên đầu đập vách làm bong bóng giật văng thêm một nhịp, hai viên sau dồn lại sát lưng, khay nghiêng trả và cả hàng lăn về chỗ",
  spec: spec(960, baBi([
    "130S -1.6, 265L -1.6, 485S 4.55, 550L 4.55, 750S -.6, 890G 0",
    "10L 0, 160S -2.95, 220L -2.95, 440S 3.23, 565L 3.23, 785S -.5, 910G 0",
    "15L 0, 182S -4.25, 195L -4.25, 400S 1.9, 580L 1.9, 815S -.4, 930G 0",
  ], { r: "140S -9, 175L -9, 395S 11, 465O 18, 545L 18, 755S -6, 925G 0", tx: "140S -.8, 175L -.8, 395S .3, 465O 2.6, 545L 2.6, 755S -.4, 925G 0", ty: "175L 0, 420S -1, 530L -1, 755S 0" }, "130S .9, 215L .9, 325S 1, 395S .9, 580L .9, 785S 1")),
  ve: goc.ve,
};
