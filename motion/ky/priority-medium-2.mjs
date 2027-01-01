import { baCot, veCot } from "./priority-high-2.mjs";
export default {
  y: "Mức vừa: hai cột đặc bập bênh, cột thấp nhô lên thì cột giữa thụp xuống, rồi cột giữa vọt lên ngang cột rỗng làm cột rỗng phải né thấp xuống, cuối cùng cả ba dừng đúng ở mức giữa",
  spec: baCot(920, [
    "180S -3.2, 210L -3.2, 400G 1.1, 470L 1.1, 660G -.9, 830G 0",
    "180S 3.6, 210L 3.6, 400G -4.6, 470L -4.6, 660G .7, 830G 0",
    "300L 0, 430O 3.2, 480L 3.2, 690G -.5, 840G 0",
  ]),
  ve: veCot(2),
};
