import { hinhShare, hopMem, veHop } from "./share-up-left.mjs";
import { nhan } from "./pict-in-pict-bottom-left.mjs";
export const H = hinhShare(1);
const DUR = 950, LOM = "150S -.9, 200L -.9, 333.333O 5.2, 483.333L 5.2, 650S -.9, 800S 0";
const B = hopMem(DUR, H, {
  ten: {
    mui: "150S -3, 200L -3, 333.333O 3.2, 500L 3.2, 700S -.9, 866.667S 0", duoi: "150S -2.6, 200L -2.6, 350O 4.2, 500L 4.2, 700S -.9, 866.667S 0", cup: "150S 6, 200L 6, 316.667O 0",
  },
  mem: { lom: LOM, ma: nhan(LOM, 0.15), mb: nhan(LOM, 0.15), gan: nhan(LOM, -0.2) },
});
export default {
  y: "Bóp tuýp kem: góc dưới trái của hộp phồng lên lấy hơi rồi bị bóp lõm sâu vào, mũi tên bị dồn phụt lên khỏi góc trên phải, buông tay thì góc lõm phồng lại, hút mũi tên về chỗ",
  spec: B.spec, ve: veHop(H, B.nac),
};
