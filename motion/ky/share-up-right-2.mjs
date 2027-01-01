import { hinhShare, hopMem, veHop } from "./share-up-left.mjs";
import { nhan } from "./pict-in-pict-bottom-left.mjs";
export const H = hinhShare(1, true, 23);
const DUR = 950, LOM = "66.667L 0, 200S -2, 300L -2, 383.333O 1.8, 500S -.7, 650S 0", MEP = "216.667S -1.8, 300L -1.8, 383.333O .5, 500L .5, 650S 0";
const B = hopMem(DUR, H, {
  ten: {
    mui: "216.667S -1.6, 300L -1.6, 383.333O 3.2, 516.667L 3.2, 700S -.4, 850S 0", duoi: "216.667S -8.5, 300L -8.5, 416.667O 4.2, 516.667L 4.2, 700S -.5, 850S 0", cup: "216.667S 7, 300L 7, 383.333O 0",
  },
  tenDuo: {
    mui: "216.667S -1.6, 300L -1.6, 383.333O 2.4, 516.667L 2.4, 700S -.4, 850S 0", duoi: "216.667S -8.5, 300L -8.5, 416.667O 4, 516.667L 4, 700S -.5, 850S 0", cup: "216.667S 7, 300L 7, 383.333O 0",
  },
  mem: { lom: LOM, ma: MEP, mb: MEP, gan: nhan(LOM, -0.5) },
});
export default {
  y: "Ná cao su: đuôi mũi tên kéo lùi thật dài đẩy góc dưới trái của hộp lồi nhọn ra sau như túi đạn, giữ căng một nhịp rồi buông, mũi tên bắn vọt lên góc, túi bật vào rung mấy cái rồi yên",
  spec: B.spec, ve: veHop(H, B.nac),
};
