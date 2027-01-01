import { H } from "../ky/layer-front.mjs";
import { lopTen } from "../ky/layer-back.mjs";
import { noi } from "../ky/follow-obj-up.mjs";
const K = lopTen(980, H, {
  a: { ty: "150S .8, 200L .8, 390S 6.4, 490L 6.4, 575F 6.5, 630O 8.2, 830S 4.334" },
  b: { ty: "150S 2, 185L 2, 375S -11.2, 475L -11.2, 575F -3.9, 630O -2.2, 830S -4.334", r: "205L 0, 375S -17, 475L -17, 575F 0" },
  ten: { mui: "150S -2.6, 185L -2.6, 365S 3.1, 480L 3.1, 575F -.8, 630O -2.1, 830S 0", duoi: "150S -1.8, 185L -1.8, 375S 6.4, 475L 6.4, 575F -.6, 630O -2.1, 830S 0", cup: "185L 0, 290S 10, 480L 10, 630S 0" },
  nga: { r: "205L 0, 375S -17, 475L -17, 575F 0" }, me: "12 4.6",
  doi: 358, chuyen: 1, toi: [352, 470, 252, 590],
});
export default {
  y: "Lớp dưới nhún xuống rồi phóng theo mũi tên vọt cao lên sau lưng lớp trên, chao nghiêng treo giữa không trung, rồi bổ nhào đập phẳng xuống nằm trên cùng, lớp kia bị dộng lún sâu và cả chồng nảy về chỗ",
  spec: K.spec, ve: noi(K.ve, H.ten),
};
